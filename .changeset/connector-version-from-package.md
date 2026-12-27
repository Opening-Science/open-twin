---
"@open-twin/aggregate": patch
"@open-twin/genomics-vcf": patch
"@open-twin/hl7v2": patch
"@open-twin/provider-google-health": patch
"@open-twin/open-wearables": patch
"@open-twin/provider-oura": patch
"@open-twin/provider-vitronic": patch
"@open-twin/provider-whoop": patch
---

Tag output with the package's own version. The connector tag on each bundle
was written as `0.1.0` in the source, so a released package would have kept
naming `0.1.0` whatever its version. It is now read from `package.json` at
build time.
