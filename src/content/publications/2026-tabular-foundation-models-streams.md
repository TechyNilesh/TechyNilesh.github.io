---
title: Rethinking Tabular Foundation Models On Data Streams
authors:
  - Nilesh Verma
  - Daniel Nowak-Assis
  - Afonso Lourenço
  - Albert Bifet
  - Bernhard Pfahringer
  - Maroua Bahri
  - Nick Jin Sean Lim
venue: ICLR 2027 — International Conference on Learning Representations (to appear)
badge: ICLR
type: conference
date: "2027"
selected: true
links:
  Paper: https://arxiv.org/abs/2610.05352
  Code: https://github.com/TechyNilesh/StreamTFM-Study
  OpenReview: https://openreview.net/forum?id=HoP6ZjH60r
keywords:
  - Tabular Foundation Models
  - Data Streams
  - Concept Drift
  - In-Context Learning
---

Tabular foundation models (TFMs) outperform established machine learning models on tabular benchmarks through in-context learning. Building on this success, interest is growing in applying them to data streams, where data arrive continuously and evolve over time. On a stream, a TFM adapts by updating its context rather than its parameters, so its accuracy and cost depend on which examples it keeps and how often it rebuilds its context. We therefore present a systematic study of TFMs for data stream classification, covering memory management, computational cost, and stream-specific challenges such as concept drift and delayed labels. We find that TFMs achieve the highest predictive performance, and that simply retaining the most recent examples is as effective as existing memory management techniques. They also recover faster than streaming learners after drift and keep the highest accuracy under label delay. This accuracy, however, comes at a high serving cost, since a nearly unchanged context is re-encoded at every prediction. These results point to architectural efficiency as the way forward for in-context stream learning.
