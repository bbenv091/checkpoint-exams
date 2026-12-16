"""Check data/<topic>.json against sources/<topic>.md, for every topic or just one."""
import json
import re
import sys
from pathlib import Path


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
        problems.append(f"passage {q['passage']} is not in the source")
    if set(options) != set("ABCD"):
        problems.append("options must be exactly A, B, C and D")
    if any(not text.strip() for text in options.values()):
        problems.append("an option is blank")
    if len(set(options.values())) < len(options):
        problems.append("two options are the same")
    if q["answer"] not in options:
        problems.append(f"answer '{q['answer']}' is not one of the options")
    return problems


def check_topic(path):
    """Print a result for each question in one file and return how many failed."""
    print(f"\n{path.stem}")
    source = Path("sources") / f"{path.stem}.md"
    if not path.exists() or not source.exists():
        print(f"FAIL needs both {path} and {source}")
        return 1

    passages = set(re.findall(r"^\[(P\d+)\]", source.read_text(encoding="utf-8"), re.MULTILINE))
    questions = json.loads(path.read_text(encoding="utf-8"))
    failed, seen = 0, set()
    for q in questions:
        problems = check(q, passages)
        if q.get("id") in seen:
            problems.append("id is used twice")
        seen.add(q.get("id"))
        failed += bool(problems)
        print(f"{'FAIL' if problems else 'PASS'} {q.get('id')} {'; '.join(problems)}".rstrip())
    print(f"{len(questions) - failed} of {len(questions)} passed")
    return failed


if __name__ == "__main__":
    names = sys.argv[1:]
    paths = [Path("data") / f"{n}.json" for n in names] or sorted(Path("data").glob("*.json"))
    if not paths:
        sys.exit("No question files found in data/")
    sys.exit(1 if sum([check_topic(p) for p in paths]) else 0)
