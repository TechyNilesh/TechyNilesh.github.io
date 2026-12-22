---
title: A Comparative Benchmark for Financial Asset Recommendation
authors:
  - Nilesh Verma
  - Mariam Barry
  - Louay Nagati
  - Albert Bifet
venue: FMLTS Workshop @ ACML 2026 — Future of Machine Learning for Time Series (non-archival workshop paper), Melbourne, Australia
badge: ACML-W
type: conference
date: 2026-12
links:
  Paper: https://fmlts.github.io/papers/13_A_Comparative_Benchmark_for.pdf
keywords:
  - Financial AI
  - Asset Recommendation
  - Time-Series Foundation Models
  - Benchmark
  - Recommender Systems
---

Financial asset recommendation is a challenging task that requires modelling heterogeneous information, including asset price time series, customer transactions and investor risk profiles, while addressing both client preferences and investment performance under evolving market conditions. Using the TuiML framework, we extend the FAR-Trans benchmark on real-world banking data, comparing collaborative filtering, price-based regression, statistical and deep forecasting, time-series foundation models and hybrids that combine collaborative-filtering preferences with forecast-based scores through score blending and preference-prioritised ranking. A common walk-forward protocol evaluates purchase prediction, hypothetical investment returns and predictive skill while accounting for overlapping test windows and multiple comparisons. Our extensive benchmark reveals that collaborative filtering better predicts customer purchases, whereas forecasting-based approaches generally achieve higher returns under the benchmark's six-month, equal-weight investment strategy. Much of the observed profitability reflects volatility exposure rather than predictive skill. Only selected zero-shot time-series foundation models retain statistically significant predictive skill after controlling for volatility, although no method significantly outperforms the volatility baseline in returns. Combining time-series foundation-model forecasts with preference signals raises returns over naive-forecast hybrids at matched purchase-prediction accuracy, although not significantly.
