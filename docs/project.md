<p align="center">
  <img src="assets/lab-logo.png" width="150" alt="NTU ICVG lab logo">
</p>

<h3 align="center">
  HiGFT-Occ: Hierarchical Gaussian Reasoning with Progressive<br>
  Temporal Fusion for 3D Semantic Occupancy Prediction
</h3>

<p align="center">
  <strong>Peng Ping, Tao Li, Quan Shi, Weiping Ding, Witold Pedrycz</strong><br>
  Nantong University
</p>

<h2 align="center">Method</h2>

HiGFT-Occ employs a hierarchical Gaussian representation to facilitate multi-view feature aggregation, wherein parent-level contextual features guide the refinement of sampling offsets and attention weights at the child level. Furthermore, Progressive Gaussian Temporal Fusion (PGTF) progressively aggregates historical features across hierarchical spatial neighborhoods and integrates relevant temporal information into current Gaussian representations for 3D semantic occupancy prediction.

![HiGFT-Occ framework showing hierarchy-guided Gaussian sampling, ray–view aggregation and progressive Gaussian temporal fusion](assets/higft-occ-framework.png)

## Occupancy Prediction Demo

**Prediction vs. Ground Truth** | [Multi-View Predictions](multiview.md#occupancy-prediction-demo)

![Six camera views with HiGFT-Occ predictions and ground truth during daytime and nighttime driving](assets/demo-comparison.gif)

For offline viewing, download and extract the repository, then open `docs/index.html` in your browser.
