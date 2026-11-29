# WorldChangers NeuroData

A curated, machine-readable catalog of public neural datasets for BCI,
neurotechnology, and computational neuroscience.

This repository indexes metadata and links to authoritative publishers. It does
**not** host raw signals, mirror third-party files, or contain WorldChangers
proprietary or synthetic data packs.

## Catalog

- **34 datasets**
- **9 research categories**
- EEG, iEEG/ECoG, fNIRS, PSG, eye tracking, video pose, and peripheral signals
- Explicit license, access, citation, acquisition, and provenance fields
- Dataset source metadata last reviewed on **2026-11-29**

| Category | Datasets |
| --- | ---: |
| BCI | 5 |
| Clinical | 7 |
| Cognitive | 8 |
| Emotion | 2 |
| Motor execution | 1 |
| Motor imagery | 3 |
| Multimodal | 3 |
| Sleep | 4 |
| Speech | 1 |

Start with [`catalog/index.json`](catalog/index.json), use the complete
[`catalog/datasets.json`](catalog/datasets.json), or load one of the generated
files under [`catalog/categories/`](catalog/categories/).

## Quick start

```powershell
git clone https://github.com/ChonghaoSu/WorldChangers-Neurodata.git
Set-Location WorldChangers-Neurodata
npm test
```

Load the catalog directly in PowerShell:

```powershell
$CatalogUrl = "https://raw.githubusercontent.com/ChonghaoSu/WorldChangers-Neurodata/main/catalog/datasets.json"
$Datasets = Invoke-RestMethod -Uri $CatalogUrl
$Datasets |
  Where-Object { $_.category -eq "BCI" } |
  Select-Object title, modalities, license
```

## Repository structure

```text
catalog/
  datasets.json          Complete source-of-truth catalog
  index.json             Counts and category entry points
  categories/            Generated category-specific catalogs
schema/
  dataset.schema.json    JSON Schema for one dataset entry
scripts/
  build-indexes.mjs      Rebuilds generated indexes
  validate-catalog.mjs   Checks identifiers, provenance, and required metadata
```

`catalog/datasets.json` is the source of truth. Do not edit generated files in
`catalog/categories/` or `catalog/index.json` by hand.

## Inclusion policy

A dataset must:

1. Have an authoritative, stable publisher or repository page.
2. State reuse or access terms.
3. Be relevant to BCI, neurotechnology, or neural-signal research.
4. Include enough acquisition and population metadata to assess suitability.
5. Link to the original publisher; this repository never redistributes files.

An entry marked **Free account required** is discoverable to the public but
requires publisher registration. Always review the publisher's current terms
before downloading or using a dataset.

## Validate a change

```powershell
npm run build:indexes
npm run validate
npm test
```

See [`CONTRIBUTING.md`](CONTRIBUTING.md) before proposing a dataset.

## Licensing

- Catalog metadata and documentation: [CC0 1.0](LICENSE)
- Validation and index-building scripts: [MIT](LICENSE)
- Indexed datasets: each publisher's license shown in its catalog entry

The repository license does not alter or replace any upstream dataset license.

## Citation

Citation metadata is available in [`CITATION.cff`](CITATION.cff). When using an
indexed dataset, cite its original authors and publisher as listed in that
dataset's entry.

Maintained by [WorldChangers](https://www.worldchangers.network/).
