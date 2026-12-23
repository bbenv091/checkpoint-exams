# Checkpoint plan

One plan, worked in order, top to bottom. Tick each step when its "done when" is true.

## The project

Checkpoint turns short source notes into a mock exam and catches wrong questions.
I work on it alone, I am new to Git, and I want to understand each step.

1. I write numbered passages in `sources/<topic>.md`
2. A writer agent drafts questions in `data/<topic>.json`
3. `check.py` checks the format
4. A solver agent answers without seeing the answer key
5. `compare.py` compares its answers with the key, and I settle mismatches
6. The quiz page shows the questions that passed

**First version:** 20 checked questions on a public page by 27 December 2026.
**Finished:** 8 January 2027. The weekend of 9-10 January is spare.

## Question format

```json
{
  "id": "q1",
  "passage": "P3",
  "question": "In orders RIGHT JOIN customers, which table keeps all of its rows?",
  "options": { "A": "orders only", "B": "customers only", "C": "both tables", "D": "neither table" },
  "answer": "B"
}
```

Each topic file is a list of these. Run `python3 check.py` to check them all.

## Done

- [x] Repo set up, joins notes, first four questions
- [x] Format checker, tested with broken questions
- [x] Blind solve by hand: 4 of 4 matched

## Week 1, 16-20 December: 10 questions on a basic page (9 h)

- [x] 1. **Before figure** (1 h): check 20 questions from an old database mock by hand. Done when the number wrong or unclear is written in `results/before.md`.
- [x] 2. **Set up Claude Code** (1 h): install, sign in, start it inside `checkpoint-exams`, permission prompts on. Done when it can list your files and you approved each command yourself.
- [x] 3. **Solver agent** (3 h): the blind solve you did by hand, run inside the project from a folder with no answers. Done when it answers `joins` 4 of 4.
- [x] 4. **10 joins questions** (1 h): add six more, check each from the passages. Done when `check.py` and the solver both pass 10 of 10.
- [x] 5. **Basic quiz page** (3 h): one question at a time, answer button, shows right or wrong. Done when it runs in your browser from the repo folder.

## Week 2, 21-27 December: live with 20 questions (12 h)

- [x] 6. **Writer agent** (2 h): drafts questions from a sources file into `drafts/`. Done when it drafts 5 that pass `check.py`.
- [x] 7. **`compare.py`** (2 h): lists every question where the solver disagrees with the key. Done when it catches a wrong answer you plant.
- [x] 8. **Second topic** (3 h): your notes, 10 questions, solved blind. Done when 20 questions pass in total.
- [x] 9. **Finish the page** (3 h): score, missed topics, works on a phone.
- [x] 10. **Publish** (1 h): check the repo holds nothing private, make it public, turn on GitHub Pages. Done when the link works on your phone.
- [ ] 11. **Daily Desk: weekly deadline check** (1 h), outside this repo.

**Gate:** if step 10 is not done by 27 December, stop and make Daily Desk the portfolio project instead.

## Week 3, 28 December - 3 January: results (13 h)

- [x] 12. **Run SQL answers** (3 h): in a temporary in-memory SQLite database only. Fix the most common error it finds.
- [x] 13. **40-question test** (5 h): plant errors (list kept outside the repo), measure how many the pipeline catches, compare with a single chat.
- [ ] 14. **One overall mock** (1 h) built to the exam guidelines.
- [ ] 15. **Two classmates try it** (1 h): fix where they get stuck.
- [ ] 16. **Internship Radar: weekly shortlist** (3 h), outside this repo.

If this week gets tight, drop 14 first, then 16. Keep 13.

## Week 4, 4-8 January, light uni week: finished (10 h)

No new Checkpoint features this week.

- [ ] 17. **Fresh setup test** (1 h): follow the README from an empty folder.
- [ ] 18. **Demo** (2 h): test two browsers and one phone, record a demo video.
- [ ] 19. **README results and case study** (4 h).
- [ ] 20. **Daily Desk: morning plan and weekly review** (3 h), outside this repo.

## Rules

- Commit before letting an agent change files, and push at the end of every session.
- The solver never sees the answers.
- Never put answers or planted errors in `CLAUDE.md`, because every agent in this folder reads it.
- No passwords, API keys, private data or lecture slides in the repo.
- No accounts, uploads or live AI calls in the first version.

## Log

Newest first. One line per session.

| Date | Done and checked | Next step |
| --- | --- | --- |
| 19 Dec | Live on GitHub Pages, works on phone | Step 12 |
| 17 Dec | Quiz page finished: cover, results, retry, dark mode, 2 topics | Step 10 |
| 17 Dec | nulls topic, 10 questions, solver 10 of 10 | Step 9 |
| 16 Dec | Claude Code set up, solver 10 of 10 on joins | Step 5 |
| 15 Dec | Format checker works, 4 of 4 solved blind | Step 1 |
