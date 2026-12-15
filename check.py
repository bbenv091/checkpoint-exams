"""Check every question in data/questions.json against sources/joins.md."""
import json
import re
import sys

SOURCE = "sources/joins.md"
QUESTIONS = "data/questions.json"


def check(q, passages):
    """Return a list of problems with one question (empty means it passed)."""
    missing = {"id", "passage", "question", "options", "answer"} - q.keys()
    if missing:
        return [f"missing fields: {', '.join(sorted(missing))}"]

    problems = []
    options = q["options"]
    if not q["question"].strip():
        problems.append("question is blank")
    if q["passage"] not in passages:
        problems.append(f"passage {q['passage']} is not in {SOURCE}")
    if set(options) != set("ABCD"):
        problems.append("options must be exactly A, B, C and D")
    if any(not text.strip() for text in options.values()):
        problems.append("an option is blank")
    if len(set(options.values())) < len(options):
        problems.append("two options are the same")
    if q["answer"] not in options:
        problems.append(f"answer '{q['answer']}' is not one of the options")
    return problems


def main():
    with open(SOURCE, encoding="utf-8") as f:
        passages = set(re.findall(r"^\[(P\d+)\]", f.read(), re.MULTILINE))
    with open(QUESTIONS, encoding="utf-8") as f:
        questions = json.load(f)

    failed, seen = 0, set()
    for q in questions:
        problems = check(q, passages)
        if q.get("id") in seen:
            problems.append("id is used twice")
        seen.add(q.get("id"))
        failed += bool(problems)
        print(f"{'FAIL' if problems else 'PASS'} {q.get('id')} {'; '.join(problems)}".rstrip())

    print(f"\n{len(questions) - failed} of {len(questions)} passed")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
