"""Run each SQL check for a topic in a temporary database and compare it with the key."""
import json
import sqlite3
import sys
from pathlib import Path

topic = sys.argv[1]
key = {q["id"]: q["answer"] for q in json.loads(Path(f"data/{topic}.json").read_text(encoding="utf-8"))}
spec = json.loads(Path(f"sql/{topic}.json").read_text(encoding="utf-8"))

failed = 0
for qid, check in spec["checks"].items():
    db = sqlite3.connect(":memory:")  # a fresh, empty database that disappears afterwards
    try:
        for statement in check.get("setup", spec["setup"]):
            db.execute(statement)
        value = db.execute(check["query"]).fetchone()[0]
    except sqlite3.Error as error:
        failed += 1
        print(f"ERROR {qid}: {error}")
        continue
    letters = [letter for letter, result in check["results"].items() if result == value]
    ok = letters == [key.get(qid)]
    failed += not ok
    print(f"{'PASS' if ok else 'FAIL'}  {qid}: SQL gives {value}, option {''.join(letters) or 'none'}, key {key.get(qid)}")

print(f"\n{len(spec['checks']) - failed} of {len(spec['checks'])} SQL checks passed")
sys.exit(1 if failed else 0)
