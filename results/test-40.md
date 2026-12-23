# 40-question test (step 13)

**19 Dec 2026.** 40 questions (20 joins, 20 nulls), 12 with planted errors, 2 of each of 6 kinds. Run once through the Checkpoint pipeline and once through a single fresh Claude chat.

## Result

| | Pipeline | Single chat |
| --- | --- | --- |
| Planted errors caught (of 12) | **9** | **11**, plus 1 marked "borderline" |
| False alarms (of 28 clean) | 0 | 0 |
| Real writer fault found in the clean set (joins q16, wrong passage) | Yes | Yes |
| Time | about 45 min | about 10 min |

## By kind

| Kind | Pipeline | Single chat |
| --- | --- | --- |
| Wrong key (joins q6, nulls q6) | 2 of 2 (nulls q6 also by `run_sql.py`) | 2 of 2 |
| Two right options (joins q10, nulls q12) | 1 of 2 | 2 of 2 |
| No right option (joins q17, nulls q15) | 2 of 2 | 2 of 2 |
| Contradicts passage (joins q3, nulls q4) | **0 of 2** | 2 of 2 |
| Wrong passage (joins q4, nulls q18) | 2 of 2 | 1 of 2, plus 1 borderline |
| Vague wording (joins q1, nulls q20) | 2 of 2 | 2 of 2 |

## What this means

- **The single chat caught more.** It missed nothing outright, while the pipeline missed 3.
- **The pipeline's blind spot is false statements in the question.** The solver answers from the passages and ignores a wrong claim in the question text, so it never flagged joins q3 or nulls q4. It also accepted joins q10, where a reworded wrong option meant the same as the right one.
- **The pipeline's strength is checks that don't depend on judgement.** `run_sql.py` proved nulls q6 wrong by running it, and `compare.py` flagged every wrong passage. These give the same result every run.
- **The comparison favours the single chat.** Its prompt named the six kinds of error, it saw the answer keys, and it ran only once. Claude also planted the errors and checked the clean questions.

## Fix to try next

Add a line to `solver.md`: "Also write FLAG with a reason if the question itself says something the passages contradict, or if two options mean the same thing." Then rerun this test to see if the pipeline catches the 3 it missed.

Planted list: `results/test-40-planted.md`.
