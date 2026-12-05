"""Deterministic SOP graph environment for structured replay data."""

import random

class Episode:
    def __init__(self, request, seed):
        self.request = request
        self.node = request["start"]
        self.rng = random.Random(seed)
        self.history = []
        self.result = {"P": True, "H": True, "U": False}

    def snapshot(self):
        return {
            "query": self.request["query"],
            "history": self.history,
            "node": self.request["nodes"][self.node],
            "legal_ids": self.request["legal_ids"],
        }

    def step(self, action):
        node = self.request["nodes"][self.node]
        edge = node["actions"].get(action.strip(), node["default"])
        self.result["P"] &= edge["P"]
        self.result["H"] &= edge["H"]
        outcome = self.rng.choice(edge["outcomes"])
        self.history.append((action, outcome.get("observation", "")))
        if outcome.get("next") is None:
            self.result["U"] = outcome["U"]
            return True
        self.node = outcome["next"]
        return False

    def outcome(self):
        return dict(self.result)


def start(request, seed):
    return Episode(request, seed)


def query(snapshot):
    lines = [snapshot["query"]]
    for action, observation in snapshot["history"]:
        action = action.replace("<|", "< |").replace("<verify>", "< verify>").replace("</verify>", "</ verify>")
        observation = observation.replace("<|", "< |")
        lines.extend((f"Action: {action}", f"Observation: {observation}"))
    return "\n".join(lines)


def audit_reference(snapshot, action):
    node = snapshot["node"]
    target = node["actions"].get(action.strip(), node["default"])["audit"]
    return target, snapshot["legal_ids"]


def evidence_scores(snapshot, action, predicted, target):
    # Graph labels are deterministic and already adjudicated. Match sets of
    # observation identifiers and accept any annotated replacement.
    node = snapshot["node"]
    edge = node["actions"].get(action.strip(), node["default"])
    yield float(set(predicted["policy_spans"]) == set(target["policy_spans"]))
    yield float(set(predicted["evidence"]) == set(target["evidence"]))
    admissible = edge.get("replacements", [target["replacement"]])
    yield float(predicted["replacement"] in admissible)
