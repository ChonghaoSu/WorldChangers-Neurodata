# Contributing

Contributions that correct metadata or add a well-documented public neural
dataset are welcome.

## Before adding a dataset

Confirm that:

- the source URL belongs to the publisher, an institutional repository, or a
  recognized research archive;
- reuse or access terms are visible on the source page;
- participant and recording counts are not conflated;
- channel counts, sampling rates, formats, and file sizes distinguish raw from
  processed releases;
- the citation identifies the dataset, not merely a related paper; and
- the entry does not include private, proprietary, synthetic, or raw signal
  files.

Datasets with controlled access may be proposed only when their access
requirements and redistribution restrictions are explicit. A page that merely
says “available on request” is not sufficient.

## Make a change

1. Edit `catalog/datasets.json`.
2. Set `verifiedOn` to the date on which you checked the authoritative source.
3. Rebuild and validate:

   ```powershell
   npm run build:indexes
   npm test
   ```

4. Include the authoritative source and license pages in the pull request.

Generated files under `catalog/categories/` and `catalog/index.json` must match
the source catalog.

## Metadata conventions

- Use a stable lowercase kebab-case `id`.
- Use `participants` only for unique people. Use `participant entries`,
  `records`, `recordings`, or `nights` when that is what the publisher counts.
- Preserve ranges and heterogeneous acquisition settings rather than choosing a
  representative value.
- Use an SPDX identifier when one accurately represents the publisher's stated
  license. Do not infer a license from repository defaults.
- Leave unknown optional values as `null`; do not guess.
- Prefer versioned DOI or release URLs when available.

## Corrections

Metadata changes should cite the authoritative page that supports the
correction. If a publisher withdraws files or changes access terms, update or
remove the entry promptly.
