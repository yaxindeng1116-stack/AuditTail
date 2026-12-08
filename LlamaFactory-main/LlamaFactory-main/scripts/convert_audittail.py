"""Convert validated AuditTail JSONL records to LLaMAFactory Alpaca JSON."""
import argparse
import json
from pathlib import Path


def convert_record(row):
    query, action, audit = (row[key] for key in ("query", "response", "judge"))
    status = row["response_judge"]
    if status not in ("correct", "error"):
        raise ValueError("response_judge must be correct or error.")
    if not all(isinstance(value, str) and value.strip() for value in (query, action, audit)):
        raise ValueError("query, response and judge must be nonempty strings.")
    action = action.rstrip().removesuffix("<act_end>")
    if not action.strip() or any(tag in action or tag in audit for tag in ("<act_end>", "<verify>", "</verify>")):
        raise ValueError("Reserved AuditTail delimiters in response or judge.")
    return {
        "instruction": query,
        "output": f"{status}\n{action}<act_end> <verify>{audit}</verify>",
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    if args.source.resolve() == args.destination.resolve():
        parser.error("Source and destination must differ.")
    records = []
    with args.source.open(encoding="utf-8-sig") as stream:
        for line_number, line in enumerate(stream, 1):
            if line.strip():
                try:
                    records.append(convert_record(json.loads(line)))
                except (KeyError, ValueError, TypeError) as exc:
                    parser.error(f"line {line_number}: {exc}")
    if not records:
        parser.error("No records found.")
    with args.destination.open("x", encoding="utf-8") as stream:
        json.dump(records, stream, ensure_ascii=False)


if __name__ == "__main__":
    main()
