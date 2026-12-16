# Before figure

**16 Dec 2026:** 20 questions from a plain-chat database mock, checked by Claude, with the SQL run in SQLite 3.53.

**Result: 0 wrong, 1 unclear, 1 weak. 18 of 20 clean.**
Also: the key uses only B (14) and C (6), never A or D, so a student who always picks B scores 70%.

| Q | Verdict | Why |
| --- | --- | --- |
| 16 | Unclear | Says option B (a column not in GROUP BY) is invalid. Standard SQL agrees, but SQLite and MySQL run it, so the answer depends on the database. |
| 19 | Weak | Wrong option A, "SUM counts NULL as 0", gives the same total as the right answer except when every value is NULL. |
| Others | OK | 2, 3, 10, 11, 13, 14, 15, 17 and 18 checked by running the SQL. The rest checked by reasoning. |

**Caveat:** the mock came from one Claude answer and was checked by Claude, with no human check. The old mock wasn't available, so treat this as a rough baseline. The step 13 test measures the pipeline properly.

The full mock and key are in the project files, `checkpoint/testing/before-mock.md`.
