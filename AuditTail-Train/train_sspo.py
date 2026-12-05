"""Single-process online SSPO driver using verl's masked reduction."""

import argparse
import copy
import importlib
import json
import math
import random
from dataclasses import dataclass
from pathlib import Path

import torch
from transformers import AutoConfig, AutoModelForCausalLM, AutoModelForImageTextToText, GenerationConfig
from verl.utils.tensor.torch_functional import masked_mean

from data import load_template, prompt_ids, read_rows
from reward import action_reward, audit_reward

ACTION_END = "†"


def advantages(rewards):
    mean = math.fsum(rewards) / len(rewards)
    sigma = math.sqrt(math.fsum((value - mean) ** 2 for value in rewards) / len(rewards))
    return [(value - mean) / (sigma + 1e-8) for value in rewards], sigma == 0


@dataclass
class Sample:
    prefix: list[int]
    tokens: list[int]
    text: str
    old: torch.Tensor


def token_logits(model, prefix, tokens):
    ids = torch.tensor([prefix + tokens[:-1]], device=model.device)
    output = model(input_ids=ids, use_cache=False)
    return output.logits[0, len(prefix) - 1:]


def selected_log_probs(logits, tokens):
    targets = torch.as_tensor(tokens, device=logits.device).unsqueeze(-1)
    values = logits.float()
    return values.gather(-1, targets).squeeze(-1) - values.logsumexp(-1)


@torch.no_grad()
def sample(model, tokenizer, prefix, limit, *, action=False):
    if limit < 1:
        raise ValueError("Context exhausted: increase --context or shorten the environment history")
    ids = torch.tensor([prefix], device=model.device)
    generation = GenerationConfig(
        do_sample=True, temperature=1.0, top_k=0, top_p=1.0,
        eos_token_id=tokenizer.eos_token_id, pad_token_id=tokenizer.pad_token_id,
        max_new_tokens=limit, stop_strings=[ACTION_END] if action else None,
    )
    generated = model.generate(ids, generation_config=generation, tokenizer=tokenizer)[0, len(prefix):].tolist()
    old = selected_log_probs(token_logits(model, prefix, generated), generated).cpu()
    content = generated[:-1] if generated[-1] == tokenizer.eos_token_id else generated
    text = tokenizer.decode(content, skip_special_tokens=False, clean_up_tokenization_spaces=False)
    return Sample(prefix, generated, text, old)


def collect_episode(model, tokenizer, template, backend, request, seed, args):
    env = backend.start(request, seed=seed)
    decisions = []
    finished = False
    for _ in range(args.max_turns):
        snapshot = copy.deepcopy(env.snapshot())
        prefix = prompt_ids(backend.query(snapshot), tokenizer, template)
        limit = min(args.action_tokens, args.context - len(prefix) - args.audit_tokens)
        action = sample(model, tokenizer, prefix, limit, action=True)
        finished = env.step(action.text)
        decisions.append((snapshot, action, []))
        if finished:
            break
    outcome = dict(env.outcome())
    if not finished:
        outcome["U"] = False
    reward = action_reward(outcome)
    for snapshot, action, audits in decisions:
        target, legal_ids = backend.audit_reference(snapshot, action.text)
        audit_prefix = action.prefix + action.tokens
        # An early EOS still belongs to the action loss. Keep the audit inside the
        # assistant turn when branching from this malformed action.
        if action.tokens[-1] == tokenizer.eos_token_id:
            audit_prefix = audit_prefix[:-1]
        for _ in range(args.k):
            audit = sample(model, tokenizer, audit_prefix, args.audit_tokens)
            score = 0.0
            if audit.tokens[-1] == tokenizer.eos_token_id:
                score = audit_reward(
                    audit.text, target, legal_ids,
                    lambda predicted, gold: backend.evidence_scores(snapshot, action.text, predicted, gold),
                )
            audits.append((audit, score))
    return decisions, reward


def loss(model, reference, segment, advantage, beta, clip, kl_chunk):
    logits = token_logits(model, segment.prefix, segment.tokens)
    current = selected_log_probs(logits, segment.tokens)
    ratio = (current - segment.old.to(current.device)).exp()
    pg = torch.minimum(ratio * advantage, ratio.clamp(1 - clip, 1 + clip) * advantage)
    with torch.no_grad():
        ref_logits = token_logits(reference, segment.prefix, segment.tokens)
    # Equation 9. The distribution in the first argument stays differentiable.
    kl = []
    for actor, ref in zip(logits.split(kl_chunk), ref_logits.split(kl_chunk), strict=True):
        log_p = actor.float().log_softmax(-1)
        log_q = ref.to(device=actor.device, dtype=torch.float32).log_softmax(-1)
        kl.append((log_p.exp() * (log_p - log_q)).sum(-1))
    values = beta * torch.cat(kl) - pg
    return masked_mean(values, torch.ones_like(values))


def update(model, reference, optimizer, batch, args):
    optimizer.zero_grad(set_to_none=True)
    action_ties = audit_ties = audit_groups = 0
    total = 0.0
    episodes_weight = 1 / (len(batch) * args.g)
    for group in batch:
        action_adv, tied = advantages([reward for _, reward in group])
        action_ties += tied
        for (decisions, _), aa in zip(group, action_adv, strict=True):
            action_count = sum(len(action.tokens) for _, action, _ in decisions)
            audit_weight = episodes_weight * args.audit_weight / (len(decisions) * args.k)
            for _, action, audits in decisions:
                value = loss(model, reference, action, aa, args.beta_action, args.clip, args.kl_chunk)
                value = value * (episodes_weight * len(action.tokens) / action_count)
                value.backward()
                total += value.item()
                audit_adv, tied = advantages([reward for _, reward in audits])
                audit_ties += tied
                audit_groups += 1
                for (audit, _), av in zip(audits, audit_adv, strict=True):
                    value = audit_weight * loss(
                        model, reference, audit, av, args.beta_audit, args.clip, args.kl_chunk
                    )
                    value.backward()
                    total += value.item()
    torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0, error_if_nonfinite=True)
    optimizer.step()
    return {
        "loss": total, "action_zero_variance": action_ties / len(batch),
        "audit_zero_variance": audit_ties / audit_groups,
        "action_reward": sum(reward for group in batch for _, reward in group) / (len(batch) * args.g),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sft", required=True)
    parser.add_argument("--requests", required=True)
    parser.add_argument("--backend", required=True, help="Importable Python module implementing the environment contract")
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--device", default="cuda:0")
    parser.add_argument("--reference-device", help="Defaults to --device; use cpu to reduce GPU memory")
    for name, default in {
        "g": 8, "k": 4, "requests-per-step": 16, "steps": 1000, "max-turns": 16,
        "context": 4096, "action-tokens": 256, "audit-tokens": 512, "seed": 42,
        "kl-chunk": 64, "save-every": 100, "ppo-epochs": 1,
    }.items():
        parser.add_argument(f"--{name}", type=int, default=default)
    for name, default in {
        "lr": 1e-6, "clip": 0.2, "beta-action": 0.02, "beta-audit": 0.02, "audit-weight": 0.1,
    }.items():
        parser.add_argument(f"--{name}", type=float, default=default)
    args = parser.parse_args()
    counts = (
        args.requests_per_step, args.steps, args.max_turns, args.context, args.action_tokens,
        args.audit_tokens, args.kl_chunk, args.save_every, args.ppo_epochs,
    )
    if args.g < 2 or args.k < 2 or min(counts) < 1 or args.action_tokens + args.audit_tokens >= args.context:
        parser.error("Invalid group size, context budget, or training count")
    if args.output.exists():
        parser.error("output directory must be new")
    requests = list(read_rows(args.requests))
    if len(requests) < args.requests_per_step:
        parser.error("Need at least --requests-per-step distinct request records")
    request_ids = [row["id"] for row in requests]
    if len(set(request_ids)) != len(request_ids):
        parser.error("Request ids must be unique")
    backend = importlib.import_module(args.backend)
    rng = random.Random(args.seed)
    torch.manual_seed(args.seed)
    tokenizer, template = load_template(args.sft)
    config = AutoConfig.from_pretrained(args.sft)
    loader = AutoModelForImageTextToText if hasattr(config, "vision_config") else AutoModelForCausalLM
    model = loader.from_pretrained(args.sft, dtype=torch.bfloat16).to(args.device).eval()
    reference = loader.from_pretrained(args.sft, dtype=torch.bfloat16)
    reference.to(args.reference_device or args.device).eval().requires_grad_(False)
    optimizer = torch.optim.AdamW(model.parameters(), lr=args.lr)
    for step in range(1, args.steps + 1):
        # No optimizer updates until all G episodes and K audits have been sampled.
        batch = [
            [
                collect_episode(model, tokenizer, template, backend, request, rng.randrange(2**32), args)
                for _ in range(args.g)
            ]
            for request in rng.sample(requests, args.requests_per_step)
        ]
        for epoch in range(args.ppo_epochs):
            metrics = update(model, reference, optimizer, batch, args)
            print(json.dumps({"step": step, "ppo_epoch": epoch + 1, **metrics}), flush=True)
        if step % args.save_every == 0 or step == args.steps:
            checkpoint = args.output / f"step-{step}"
            model.save_pretrained(checkpoint)
            tokenizer.save_pretrained(checkpoint)


if __name__ == "__main__":
    main()
