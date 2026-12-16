"""Compare the solver's answers with the key and list what needs a human."""
import json
import sys
from pathlib import Path

topic = sys.argv[1]
questions = json.loads(Path(f"data/{topic}.json").read_text(encoding="utf-8"))
solved = json.loads(Path(f"../checkpoint-blind/{topic}/answers.json").read_text(encoding="utf-8"))

review = 0
for q in questions:
    reply = solved.get(q["id"], {})
    answer = reply.get("answer", "MISSING")
    if answer == q["answer"]:
        note = "" if reply.get("passage") == q["passage"] else " (cited a different passage)"
        print(f"MATCH  {q['id']}{note}")
    else:
        review += 1
        print(f"REVIEW {q['id']} key {q['answer']}, solver {answer}: {reply.get('why', '')}")

print(f"\n{len(questions) - review} match, {review} to review")
