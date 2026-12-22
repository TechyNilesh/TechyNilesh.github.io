---
title: Neural Online Meta-learning for Automated Anomaly Detection
authors:
  - Nilesh Verma
  - Albert Bifet
  - Bernhard Pfahringer
  - Maroua Bahri
venue: KDD 2027 — Proceedings of the 33rd ACM SIGKDD Conference on Knowledge Discovery and Data Mining, San Jose, USA (to appear)
badge: KDD
type: conference
date: 2027-08
selected: true
keywords:
  - Meta-Learning
  - Streaming Anomaly Detection
  - AutoML
---

Automated anomaly detection on data streams requires selecting a detector and its hyperparameters on the fly because evolving data quickly makes any fixed configuration suboptimal. Automating this selection is hard because labels are unavailable, evaluating every candidate configuration is costly, and each decision must respect bounded memory and latency constraints. To address these challenges, we propose NOMAD (Neural Online Meta-learning for Automated Anomaly Detection), a framework that recommends effective detectors and their hyperparameter configurations from stream characteristics and updates these recommendations as the stream evolves. It maintains a pool of diverse detectors and evaluates them in a fully unsupervised manner through a consensus-based reward. This reward provides the training signal for an Algorithm-Aware Meta-Network (AAMN), whose shared encoder summarises the current stream state while algorithm-specific heads map hyperparameters to expected rewards, allowing NOMAD to rank unseen configurations without running them. To remain effective over long streams, it further combines diversity-aware selection, which preserves a robust detector pool, with drift detection, which resets the meta-learner when the distribution changes substantially. Experiments on diverse tabular datasets replayed as streams, and on streams with known drift, show that NOMAD achieves the best average rank among state-of-the-art anomaly detectors.
