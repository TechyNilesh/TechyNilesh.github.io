---
title: "AutoDD: Learning to Select Drift Detectors for Evolving Data Streams"
authors:
  - Nilesh Verma
  - Albert Bifet
  - Bernhard Pfahringer
  - Maroua Bahri
venue: ICDM 2026 — IEEE International Conference on Data Mining, Shenyang, China
badge: ICDM
type: conference
date: 2026-11
selected: true
keywords:
  - AutoML
  - Data Streams
  - Concept Drift
  - Drift Detection
---

Concept drift, the change in the distribution of streaming data over time, significantly impacts the performance of machine learning models. While numerous drift detection methods have been proposed, selecting and configuring the most suitable detector for a specific data stream remains a challenging task. Existing AutoML frameworks for streaming data that automate model selection rely on fixed drift detection strategies, leaving a critical gap in automation. This paper introduces AutoDD (Automated Drift Detector), a novel framework that jointly automates detector selection and hyperparameter configuration using a hierarchical learning approach. AutoDD extracts comprehensive online meta-features and employs a two-level hierarchical selection algorithm to adaptively choose both the detector and its configuration. Experiments on ten synthetic and real-world datasets show that AutoDD outperforms state-of-the-art detectors while maintaining computational efficiency.
