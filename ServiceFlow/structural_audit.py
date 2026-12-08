from pathlib import Path
import hashlib
import json
import highspy

ROOT = Path(__file__).resolve().parent / "output"
graph_bytes = (ROOT / "flow.json").read_bytes()
graph = json.loads(graph_bytes)
nodes = {n for n, value in graph["nodes"].items() if value["type"] == "decision"}
start, end = graph["entry"], "WAIT.evidence"
arcs = sorted({(e["from"], e["to"]) for e in graph["edges"] if e["from"] in nodes and e["to"] in nodes | {end} and e["to"] != start and e["from"] != e["to"]})
model = highspy.Highs()
model.setOptionValue("output_flag", False)
model.setOptionValue("mip_rel_gap", 0.0)
model.setOptionValue("threads", 2)
x = {edge: model.addBinary() for edge in arcs}
for n in sorted(nodes | {end}):
    incoming = sum(x[a] for a in arcs if a[1] == n)
    outgoing = sum(x[a] for a in arcs if a[0] == n)
    if n == start:
        model.addConstr(outgoing == 1)
    elif n == end:
        model.addConstr(incoming == 1)
    else:
        model.addConstr(incoming == outgoing)
        model.addConstr(incoming <= 1)
model.maximize(sum(x.values()))
rounds = 0
while True:
    model.run()
    assert model.getModelStatus() == highspy.HighsModelStatus.kOptimal, model.getModelStatus()
    selected = {a: b for (a,b), var in x.items() if model.val(var) > 0.5}
    witness = [start]
    while witness[-1] != end:
        witness.append(selected.pop(witness[-1]))
    if not selected:
        break
    rounds += 1
    while selected:
        origin = next(iter(selected))
        component = {origin}
        node = selected.pop(origin)
        while node != origin:
            component.add(node)
            node = selected.pop(node)
        model.addConstr(sum(x[a] for a in arcs if a[0] in component and a[1] in component) <= len(component) - 1)
length = len(witness) - 1
assert len(set(witness)) == len(witness)
assert abs(model.getObjectiveValue() - length) < 1e-5, (model.getObjectiveValue(), length)
report = dict(maximum_simple_decision_depth=length, longest_simple_path_edges=length, witness=witness,
              source_sha256=hashlib.sha256(graph_bytes).hexdigest(), solver="HiGHS "+model.version(),
              status="Optimal", gap=model.getInfo().mip_gap, cut_rounds=rounds,
              projection="Directed union of normal transitions, calls and conditional returns. Each decision can end at the terminal evidence wait. The optimum counts structural paths, including ones with incompatible case facts.",
              method="Maximize selected arcs with unit flow and unit vertex capacity. Eliminate all disconnected cycles with valid subtour inequalities. At optimum the remaining selected arcs form the witnessed simple path.")
(ROOT / "audit" / "structural-depth.json").write_text(json.dumps(report, indent=2)+"\n", encoding="utf-8")
print(json.dumps({key: report[key] for key in ("maximum_simple_decision_depth","longest_simple_path_edges","status","cut_rounds")}))


