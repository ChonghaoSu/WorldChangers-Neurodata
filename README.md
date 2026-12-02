# WorldChangers NeuroData — Open BCI & Neural Dataset Catalog

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24737202.svg)](https://doi.org/10.5281/zenodo.24737202)

A curated, machine-readable catalog of public neural datasets for BCI,
neurotechnology, and computational neuroscience.

[WorldChangers](https://www.worldchangers.network/) is a nonprofit BCI startup
accelerator working to make neurotechnology resources more accessible. Browse
the human-friendly [NeuroData catalog](https://www.worldchangers.network/neurodata)
or use the structured metadata in this repository.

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

### Datasets

This table is generated from [`catalog/datasets.json`](catalog/datasets.json).
Run `npm run build:indexes` after changing the catalog; do not edit the table
directly.

<!-- BEGIN GENERATED DATASET TABLE -->
| Dataset | Category | Modalities | Population | License |
| --- | --- | --- | ---: | --- |
| [AJILE12 Naturalistic iEEG + Pose](https://dandiarchive.org/dandiset/000055) | Multimodal | ECoG, Video pose | 12 participants | CC BY 4.0 |
| [Alzheimer's & Dementia EEG](https://openneuro.org/datasets/ds004504) | Clinical | EEG | 88 participants | CC0 |
| [BCI Competition IV Dataset 2a (Graz)](https://www.bbci.de/competition/iv/) | Motor imagery | EEG, EOG | 9 participants | CC BY-ND 4.0 |
| [Burst c-VEP BCI](https://nemar.org/dataset/nm000163) | BCI | EEG | 12 participants | CC BY 4.0 |
| [CAP Sleep Database](https://physionet.org/content/capslpdb/1.0.0/) | Sleep | EEG, PSG | 108 recordings | ODC-By v1.0 |
| [CHB-MIT Scalp EEG](https://physionet.org/content/chbmit/1.0.0/) | Clinical | EEG | 22 participants | ODC-By v1.0 |
| [Dreem Open Sleep Datasets](https://github.com/Dreem-Organization/dreem-learning-open) | Sleep | EEG, EOG, EMG, Respiration | 80 nights | MIT |
| [EEG During Mental Arithmetic](https://physionet.org/content/eegmat/1.0.0/) | Cognitive | EEG | 36 participants | ODC-By v1.0 |
| [EEG Motor Movement / Imagery](https://physionet.org/content/eegmmidb/1.0.0/) | Motor imagery | EEG | 109 participants | ODC-By v1.0 |
| [ERP CORE](https://osf.io/thsqg/) | Cognitive | EEG | 40 participants | CC BY-SA 4.0 |
| [Epilepsy Working Memory iEEG + Scalp EEG](https://openneuro.org/datasets/ds004752) | Clinical | Scalp EEG, iEEG | 15 participants | CC0 |
| [Eye-BCI Multimodal Dataset](https://www.synapse.org/Synapse:syn64005218) | Multimodal | EEG, Eye tracking, Video | 31 participants | CC0 1.0 |
| [FACED Affective EEG](https://nemar.org/dataset/nm000112) | Emotion | EEG | 123 participants | CC BY 4.0 |
| [Haaglanden Sleep Staging](https://physionet.org/content/hmc-sleep-staging/1.1/) | Sleep | EEG, EOG, EMG, ECG, PSG | 151 recordings | CC BY 4.0 |
| [Healthy Brain Network EEG](https://openneuro.org/datasets/ds005505) | Clinical | EEG | 136 participants | CC BY-SA 4.0 |
| [Helsinki Neonatal Seizure EEG](https://zenodo.org/records/2547147) | Clinical | EEG | 79 participants | CC BY 4.0 |
| [High-Gamma Motor Execution](https://web.gin.g-node.org/robintibor/high-gamma-dataset/) | Motor execution | EEG | 14 participants | CC BY 4.0 |
| [Hybrid EEG–fNIRS BCI](https://doc.ml.tu-berlin.de/hBCI/) | Multimodal | EEG, fNIRS | 29 participants | GPL-3.0 |
| [Imagined Emotion EEG](https://openneuro.org/datasets/ds003004) | Emotion | EEG | 34 participants | CC0 |
| [LEMON Mind–Brain–Body](https://ftp2.gwdg.de/pub/misc/MPI-Leipzig_Mind-Brain-Body-LEMON/) | Cognitive | EEG, MRI, Behavior, Physiology | 216 participants | CC BY 4.0 |
| [M3CV Multi-Task EEG](https://nemar.org/dataset/nm000166) | BCI | EEG | 95 participants | CC BY 4.0 |
| [MAMEM SSVEP Database](https://physionet.org/content/mssvepdb/1.0.0/) | BCI | EEG | 11 participants | ODC-By v1.0 |
| [OpenBMI EEG Dataset](https://doi.org/10.5524/100542) | BCI | EEG, EMG | 54 participants | CC0 1.0 |
| [P300 BCI Speller (bigP3BCI)](https://physionet.org/content/bigp3bci/1.0.0/) | BCI | EEG | 267 participants | CC BY 4.0 |
| [PEERS Memory EEG](https://openneuro.org/datasets/ds004395) | Cognitive | EEG | 364 participants | CC0 |
| [Parkinson's Auditory Oddball EEG](https://openneuro.org/datasets/ds003490) | Clinical | EEG | 50 participants | CC0 |
| [Resting & Cognitive State EEG](https://openneuro.org/datasets/ds004148) | Cognitive | EEG | 60 participants | CC0 |
| [STEW Workload EEG](https://ieee-dataport.org/open-access/stew-simultaneous-task-eeg-workload-dataset) | Cognitive | EEG | 48 participants | CC BY |
| [Siena Scalp EEG](https://physionet.org/content/siena-scalp-eeg/1.0.0/) | Clinical | EEG | 14 participants | CC BY 4.0 |
| [Sleep-EDF Database Expanded](https://physionet.org/content/sleep-edfx/1.0.0/) | Sleep | EEG, EOG, EMG, PSG | 78 participants | ODC-By v1.0 |
| [THINGS-EEG](https://openneuro.org/datasets/ds003825) | Cognitive | EEG | 50 participants | CC0 |
| [THINGS-EEG2](https://osf.io/3jk45/) | Cognitive | EEG | 10 participants | CC BY 4.0 |
| [Thinking Out Loud: Inner Speech EEG](https://openneuro.org/datasets/ds003626) | Speech | EEG, EOG, EMG | 10 participants | CC0 |
| [WBCIC-SHU Motor Imagery](https://doi.org/10.25452/figshare.plus.22671172.v5) | Motor imagery | EEG | 62 participants | CC BY 4.0 |
<!-- END GENERATED DATASET TABLE -->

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
