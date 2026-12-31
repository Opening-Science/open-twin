# @open-twin/provider-whoop

## 0.2.0

### Minor Changes

- Update compatibility for a breaking shared dependency release.

### Patch Changes

- db83d28: Prepare independently installable npm packages with compatible shared core
  dependencies, complete publication metadata, and verified runtime and TypeScript
  exports. Packages retain their existing APIs and mapping behavior.
  
  Use Node ESM-compatible FHIR type specifiers and include exposed Node type
  dependencies so strict TypeScript consumers work outside the workspace.
  
  Support manual package selection in GitHub Actions, with approved automated
  signed tags and publication of only the verified selected artifact.
- dbfe8d6: Keep a WHOOP sleep's `timezone_offset` on the parsed sleep record, validated as
  an ISO 8601 `±hh:mm` offset such as `+01:00`, so consumers can date a night by
  the local day of waking.
- 333fb91: Read a WHOOP sleep `timezone_offset` of `Z` (UTC) as `+00:00`. Check each
  record of a WHOOP page on its own: a record in an unexpected shape is skipped
  and reported as one `validation` issue with the count only, and the rest of
  its page and the other pages are kept, where before the whole collection was
  dropped. A page that fails as a whole keeps the records from the pages before
  it, and its failure is still reported.
- Updated dependencies [db83d28]
- Updated dependencies [1742aae]
- Updated dependencies [b1301e8]
  - @open-twin/fhir-core@0.2.0
