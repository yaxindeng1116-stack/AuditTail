"""AuditTail reward equations and fixed-group SSPO advantages."""

from collections import defaultdict

import torch

from .core_algos import register_adv_est


def action_reward(route_ok: bool, rules_ok: bool, outcome_ok: bool) -> float:
    if any(type(value) is not bool for value in (route_ok, rules_ok, outcome_ok)):
        raise ValueError("Action reward requires three externally evaluated boolean flags.")
    return float(route_ok and rules_ok and outcome_ok)


def audit_reward(format_ok: bool, verdict: float, localization: float, evidence: float, weights) -> float:
    scores = (verdict, localization, evidence)
    if type(format_ok) is not bool or any(not 0 <= score <= 1 for score in scores):
        raise ValueError("Invalid audit gate or component score.")
    if len(weights) != 3 or any(not 0 <= weight <= 1 for weight in weights) or abs(sum(weights) - 1) > 1e-6:
        raise ValueError("Three nonnegative audit weights must sum to one.")
    return float(format_ok) * sum(weight * score for weight, score in zip(weights, scores, strict=True))


def normalize_groups(scores, group_ids, epsilon):
    groups = defaultdict(list)
    for row, group_id in enumerate(group_ids):
        groups[group_id].append(row)
    result = torch.zeros_like(scores)
    for rows in groups.values():
        values = scores[rows]
        result[rows] = (values - values.mean()) / (values.std(unbiased=False) + epsilon)
    return result


@register_adv_est("audittail_sspo")
@torch.no_grad()
def compute_audittail_advantage(token_level_rewards, response_mask, non_tensor_batch, batch, **kwargs):
    """Each row is one complete episode action trace or one fixed-action audit."""
    is_audit = batch["audittail_is_audit"].bool()
    if is_audit.shape != (response_mask.shape[0],):
        raise ValueError("Expected one audittail_is_audit flag per rollout row.")
    scores = (token_level_rewards.float() * response_mask).sum(dim=-1)
    group_ids = list(non_tensor_batch["audittail_group_id"])
    if len(group_ids) != len(scores) or any(not isinstance(group_id, str) or not group_id for group_id in group_ids):
        raise ValueError("Expected a nonempty audittail_group_id string per rollout row.")
    groups = list(zip(is_audit.tolist(), group_ids, strict=True))
    advantages = normalize_groups(scores, groups, 1e-6).unsqueeze(-1) * response_mask
    return advantages, advantages
