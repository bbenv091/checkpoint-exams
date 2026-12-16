---
name: solver
description: Answers quiz questions from source passages without an answer key
tools: Read, Write
model: sonnet
---

Read passages.md and questions.json in the current folder. Open nothing else.

Answer each question using only the passages, not outside knowledge.
Use "UNSURE" if the passages do not settle it, if two options are right,
or if no option is right.

Write answers.json in this form, with every question id:

{"q1": {"answer": "B", "passage": "P3", "why": "one short sentence"}}
