"""Copy one topic to a folder outside the repo, with the answers removed."""
import json
import shutil
import sys
from pathlib import Path

topic = sys.argv[1]
out = Path("../checkpoint-blind") / topic
(out / ".claude/agents").mkdir(parents=True, exist_ok=True)

questions = json.loads(Path(f"data/{topic}.json").read_text(encoding="utf-8"))
for q in questions:
    del q["answer"], q["passage"]

(out / "questions.json").write_text(json.dumps(questions, indent=2), encoding="utf-8")
shutil.copy(f"sources/{topic}.md", out / "passages.md")
shutil.copy(".claude/agents/solver.md", out / ".claude/agents/solver.md")
(out / "answers.json").unlink(missing_ok=True)
print(f"Blind copy ready in {out}")
