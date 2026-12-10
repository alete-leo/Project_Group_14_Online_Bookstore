
-- Group 14 Online Bookstore
-- Add publication dates to the sample books.
-- Run this in pgAdmin 4 while connected to BookstoreDB.

ALTER TABLE public.books
ADD COLUMN IF NOT EXISTS publication_date DATE;

UPDATE public.books
SET publication_date = CASE id
    WHEN 2 THEN '1937-09-21'::DATE
    WHEN 3 THEN '1813-01-28'::DATE
    WHEN 4 THEN '2019-02-05'::DATE
    WHEN 5 THEN '1965-08-01'::DATE
    WHEN 6 THEN '1897-05-26'::DATE
    WHEN 7 THEN '2005-09-01'::DATE
    WHEN 8 THEN '1954-07-29'::DATE
    WHEN 9 THEN '2001-09-11'::DATE
    WHEN 10 THEN '2024-09-10'::DATE
    ELSE publication_date
END
WHERE id BETWEEN 2 AND 10;

-- Verify the publication date
SELECT id, title, publication_date
FROM public.books
ORDER BY publication_date;
