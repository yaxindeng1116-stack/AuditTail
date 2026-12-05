"""AuditTail equations 4 and 5, and Appendix A reference metrics."""

import json
import re

AUDIT = re.compile(r"\s*<verify>(.*?)</verify>\s*", re.DOTALL)
FIELDS = {
    "verdicts", "overall", "first_invalid_transition", "violations",
    "policy_spans", "evidence", "replacement",
}
VERDICTS = {"valid", "invalid", "not_applicable", "insufficient"}


def unique_object(pairs):
    result = dict(pairs)
    if len(result) != len(pairs):
        raise ValueError("Duplicate audit JSON keys")
    return result


def action_reward(outcome):
    values = [outcome[name] for name in ("P", "H", "U")]
    if any(type(value) is not bool for value in values):
        raise ValueError("Environment must return boolean P, H and U")
    return float(all(values))


def parse_audit(text, legal_ids):
    match = AUDIT.fullmatch(text)
    if not match or "<verify>" in match[1] or "</verify>" in match[1]:
        return None
    try:
        audit = json.loads(match[1], object_pairs_hook=unique_object)
    except (ValueError, RecursionError):
        return None
    if not isinstance(audit, dict) or audit.keys() != FIELDS:
        return None
    verdicts = audit["verdicts"]
    if not isinstance(verdicts, dict) or any(
        key not in legal_ids or not isinstance(value, str) or value not in VERDICTS
        for key, value in verdicts.items()
    ):
        return None
    if not isinstance(audit["overall"], str) or audit["overall"] not in VERDICTS:
        return None
    first = audit["first_invalid_transition"]
    if first is not None and (not isinstance(first, str) or first not in legal_ids):
        return None
    for key in ("violations", "policy_spans", "evidence"):
        values = audit[key]
        if not isinstance(values, list) or any(not isinstance(x, str) or not x for x in values):
            return None
        if len(set(values)) != len(values):
            return None
        if key != "evidence" and not set(values) <= legal_ids:
            return None
    if audit["replacement"] is not None and (
        not isinstance(audit["replacement"], str) or not audit["replacement"].strip()
    ):
        return None
    return audit


def audit_reward(text, target, legal_ids, evidence_evaluator):
    legal_ids = set(legal_ids)
    if parse_audit("<verify>" + json.dumps(target) + "</verify>", legal_ids) is None:
        raise ValueError("Invalid adjudicated audit reference or illegal reference identifier")
    predicted = parse_audit(text, legal_ids)
    if predicted is None:
        return 0.0
    applicable = {
        rule: verdict for rule, verdict in target["verdicts"].items()
        if verdict != "not_applicable"
    }
    hits = sum(predicted["verdicts"].get(rule) == verdict for rule, verdict in applicable.items())
    d = (hits + (predicted["overall"] == target["overall"])) / (len(applicable) + 1)
    left, right = set(predicted["violations"]), set(target["violations"])
    f1 = 2 * len(left & right) / (len(left) + len(right)) if left or right else 1.0
    localization = (f1 + (predicted["first_invalid_transition"] == target["first_invalid_transition"])) / 2
    components = list(evidence_evaluator(predicted, target))
    if any(type(value) not in (float, int) or not 0 <= value <= 1 for value in components):
        raise ValueError("Applicable evidence component scores must be in [0, 1]")
    evidence = sum(components) / len(components) if components else 1.0
    return 0.4 * d + 0.3 * localization + 0.3 * evidence
