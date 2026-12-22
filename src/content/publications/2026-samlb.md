---
title: "SAMLB: A Streaming AutoML Benchmark"
authors:
  - Nilesh Verma
  - Albert Bifet
  - Bernhard Pfahringer
  - Maroua Bahri
venue: AutoML 2026 — International Conference on Automated Machine Learning (ABCD Track), Ljubljana, Slovenia
badge: AutoML
type: conference
date: 2026-09
links:
  Paper: https://openreview.net/forum?id=ILnKqGdSe7
keywords:
  - AutoML
  - Data Streams
  - Benchmark
---

In recent years, streaming automated machine learning (AutoML) has become an active research field. Unfortunately, comparing streaming AutoML frameworks is challenging because they live in different software ecosystems, draw on different learner pools, and are evaluated under incompatible protocols. We introduce SAMLB (Streaming Automated Machine Learning Benchmark), an open-source and extensible benchmarking framework that follows best practices and removes the most common pitfalls when comparing streaming AutoML systems. SAMLB places streaming AutoML frameworks behind a single interface, uses a shared learner pool where framework designs allow it, and evaluates them under a common protocol on a curated suite of classification and regression streams. The benchmark uses public datasets and can be easily extended with other streaming AutoML frameworks. We use SAMLB to conduct a controlled comparison of current state-of-the-art streaming AutoML frameworks and analyse their performance across various tasks.
