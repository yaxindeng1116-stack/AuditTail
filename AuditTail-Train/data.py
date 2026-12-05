"""Shared JSON input and the text-only LLaMA-Factory SFT adapter."""

import argparse
import json
from pathlib import Path

OPEN, CLOSE = "<verify>", "</verify>"
IM_END = "<|im_end|>"
IGNORE = -100


def read_rows(path):
    with Path(path).open(encoding="utf-8-sig") as stream:
        if Path(path).suffix.lower() == ".json":
            rows = json.load(stream)
            if not isinstance(rows, list):
                raise ValueError(f"{path}: expected a JSON array")
            yield from rows
        else:
            for line in stream:
                if line.strip():
                    yield json.loads(line)


def validate_text(text, *, audit_delimiters=False):
    if not isinstance(text, str) or not text.strip():
        raise ValueError("Expected nonempty text")
    forbidden = ("<|im_start|>", IM_END, "<|endoftext|>")
    if audit_delimiters:
        forbidden += (OPEN, CLOSE)
    if any(marker in text for marker in forbidden):
        raise ValueError("Reserved template or audit delimiter found in input field")
    return text


def load_template(model_path):
    from llamafactory.data import get_template_and_fix_tokenizer
    from llamafactory.hparams import DataArguments, ModelArguments
    from llamafactory.model import load_tokenizer

    tokenizer = load_tokenizer(ModelArguments(model_name_or_path=model_path))["tokenizer"]
    template = get_template_and_fix_tokenizer(tokenizer, DataArguments(template="qwen3_5_nothink"))
    if tokenizer.eos_token != IM_END or template.efficient_eos:
        raise ValueError("Expected the Qwen ChatML end-of-turn token")
    return tokenizer, template


def prompt_ids(query, tokenizer, template):
    query = validate_text(query)
    source, _ = template.encode_oneturn(
        tokenizer, [{"role": "user", "content": query}, {"role": "assistant", "content": "x"}]
    )
    return source


def encode(row, tokenizer, template, cutoff):
    label = row["response_judge"]
    if label not in ("correct", "error"):
        raise ValueError("response_judge must be exactly 'correct' or 'error'")
    response = validate_text(row["response"], audit_delimiters=True)
    judge = validate_text(row["judge"], audit_delimiters=True)
    source = prompt_ids(row["query"], tokenizer, template)
    # Encode the two assistant spans independently so no token crosses the loss boundary.
    audit_text = f" {OPEN}{judge}{CLOSE}"
    action_ids = tokenizer.encode(response, add_special_tokens=False)
    verify_ids = tokenizer.encode(audit_text, add_special_tokens=False)
    body = action_ids + verify_ids
    if tokenizer.decode(body, clean_up_tokenization_spaces=False) != response + audit_text:
        raise ValueError("Tokenizer does not preserve the requested action/audit boundary")
    if not action_ids or not verify_ids or set(body).intersection(tokenizer.all_special_ids):
        raise ValueError("Empty or special-token assistant span")
    target = body + [tokenizer.eos_token_id]
    ids = source + target
    if len(ids) > cutoff:
        return None
    masked = len(source) + (len(action_ids) if label == "error" else 0)
    return {
        "input_ids": ids,
        "attention_mask": [1] * len(ids),
        "labels": [IGNORE] * masked + ids[masked:],
    }


def prepare_split(path, tokenizer, template, cutoff):
    from datasets import Dataset

    items = []
    dropped = 0
    for index, row in enumerate(read_rows(path), 1):
        try:
            item = encode(row, tokenizer, template, cutoff)
        except (KeyError, ValueError, TypeError) as exc:
            raise ValueError(f"{path}, record {index}: {exc}") from exc
        if item is None:
            dropped += 1
        else:
            items.append(item)
    if not items:
        raise ValueError(f"{path}: no records fit cutoff_len={cutoff}")
    print(f"{path}: kept={len(items)} dropped_overlength={dropped}", flush=True)
    return Dataset.from_list(items)


def main():
    from datasets import DatasetDict

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", required=True, help="Use an immutable HF snapshot or local checkpoint")
    parser.add_argument("--train", required=True)
    parser.add_argument("--validation")
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--cutoff", type=int, default=4096)
    args = parser.parse_args()
    if args.output.exists() or args.cutoff < 2:
        parser.error("output must be new and cutoff must be at least 2")
    tokenizer, template = load_template(args.model)
    splits = {"train": prepare_split(args.train, tokenizer, template, args.cutoff)}
    if args.validation:
        splits["validation"] = prepare_split(args.validation, tokenizer, template, args.cutoff)
    DatasetDict(splits).save_to_disk(str(args.output))


if __name__ == "__main__":
    main()
