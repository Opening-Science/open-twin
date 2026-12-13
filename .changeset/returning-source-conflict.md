---
"@open-twin/aggregate": minor
---

`updateReconciliationConfiguration` now reports a source appended to an existing
preference as a conflict that needs resolution, so an excluded source that is
removed and later re-added no longer returns silently as a fallback. It accepts
`unknown` input like the validator, and returns `ok: false` with an
`invalid-catalogue` problem for a corrupt catalogue snapshot instead of throwing.
