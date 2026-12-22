---
title: "AutoDSC: Automated Algorithm Selection and Tuning for Non-Stationary Data Stream Clustering"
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
  - Clustering
  - Algorithm Selection
---

Data stream clustering is a fundamental challenge across domains such as IoT sensor networks, network intrusion detection, social media analysis, and financial monitoring, where distributions shift continuously and no single algorithm or configuration remains effective throughout. The problem is compounded by the absence of ground-truth labels in most streaming environments, leaving practitioners with no principled way to select or tune a clustering algorithm as the stream evolves. Despite the success of AutoML in supervised settings, automated algorithm selection for unsupervised data streams remains largely unexplored. We introduce AutoDSC (Automated Data Stream Clustering), a novel AutoML framework that addresses this gap by continuously searching the joint algorithm-and-hyperparameter space using Population-Guided Stochastic Search Optimisation (PGSSO) with recency-weighted elite guidance and adaptive exploration, selecting the best configuration at each stage through a multi-objective, label-free quality measure. Experiments on real-world and synthetic streams show that AutoDSC achieves the highest clustering quality among state-of-the-art stream clustering and AutoML baselines while remaining computationally competitive.
