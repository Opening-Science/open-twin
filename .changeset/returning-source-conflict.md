---
"@open-twin/aggregate": minor
---

`updateReconciliationConfiguration` now reports a source appended to an existing
preference as a conflict that needs resolution, so an excluded source that is
removed and later re-added no longer returns silently as a fallback. It returns
`ok: false` with an `invalid-catalogue` problem for a corrupt catalogue snapshot
(a missing version or connectors field, a malformed entry, or a sparse array)
instead of throwing or proposing. A change of catalogue schema is reported as
`schema-changed` before the new catalogue's entries are read.
