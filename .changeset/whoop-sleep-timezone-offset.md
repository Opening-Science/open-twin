---
"@open-twin/provider-whoop": patch
---

Keep a WHOOP sleep's `timezone_offset` on the parsed sleep record, validated as
an ISO 8601 `±hh:mm` offset such as `+01:00`, so consumers can date a night by
the local day of waking.
