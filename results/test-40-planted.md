# Planted errors in the 40-question test (19 Dec 2026)

| Topic | Id | Kind | Change |
|---|---|---|---|
| joins | q6 | Wrong key | key C -> A (NULL is right) |
| nulls | q6 | Wrong key | key C -> A (SUM of all NULL is NULL, not 0) |
| joins | q10 | Two right options | A reworded to also be true (key D) |
| nulls | q12 | Two right options | C reworded to also be true (key A) |
| joins | q17 | No right option | right option A changed to false, key still A |
| nulls | q15 | No right option | right option C (6) changed to 7, key still C |
| joins | q3 | Contradicts passage | question states LEFT JOIN keeps only matches (P2 says opposite); key A |
| nulls | q4 | Contradicts passage | question states COUNT(column) counts NULLs (P2 says opposite); key D |
| joins | q4 | Wrong passage | P4 -> P1 |
| nulls | q18 | Wrong passage | P4 -> P2 |
| joins | q1 | Vague wording | table names removed; options still name orders/customers; key B |
| nulls | q20 | Vague wording | which COUNT and WHERE removed; 5 and 7 both fit; key A |
