---
tldr: Tabular foundation models are the most accurate learners we tested on data streams, and simply keeping the most recent rows works as well as smarter memory. The price is speed, because an almost unchanged context is encoded again for every prediction.
authors:
  - { name: Nilesh Verma, at: [1], url: https://nileshverma.com }
  - { name: Daniel Nowak Assis, at: [2] }
  - { name: Afonso Lourenço, at: [3] }
  - { name: Albert Bifet, at: [1, 4], url: https://albertbifet.com }
  - { name: Bernhard Pfahringer, at: [1] }
  - { name: Maroua Bahri, at: [2], url: https://perso.lip6.fr/Maroua.Bahri }
  - { name: Nick Jin Sean Lim, at: [1] }
affiliations:
  - AI Institute, University of Waikato, New Zealand
  - LIP6, CNRS, Sorbonne Université, France
  - GECAD, Polytechnic of Porto, Portugal
  - Télécom Paris, IP Paris, France
logos:
  - { name: University of Waikato, src: /logos/waikato.svg, url: https://www.waikato.ac.nz }
  - { name: "AI Institute, University of Waikato", src: /logos/ai-institute.png, url: https://ai.waikato.ac.nz }
  - { name: LIP6, src: /logos/lip6.png, url: https://www.lip6.fr }
  - { name: GECAD, src: /logos/gecad.png, url: https://www.gecad.isep.ipp.pt }
  - { name: Télécom Paris, src: /logos/telecom-paris.svg, url: https://www.telecom-paris.fr, tall: true }
conference: ICLR 2027
links:
  arXiv: https://arxiv.org/abs/2610.05352
  PDF: https://arxiv.org/pdf/2610.05352
  Code: https://github.com/TechyNilesh/StreamTFM-Study
  OpenReview: https://openreview.net/forum?id=HoP6ZjH60r
hero: ./overview.png
heroAlt: Overview of the study. Four families of methods adapt to a drifting data stream. Streaming learners change their parameters, streaming AutoML changes the pipeline, windowed gradient-boosted trees refit the whole model, and in-context tabular foundation models change only their context. Mean serving times range from 0.3 to 8, 4 to 39, 16 to 22 and 28 to 619 milliseconds per instance.
heroCaption: Four ways to adapt to a changing data stream, compared under one test-then-train protocol. Orange marks the part that is updated as data arrive, and cost is the range of mean serving times.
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
| **Kumo Tabular + FIFO** | Foundation model | **.870** | **1.62** | 94.2 |
| TabFM + FIFO | Foundation model | .868 | 2.25 | 170 |
| TabICL + FIFO | Foundation model | .860 | 3.58 | 57.0 |
| CURE | Foundation model | .858 | 3.96 | 77.0 |
| LightPFN + FIFO | Foundation model | .853 | 5.21 | 28.4 |
| LightGBM | Windowed trees | .822 | 10.75 | 20.5 |
| EvoAutoML | Streaming AutoML | .817 | 11.25 | 38.8 |
| SRP | Streaming ensemble | .811 | 11.25 | 7.76 |
| ARF | Streaming ensemble | .799 | 11.50 | 5.92 |
| HAT | Streaming tree | .703 | 17.42 | 0.30 |

*Ten of the 21 methods in the paper. Time is the geometric mean over the streams.*

![Diagram of mean accuracy ranks for 19 methods, with a bar joining Kumo Tabular and TabFM](./ranks.png)
*Mean accuracy rank of the 19 non-trivial methods (lower is better). The bar joins methods that are not significantly different from the best one. Only TabFM is statistically tied with Kumo Tabular.*

## Adapting to drift

![Line charts of accuracy over time on four synthetic streams with abrupt, gradual, incremental and recurring drift](./drift-types.png)
*Accuracy over time under four types of drift. Dashed lines mark concept changes. The foundation models lead early and stay ahead through most changes, but not at every moment.*

![Decision boundaries of kNN, TabPFN, TabICL and TabFM shortly after a gradual drift, with errors of 28, 20, 9 and 5 percent](./boundaries.png)
*The same memory, four models. Some input features are irrelevant noise: they mislead kNN, while the stronger foundation models follow the true boundary.*

![Bar charts of the instances each method needs to reach its plateau and to recover after the first abrupt drift](./recovery.png)
*Instances needed to reach the first plateau (left) and to regain accuracy levels after the first sudden drift (right).*

## When labels arrive late

![Line charts of accuracy on four streams as the label delay grows from 0 to 1,000 instances](./label-delay.png)
*Accuracy falls as labels arrive later. Kumo Tabular with FIFO keeps the highest mean accuracy at every delay, closely followed by TabFM. The foundation models lose about as much as the strongest ensembles, so their lead comes from starting higher.*

## Answering many queries at once

When several predictions can share one context, the cost of encoding it is shared too. Serving 100 queries per context cuts the time per instance by roughly 40 to 120 times, with a small loss in accuracy that is largest on the smart-meter stream.

| Model | Stream | ms / instance, 1 query | 100 queries | Accuracy, 1 query | 100 queries |
|:--|:--|--:|--:|--:|--:|
| Kumo Tabular | meter | 109 | **1.48** | .942 | .911 |
| Kumo Tabular | tree_r | 97.3 | **0.89** | .796 | .792 |
| TabFM | meter | 659 | **16.2** | .926 | .896 |
| TabFM | tree_r | 296 | **5.34** | .789 | .784 |
| TabICL | meter | 88.2 | **1.89** | .906 | .875 |
| TabICL | tree_r | 111 | **0.92** | .767 | .764 |

*FIFO memory. The Kumo Tabular times for one query were measured on an NVIDIA A100, all others on an RTX A6000.*

## Why it is slow, and a way out

Between two predictions only one row of the context changes, yet today's models encode all of it again. Encoding each row once and keeping it in a cache removes the repeated work.

![Diagram comparing re-encoding the whole context at each step with encoding each row once and reusing it](./cache-idea.png)
*Re-encoding every row at each step (left) and reusing cached rows (right). Encoded rows are in orange.*

![Line charts showing that time and GPU memory stay flat with a cache but grow when re-encoding](./cache-results.png)
*One compact model served both ways. With the cache, time and GPU memory stay flat as the memory window grows.*

This is a proof of concept on small models. The results point to new architectures, rather than smarter memory policies, as the way to make streaming foundation models efficient.
