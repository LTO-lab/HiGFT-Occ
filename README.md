# HiGFT-Occ: Hierarchical Gaussian Reasoning with Progressive Temporal Fusion for 3D Semantic Occupancy Prediction

### [Paper](#paper-pending "Paper link not yet available") | [Project Page](https://lto-lab.github.io/HiGFT-Occ/) | [Code](https://github.com/LTO-lab/HiGFT-Occ)

<img align="right" src="docs/assets/lab-logo.png" width="150" alt="NTU ICVG lab logo, Nantong University">

> Peng Ping, Tao Li, Quan Shi, Weiping Ding, Witold Pedrycz<br>
> Nantong University

## News

- **December 3, 2026** — The interactive HiGFT-Occ demo is now available.

## Demo

<a href="https://lto-lab.github.io/HiGFT-Occ/?view=comparison#demo"><kbd>&nbsp;Prediction vs. Ground Truth&nbsp;</kbd></a>
<a href="https://lto-lab.github.io/HiGFT-Occ/?view=multiview#demo"><kbd>&nbsp;Multi-View Predictions&nbsp;</kbd></a>

![HiGFT-Occ predictions and ground truth for daytime and nighttime driving scenes](docs/assets/demo-comparison.gif)

## Overview

HiGFT-Occ predicts 3D semantic occupancy from multi-view images. Parent-level Gaussian features guide sampling offsets and attention weights at the child level. Progressive Gaussian Temporal Fusion aggregates historical features across progressively finer spatial neighborhoods.

![HiGFT-Occ architecture and its spatial and temporal modules](docs/assets/higft-occ-framework.png)

## Getting Started

Code will be released upon publication.

## Related Projects

Our work builds on [GaussianFormer](https://github.com/huang-yh/GaussianFormer) and [GaussianWorld](https://github.com/zuosc19/GaussianWorld).
