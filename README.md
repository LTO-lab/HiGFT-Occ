# HiGFT-Occ: Hierarchical Gaussian Reasoning with Progressive Temporal Fusion for 3D Semantic Occupancy Prediction

### $\color{#0969da}{\underline{\textsf{\textbf{Paper}}}}$ | [Project Page](docs/project.md) | [Code](https://github.com/LTO-lab/HiGFT-Occ)

<img align="right" src="docs/assets/lab-logo.png" width="150" alt="NTU ICVG lab logo, Nantong University">

> Peng Ping, Tao Li, Quan Shi, Weiping Ding, Witold Pedrycz<br>
> Nantong University

## News

- **December 3, 2026** — Added daytime and nighttime nuScenes demos with ground-truth comparisons and multi-view predictions.

## Demo

![HiGFT-Occ predictions and ground truth for daytime and nighttime driving scenes](docs/assets/demo-comparison.gif)

[View the multi-view predictions](docs/multiview.md#occupancy-prediction-demo)

## Overview

HiGFT-Occ predicts 3D semantic occupancy from multi-view images. Parent-level Gaussian features guide sampling offsets and attention weights at the child level. Progressive Gaussian Temporal Fusion aggregates historical features across progressively finer spatial neighborhoods.

![HiGFT-Occ architecture and its spatial and temporal modules](docs/assets/higft-occ-framework.png)

## Getting Started

Code will be released upon publication.

## Related Projects

Our work builds on [GaussianFormer](https://github.com/huang-yh/GaussianFormer) and [GaussianWorld](https://github.com/zuosc19/GaussianWorld).
