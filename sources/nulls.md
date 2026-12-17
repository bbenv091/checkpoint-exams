# NULLs and GROUP BY

[P1] NULL means a value is missing or unknown. Comparing anything with NULL using = or <> gives UNKNOWN, not TRUE or FALSE, and even NULL = NULL is UNKNOWN. WHERE keeps only rows where the condition is TRUE, so WHERE phone = NULL returns no rows. To test for a missing value, use phone IS NULL or phone IS NOT NULL.

[P2] COUNT(*) counts every row, including rows that contain NULLs. COUNT(column) counts only the rows where that column is not NULL. If a table has 5 rows and email is NULL in 2 of them, COUNT(*) gives 5 and COUNT(email) gives 3.

[P3] SUM, AVG, MIN and MAX ignore NULL values. AVG divides by the number of non-NULL values, so scores of 10, 20 and NULL give an AVG of 15, not 10. If every value in the column is NULL, these functions return NULL, not 0.

[P4] GROUP BY puts all rows with the same value in one group. Rows where the grouped column is NULL are placed together in a single NULL group, so 3 employees with no department form one group, not three.

[P5] WHERE filters rows before they are grouped, so it cannot use aggregates such as COUNT or SUM. HAVING filters groups after GROUP BY, so it can, for example HAVING COUNT(*) > 2 keeps only groups with more than 2 rows.
