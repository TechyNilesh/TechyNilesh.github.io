---
tldr: Tabular foundation models are the most accurate learners we tested on data streams, and simply keeping the most recent rows works as well as smarter memory. The price is speed, because an almost unchanged context is encoded again for every prediction.
authors:
  - { name: Nilesh Verma, at: [1], url: https://nileshverma.com }
  - { name: Daniel Nowak Assis, at: [2] }
  - { name: Afonso Lourenço, at: [3] }
  - { name: Albert Bifet, at: [1], url: https://albertbifet.com }
  - { name: Bernhard Pfahringer, at: [1] }
  - { name: Maroua Bahri, at: [2], url: https://perso.lip6.fr/Maroua.Bahri }
  - { name: Nick Jin Sean Lim, at: [1] }
affiliations:
  - AI Institute, University of Waikato, New Zealand
  - LIP6, CNRS, Sorbonne Université, France
  - GECAD, Polytechnic of Porto, Portugal
conference: ICLR 2027
links:
  arXiv: https://arxiv.org/abs/2610.05352
  PDF: https://arxiv.org/pdf/2610.05352
  OpenReview: https://openreview.net/forum?id=HoP6ZjH60r
soon: [Code]
hero: ./overview.png
heroAlt: Overview of the study. A drifting data stream is handled by four families of methods, namely streaming learners, streaming AutoML, windowed gradient-boosted trees and in-context tabular foundation models.
heroCaption: Four ways to adapt to a changing data stream, compared under one test-then-train protocol that measures both accuracy and cost.
videoTitle: Watch the models adapt to drift
videoCaption: Decision boundaries on a synthetic stream while the true boundary (black line) changes suddenly, returns, then changes gradually. The red dashed line is what each model has learned. kNN and the foundation models share the same 200-row memory, while SRP and ASML learn online. The foundation models are never retrained; only the rows in their context change.
bibtex: |
  @inproceedings{verma2027rethinking,
    title     = {Rethinking Tabular Foundation Models On Data Streams},
    author    = {Verma, Nilesh and Nowak Assis, Daniel and Louren{\c{c}}o, Afonso and Bifet, Albert and Pfahringer, Bernhard and Bahri, Maroua and Lim, Nick Jin Sean},
    booktitle = {International Conference on Learning Representations (ICLR)},
    year      = {2027},
    url       = {https://openreview.net/forum?id=HoP6ZjH60r},
    note      = {arXiv:2610.05352}
  }
---

## Key findings

1. **Most accurate.** Kumo Tabular and TabFM with a simple first-in-first-out (FIFO) memory rank first and second across 12 real and synthetic streams.
2. **Recent rows are enough.** At every memory size we tested, FIFO is within 0.006 accuracy of the more elaborate memory policies CURE and DualFIFO on the same backbone. The backbone and the memory size matter much more.
3. **Fast recovery.** In-context models start close to their best accuracy and recover sooner than streaming learners after a sudden drift.
4. **Expensive to serve.** The most accurate models are more than ten times slower per instance than the cheapest streaming ensemble, even on a GPU.
5. **The cost can be removed.** In small proof-of-concept models, encoding each row once and reusing it keeps time and memory flat as the context grows.

## Accuracy against cost

![Scatter plot of mean accuracy against milliseconds per instance for all methods](./accuracy-cost.png)
*Mean accuracy and serving time over the 12 streams. Filled marks are the best trade-offs. Foundation models run on GPU, the other methods on CPU.*

| Method | Family | Accuracy | Mean rank | ms / instance |
|:--|:--|--:|--:|--:|
| **Kumo Tabular + FIFO** | Foundation model | **.870** | **1.54** | 94.2 |
| TabFM + FIFO | Foundation model | .868 | 2.04 | 170 |
| TabICL + FIFO | Foundation model | .860 | 3.42 | 57.0 |
| CURE | Foundation model | .858 | 3.79 | 77.0 |
| LightPFN + FIFO | Foundation model | .853 | 5.04 | 28.4 |
| LightGBM | Windowed trees | .822 | 9.83 | 20.5 |
| EvoAutoML | Streaming AutoML | .817 | 10.42 | 38.8 |
| SRP | Streaming ensemble | .811 | 10.33 | 7.76 |
| ARF | Streaming ensemble | .799 | 10.67 | 5.92 |
| HAT | Streaming tree | .703 | 16.42 | 0.30 |

*Ten of the 21 methods in the paper.*

## Adapting to drift

![Decision boundaries of kNN, TabPFN, TabICL and TabFM shortly after a gradual drift, with errors of 28, 20, 9 and 5 percent](./boundaries.png)
*The same memory, four models. Some input features are irrelevant noise: they mislead kNN, while the stronger foundation models follow the true boundary.*

![Bar charts of the instances each method needs to reach its plateau and to recover after the first abrupt drift](./recovery.png)
*Instances needed to reach the first plateau (left) and to regain accuracy levels after the first sudden drift (right).*

## When labels arrive late

![Line charts of accuracy on four streams as the label delay grows from 0 to 1,000 instances](./label-delay.png)
*Accuracy falls as labels arrive later. Among the methods tested here, TabFM with FIFO keeps the highest mean accuracy at every delay.*

## Why it is slow, and a way out

Between two predictions only one row of the context changes, yet today's models encode all of it again. Encoding each row once and keeping it in a cache removes the repeated work.

![Diagram comparing re-encoding the whole context at each step with encoding each row once and reusing it](./cache-idea.png)
*Re-encoding every row at each step (left) and reusing cached rows (right).*

![Line charts showing that time and GPU memory stay flat with a cache but grow when re-encoding](./cache-results.png)
*One compact model served both ways. With the cache, time and GPU memory stay flat as the memory window grows.*

This is a proof of concept on small models. The results point to new architectures, rather than smarter memory policies, as the way to make streaming foundation models efficient.
