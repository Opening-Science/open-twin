---
"@open-twin/provider-whoop": patch
---

Read a WHOOP sleep `timezone_offset` of `Z` (UTC) as `+00:00`. Check each
record of a WHOOP page on its own: a record in an unexpected shape is skipped
and reported as one `validation` issue with the count only, and the rest of
its page and the other pages are kept, where before the whole collection was
dropped. A page that fails as a whole keeps the records from the pages before
it, and its failure is still reported.
