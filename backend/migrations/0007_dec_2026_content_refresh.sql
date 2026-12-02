-- December 2026 content refresh. NOT YET APPLIED to the live database.
-- Written against the live rows as of 2026-12-02 (ids and slugs checked via the public API).
-- Apply with:  cd backend && npx wrangler d1 execute nilesh-portfolio-db --remote --file=migrations/0007_dec_2026_content_refresh.sql
-- Lines marked TODO need a fact from Nilesh before they are uncommented.

-- 1. Allow a 'preprint' publication type (SQLite cannot alter a CHECK, so rebuild the table).
CREATE TABLE publications_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  authors TEXT NOT NULL,
  venue TEXT NOT NULL,
  year INTEGER NOT NULL,
  date TEXT NOT NULL,
  abstract TEXT,
  keywords TEXT,
  doi TEXT,
  paper_link TEXT,
  type TEXT NOT NULL CHECK (type IN ('conference','journal','preprint','book-chapter','patent','book')),
  slug TEXT UNIQUE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  sort_order INTEGER DEFAULT 0
);
INSERT INTO publications_new (id, title, authors, venue, year, date, abstract, keywords, doi, paper_link, type, slug, created_at, sort_order)
  SELECT id, title, authors, venue, year, date, abstract, keywords, doi, paper_link, type, slug, created_at, sort_order FROM publications;
DROP TABLE publications;
ALTER TABLE publications_new RENAME TO publications;
CREATE INDEX IF NOT EXISTS idx_publications_year ON publications(year DESC);

-- 2. Profile: new positioning, bio and about text.
UPDATE profile SET
  title = 'AI Research Scientist',
  bio = 'AI researcher and Research Fellow at the AI Institute, University of Waikato, working on adaptive intelligence across automated machine learning, continual learning, foundation models and agentic AI.',
  organization_name = 'AI Institute, University of Waikato',
  about_paragraphs = '["I am an AI researcher and Research Fellow at the AI Institute, **University of Waikato**, New Zealand. My research focuses on ==adaptive intelligence==, building machine learning systems that learn continuously, adapt autonomously and run efficiently in changing environments.","My work spans **automated machine learning**, online and continual learning, **tabular foundation models** and **agentic AI**. My doctoral research investigated how machine learning systems can configure and adapt themselves on evolving data streams under practical compute limits.","This work has appeared at **ACM SIGKDD**, **IEEE ICDM**, PAKDD, ACM SAC, PRICAI and the AutoML Conference. Alongside research I build open-source AI software with **100K+ downloads** and lead [TuiML](https://tuiml.ai), a machine learning library built for AI agents."]',
  updated_at = CURRENT_TIMESTAMP
WHERE id = 1;
-- TODO resume: upload the new CV PDF in the admin Resume tab (it sets profile.resume_url).

-- 3. Experience: Research Fellow is the current role; the TAIAO role ended Apr 2026.
UPDATE experiences SET
  role = 'Research Assistant',
  company = 'TAIAO / AI Institute, University of Waikato',
  period = 'Jan 2025 – Apr 2026',
  description = 'Built the ML pipelines behind Weka.ai for automated training and deployment for computer vision, NLP and streaming models. Worked with industry partners to integrate LLM agents and streaming ML into their products.'
WHERE id = 1;
INSERT INTO experiences (role, company, period, location, description, sort_order) VALUES
  ('Research Fellow', 'AI Institute, University of Waikato', 'Apr 2026 – Present', 'Hamilton, New Zealand',
   'Lead the design and development of TuiML, an open-source agentic machine learning library for building, training and deploying ML agents. Research tabular and time-series foundation models for evolving data streams and finance. Develop tutorials and teaching material on machine learning and data streams. Research consultant to Farmmedix Lab (agri-tech), architecting an LLM-driven analytics platform.', 0);
UPDATE experiences SET company = 'Gnani.ai' WHERE id = 6;

-- 4. Education: updated in section 17.

-- 5. Academic service: add KDD 2027, AAAI 2027, ICLR 2027, the NeurIPS 2026 AutoMLR workshop, and the PAKDD 2027 Web Chair role.
INSERT INTO academic_service (name, category, years, sort_order) VALUES
  ('KDD', 'conference', '2027', 0),
  ('ICLR', 'conference', '2027', 2),
  ('NeurIPS AutoMLR Workshop', 'conference', '2026', 5),
  ('Web Chair, PAKDD', 'other', '2027', 0);
UPDATE academic_service SET years = '2027, 2025', sort_order = 1 WHERE id = 1;  -- AAAI
UPDATE academic_service SET sort_order = 3 WHERE id = 15;                        -- ICDM
UPDATE academic_service SET sort_order = 4 WHERE id = 14;                        -- CIKM
UPDATE academic_service SET sort_order = 6 WHERE id = 4;                         -- PRICAI

-- 6. Publications: fix AutoSAD year, add the 2026 papers and preprints at the top.
UPDATE publications SET year = 2025, date = 'November 2025' WHERE id = 15;
UPDATE publications SET sort_order = sort_order + 6;
INSERT INTO publications (title, authors, venue, year, date, abstract, keywords, doi, paper_link, type, slug, sort_order) VALUES
  ('A Comparative Benchmark for Financial Asset Recommendation',
   '["Nilesh Verma","Mariam Barry","Louay Nagati","Albert Bifet"]',
   'FMLTS Workshop @ ACML 2026 — Future of Machine Learning for Time Series (non-archival workshop paper), Melbourne, Australia', 2026, 'December 2026',
   'Financial asset recommendation is a challenging task that requires modelling heterogeneous information, including asset price time series, customer transactions and investor risk profiles, while addressing both client preferences and investment performance under evolving market conditions. Using the TuiML framework, we extend the FAR-Trans benchmark on real-world banking data, comparing collaborative filtering, price-based regression, statistical and deep forecasting, time-series foundation models and hybrids that combine collaborative-filtering preferences with forecast-based scores through score blending and preference-prioritised ranking. A common walk-forward protocol evaluates purchase prediction, hypothetical investment returns and predictive skill while accounting for overlapping test windows and multiple comparisons. Our extensive benchmark reveals that collaborative filtering better predicts customer purchases, whereas forecasting-based approaches generally achieve higher returns under the benchmark''s six-month, equal-weight investment strategy. Much of the observed profitability reflects volatility exposure rather than predictive skill. Only selected zero-shot time-series foundation models retain statistically significant predictive skill after controlling for volatility, although no method significantly outperforms the volatility baseline in returns. Combining time-series foundation-model forecasts with preference signals raises returns over naive-forecast hybrids at matched purchase-prediction accuracy, although not significantly.',
   '["Financial AI","Asset Recommendation","Time-Series Foundation Models","Benchmark","Recommender Systems"]', '', 'https://fmlts.github.io/papers/13_A_Comparative_Benchmark_for.pdf', 'conference', '2026-far-trans-benchmark', 0),
  ('AutoDSC: Automated Algorithm Selection and Tuning for Non-Stationary Data Stream Clustering',
   '["Nilesh Verma","Albert Bifet","Bernhard Pfahringer","Maroua Bahri"]',
   'ICDM 2026 — IEEE International Conference on Data Mining, Shenyang, China', 2026, 'November 2026', '',
   '["AutoML","Data Streams","Clustering","Algorithm Selection"]', '', '', 'conference', '2026-autodsc', 1),
  ('AutoDD: Learning to Select Drift Detectors for Evolving Data Streams',
   '["Nilesh Verma","Albert Bifet","Bernhard Pfahringer","Maroua Bahri"]',
   'ICDM 2026 — IEEE International Conference on Data Mining, Shenyang, China', 2026, 'November 2026', '',
   '["AutoML","Data Streams","Concept Drift","Drift Detection"]', '', '', 'conference', '2026-autodd', 2),
  ('Rethinking Tabular Foundation Models On Data Streams',
   '["Nilesh Verma","Daniel Nowak-Assis","Afonso Lourenço","Albert Bifet","Bernhard Pfahringer","Maroua Bahri","Nick Jin Sean Lim"]',
   'arXiv preprint arXiv:2610.05352', 2026, 'October 2026', '',
   '["Tabular Foundation Models","Data Streams","Concept Drift","In-Context Learning"]', '', 'https://arxiv.org/abs/2610.05352', 'preprint', '2026-tabular-foundation-models-streams', 3),
  ('SAMLB: A Streaming AutoML Benchmark',
   '["Nilesh Verma","Albert Bifet","Bernhard Pfahringer","Maroua Bahri"]',
   'AutoML 2026 — International Conference on Automated Machine Learning (ABCD Track), Ljubljana, Slovenia', 2026, 'September 2026', '',
   '["AutoML","Data Streams","Benchmark"]', '', 'https://openreview.net/forum?id=ILnKqGdSe7', 'conference', '2026-samlb', 4),
  ('TuiML: Machine Learning for AI Agents',
   '["Nilesh Verma","Nick Lim","Albert Bifet","Bernhard Pfahringer"]',
   'arXiv preprint arXiv:2609.17984', 2026, 'September 2026', '',
   '["Agentic AI","Machine Learning Library","Model Context Protocol","Open Source"]', '', 'https://arxiv.org/abs/2609.17984', 'preprint', '2026-tuiml', 5);
-- TODO optional: DeepImageSearch is software, not a journal paper. To drop it from Publications:
-- DELETE FROM publications WHERE id = 13;

-- 7. Projects: add the newer open-source libraries first, refresh older descriptions.
UPDATE projects SET sort_order = sort_order + 5 WHERE type = 'opensource';
INSERT INTO projects (title, type, subtitle, description, tags, link, github_url, slug, sort_order) VALUES
  ('TuiML', 'opensource', 'Machine learning for humans and agents',
   'Train models with a clean Python API, publish reusable algorithms and datasets, and expose workflows to AI agents through MCP.',
   '["Agentic AI","Machine Learning","MCP"]', 'https://tuiml.ai', 'https://github.com/tuiml/tuiml', 'tuiml', 5),
  ('EngramX', 'opensource', NULL,
   'Open-source agent memory framework with pluggable storage, policies and observability.',
   '["AI Agents","Memory","LLM"]', 'https://github.com/TechyNilesh/EngramX', 'https://github.com/TechyNilesh/EngramX', 'engramx', 6),
  ('LLMPrice', 'opensource', NULL,
   'Fast, offline-first LLM pricing lookup for 2500+ models in Python and TypeScript, synced daily from LiteLLM.',
   '["LLM","Pricing","Python","TypeScript"]', 'https://github.com/TechyNilesh/LLMPrice', 'https://github.com/TechyNilesh/LLMPrice', 'llmprice', 7),
  ('ZeroLLM', 'opensource', NULL,
   'One pip install that detects your hardware, downloads the right model and runs any LLM in three lines of Python.',
   '["LLM","Local Inference","Python"]', 'https://github.com/TechyNilesh/ZeroLLM', 'https://github.com/TechyNilesh/ZeroLLM', 'zerollm', 8),
  ('FAR-Trans Benchmark', 'opensource', 'Financial asset recommendation benchmark',
   'Walk-forward benchmark of financial asset recommendation on the FAR-Trans banking dataset, comparing collaborative filtering, price-based regression, statistical and deep forecasters, zero-shot time-series foundation models and hybrids under one protocol. Built on TuiML, with BNP Paribas and Télécom Paris.',
   '["Financial AI","Recommender Systems","Time-Series Foundation Models","Benchmark"]', 'https://github.com/TechyNilesh/far-trans-benchmark', 'https://github.com/TechyNilesh/far-trans-benchmark', 'far-trans-benchmark', 9);
UPDATE projects SET description = 'AI-powered image search with text-to-image, image-to-image, hybrid search and LLM-powered captioning.' WHERE slug = 'deep-image-search';
UPDATE projects SET description = 'Embed, search and rerank with a complete text search engine in a single library.' WHERE slug = 'deep-text-search';
UPDATE projects SET description = 'Lightweight evaluation metrics for LLMs and AI agents. No platform, no API keys, just scores.' WHERE slug = 'ssem';

-- 8. Media & Talks: add the Télécom Paris invited seminar (verified on the DIG seminar page).
UPDATE media SET sort_order = sort_order + 2;
INSERT INTO media (title, type, date, description, source, tags, links, slug, sort_order) VALUES
  ('Toward Adaptive Intelligence — Invited Seminar, Télécom Paris', 'presentation', '13 October 2026',
   'Invited seminar for the DIG team at Télécom Paris, Institut Polytechnique de Paris, given during a research visit to the Télécom Paris / BNP Paribas FinAI joint lab. The talk covered AutoML for non-stationary data streams (online pipeline search, drift and outlier handling, meta-learning), tabular foundation models under concept drift, and TuiML, an MCP-native machine learning runtime for AI agents.',
   'DIG Seminar, Télécom Paris',
   '["Invited Talk","Adaptive Intelligence","AutoML","Data Streams","Tabular Foundation Models","TuiML"]',
   '[{"label":"Seminar page","url":"https://dig.r2.enst.fr/seminars.html"}]',
   'telecom-paris-seminar-2026', 1),
  ('A Comparative Benchmark for Financial Asset Recommendation — FMLTS Workshop, ACML 2026', 'presentation', '1 December 2026',
   'Presented (remotely) at the Future of Machine Learning for Time Series workshop at ACML 2026 in Melbourne. Joint work with BNP Paribas and Télécom Paris on a walk-forward benchmark of the FAR-Trans banking dataset that compares collaborative filtering, price-based regression, statistical and deep forecasters, zero-shot time-series foundation models and hybrids. Collaborative filtering predicts customer purchases best, forecasting methods earn higher returns, and much of that return reflects volatility exposure rather than predictive skill.',
   'FMLTS Workshop @ ACML 2026',
   '["Financial AI","Asset Recommendation","Time-Series Foundation Models","Benchmark","ACML 2026"]',
   '[{"label":"Paper","url":"https://fmlts.github.io/papers/13_A_Comparative_Benchmark_for.pdf"},{"label":"Code","url":"https://github.com/TechyNilesh/far-trans-benchmark"},{"label":"Workshop","url":"https://fmlts.github.io/"}]',
   'acml-fmlts-2026', 0);
-- 9. Research visits: 2026 visit to the Télécom Paris / BNP Paribas FinAI joint lab (late Sep to end Oct 2026).
UPDATE research_visits SET sort_order = sort_order + 1;
INSERT INTO research_visits (institution, location, period, supervisor, supervisor_url, sort_order) VALUES
  ('FinAI Lab (Télécom Paris & BNP Paribas joint lab)', 'Paris, France', 'Sep 2026 – Oct 2026', '[Dr. Mariam Barry](https://www.linkedin.com/in/mariam-barry-phd-00208695/) (BNP Paribas) and [Prof. Albert Bifet](https://albertbifet.com/) (Télécom Paris)', NULL, 0);
-- Two supervisors, each linked inline with [Name](url); supervisor_url stays empty.


-- 10. Skills become "Expertise": four research-led groups replace the six tool lists.
DELETE FROM skills;
INSERT INTO skills (category, items, sort_order) VALUES
  ('Research Areas', '["Automated Machine Learning","Data Stream Learning","Online and Continual Learning","Tabular Foundation Models","Time-Series Foundation Models","Agentic AI"]', 1),
  ('Machine Learning', '["PyTorch","scikit-learn","River","MOA","Weka","TuiML","Hugging Face Transformers","TensorFlow"]', 2),
  ('LLMs & Agents', '["Claude","GPT","Gemini","Model Context Protocol (MCP)","RAG","Fine-Tuning","Multi-Agent Orchestration","LangChain"]', 3),
  ('Systems & Software', '["Python","C++","TypeScript","SQL","FastAPI","Docker","Kubernetes","AWS","Azure","GCP","PostgreSQL","Vector Databases"]', 4);

-- 11. Projects: FAR-Trans is a paper, not a project. TuiML goes first. Logos for the open-source libraries.
DELETE FROM projects WHERE slug = 'far-trans-benchmark';
UPDATE projects SET sort_order = 0 WHERE slug = 'tuiml';
INSERT INTO images (entity_type, entity_slug, r2_key, alt_text, sort_order) VALUES
  ('project', 'tuiml', 'portfolio/images/projects/tuiml/1.png', 'TuiML website', 1),
  ('project', 'engramx', 'portfolio/images/projects/engramx/1.png', 'EngramX logo', 1),
  ('project', 'llmprice', 'portfolio/images/projects/llmprice/1.png', 'LLMPrice banner', 1),
  ('project', 'zerollm', 'portfolio/images/projects/zerollm/1.png', 'ZeroLLM logo', 1),
  ('project', 'deep-text-search', 'portfolio/images/projects/deep-text-search/1.png', 'DeepTextSearch logo', 1),
  ('project', 'ssem', 'portfolio/images/projects/ssem/1.png', 'SSEM logo', 1),
  ('project', 'autowave', 'portfolio/images/projects/autowave/1.png', 'AutoWave logo', 1);
-- The image files are in backend/migrations/assets-0007/ and must be uploaded to the R2 bucket before going live:
--   for s in tuiml engramx llmprice zerollm deep-text-search ssem autowave; do
--     npx wrangler r2 object put "nilesh-vault/portfolio/images/projects/$s/1.png" --file="migrations/assets-0007/$s.png" --remote; done

-- 12. Abstracts for the new papers (from the papers' own sources).
UPDATE publications SET abstract = 'Data stream clustering is a fundamental challenge across domains such as IoT sensor networks, network intrusion detection, social media analysis, and financial monitoring, where distributions shift continuously and no single algorithm or configuration remains effective throughout. The problem is compounded by the absence of ground-truth labels in most streaming environments, leaving practitioners with no principled way to select or tune a clustering algorithm as the stream evolves. Despite the success of AutoML in supervised settings, automated algorithm selection for unsupervised data streams remains largely unexplored. We introduce AutoDSC (Automated Data Stream Clustering), a novel AutoML framework that addresses this gap by continuously searching the joint algorithm-and-hyperparameter space using Population-Guided Stochastic Search Optimisation (PGSSO) with recency-weighted elite guidance and adaptive exploration, selecting the best configuration at each stage through a multi-objective, label-free quality measure. Experiments on real-world and synthetic streams show that AutoDSC achieves the highest clustering quality among state-of-the-art stream clustering and AutoML baselines while remaining computationally competitive.' WHERE slug = '2026-autodsc';
UPDATE publications SET abstract = 'Concept drift, the change in the distribution of streaming data over time, significantly impacts the performance of machine learning models. While numerous drift detection methods have been proposed, selecting and configuring the most suitable detector for a specific data stream remains a challenging task. Existing AutoML frameworks for streaming data that automate model selection rely on fixed drift detection strategies, leaving a critical gap in automation. This paper introduces AutoDD (Automated Drift Detector), a novel framework that jointly automates detector selection and hyperparameter configuration using a hierarchical learning approach. AutoDD extracts comprehensive online meta-features and employs a two-level hierarchical selection algorithm to adaptively choose both the detector and its configuration. Experiments on ten synthetic and real-world datasets show that AutoDD outperforms state-of-the-art detectors while maintaining computational efficiency.' WHERE slug = '2026-autodd';
UPDATE publications SET abstract = 'Tabular foundation models (TFMs) outperform established machine learning models on tabular benchmarks through in-context learning. Building on this success, interest is growing in applying them to data streams, where data arrive continuously and evolve over time. On a stream, a TFM adapts by updating its context rather than its parameters, so its accuracy and cost depend on which examples it keeps and how often it rebuilds its context. We therefore present a systematic study of TFMs on data streams, covering memory management, computational cost, and stream-specific challenges such as concept drift and delayed labels. We find that TFMs achieve the highest predictive performance, and that simply retaining the most recent examples is as effective as existing memory management techniques. They also recover faster than streaming learners after drift and keep the highest accuracy under label delay. This accuracy, however, comes at a high serving cost, since a nearly unchanged context is re-encoded at every prediction. These results point to architectural efficiency as the way forward for in-context stream learning.' WHERE slug = '2026-tabular-foundation-models-streams';
UPDATE publications SET abstract = 'In recent years, streaming automated machine learning (AutoML) has become an active research field. Unfortunately, comparing streaming AutoML frameworks is challenging because they live in different software ecosystems, draw on different learner pools, and are evaluated under incompatible protocols. We introduce SAMLB (Streaming Automated Machine Learning Benchmark), an open-source and extensible benchmarking framework that follows best practices and removes the most common pitfalls when comparing streaming AutoML systems. SAMLB places streaming AutoML frameworks behind a single interface, uses a shared learner pool where framework designs allow it, and evaluates them under a common protocol on a curated suite of classification and regression streams. The benchmark uses public datasets and can be easily extended with other streaming AutoML frameworks. We use SAMLB to conduct a controlled comparison of current state-of-the-art streaming AutoML frameworks and analyse their performance across various tasks.' WHERE slug = '2026-samlb';
UPDATE publications SET abstract = 'Machine-learning libraries such as Weka and scikit-learn were designed for human programmers. Language-model agents now use these same libraries by recalling APIs from memory and writing code, an approach that hides what a library offers, delays errors until runtime, and loses experimental state between turns. We present TuiML, a self-contained machine-learning library built for AI agents, with native algorithms across supervised, unsupervised, time-series, data handling, tuning, and evaluation tasks. Every component describes itself through machine-readable metadata and parameter schemas, so an agent can search the library, inspect components, compose validated workflows, and register new ones that become discoverable in turn. Every call is validated, seeded, and traced, and sessions export as runnable notebooks, making experiments reproducible by construction. One specification layer drives the Model Context Protocol (MCP), agent-framework adapters, a Python API, a CLI, and local model serving, while data and models never leave the machine. Benchmarks show TuiML remains predictively competitive with scikit-learn and Weka. While looking like a conventional library to a human user, TuiML is designed for agents first, allowing them to read, extend, and operate machine learning autonomously. TuiML is open source, with documentation at https://tuiml.ai.' WHERE slug = '2026-tuiml';

-- 13. Media & Talks: the ICDM 2026 talks (both papers in one entry) and the AutoML 2026 talk (details from Nilesh's own LinkedIn posts).
UPDATE media SET sort_order = sort_order + 2 WHERE sort_order >= 2;
UPDATE media SET sort_order = 2 WHERE slug = 'telecom-paris-seminar-2026';
INSERT INTO media (title, type, date, description, source, tags, links, slug, sort_order) VALUES
  ('AutoDD and AutoDSC — IEEE ICDM 2026 Oral Presentations & Posters', 'presentation', 'November 2026',
   'Presented two papers on automated machine learning for evolving data streams at IEEE ICDM 2026 in Shenyang, China, hosted by Northeastern University, each as an oral presentation and a poster. AutoDD automatically picks the right drift detector for a stream using contextual bandits, so it does not have to be chosen and tuned by hand. AutoDSC performs algorithm selection and hyperparameter tuning for data stream clustering and keeps adapting as the stream changes. Co-authored with Albert Bifet, Bernhard Pfahringer and Maroua Bahri.',
   'IEEE ICDM 2026',
   '["AutoML","Data Streams","Concept Drift","Clustering","ICDM 2026"]',
   '[{"label":"Conference","url":"https://icdm2026.neu.edu.cn/"}]',
   'icdm-2026', 1),
  ('SAMLB — AutoML 2026 Oral Talk', 'presentation', 'September 2026',
   'Oral talk at the AutoML Conference 2026 in Ljubljana, Slovenia, on "SAMLB: A Streaming AutoML Benchmark". Most AutoML benchmarks assume the data stays the same, while in real systems it keeps changing. SAMLB gives a fair and reproducible way to compare streaming AutoML frameworks on datasets with real and synthetic concept drift, covering both classification and regression. The framework is open source and installs with pip install samlb. Co-authored with Albert Bifet, Bernhard Pfahringer and Maroua Bahri.',
   'AutoML Conference 2026',
   '["AutoML","Data Streams","Benchmark","Concept Drift","AutoML 2026"]',
   '[{"label":"Paper","url":"https://openreview.net/forum?id=ILnKqGdSe7"}]',
   'automl-2026', 3);

-- 14. chatui project, and photos for the new talks.
INSERT INTO projects (title, type, subtitle, description, tags, link, github_url, slug, sort_order) VALUES
  ('chatui', 'opensource', 'AI chat transcripts, typeset in LaTeX',
   'A LaTeX package for rendering AI conversations, reasoning traces and tool-call traces in papers, reports and docs, with web, desktop and terminal themes. Available on CTAN.',
   '["LaTeX","AI Agents","Research Tools","Open Source"]', 'https://ctan.org/pkg/chatui', 'https://github.com/TechyNilesh/chatui', 'chatui', 5);
INSERT INTO images (entity_type, entity_slug, r2_key, alt_text, sort_order) VALUES
  ('media', 'icdm-2026', 'portfolio/images/media/icdm-2026/1.jpg', 'ICDM 2026 photo 1', 1),
  ('media', 'icdm-2026', 'portfolio/images/media/icdm-2026/2.jpg', 'ICDM 2026 photo 2', 2),
  ('media', 'icdm-2026', 'portfolio/images/media/icdm-2026/3.jpg', 'ICDM 2026 photo 3', 3),
  ('media', 'icdm-2026', 'portfolio/images/media/icdm-2026/4.jpg', 'ICDM 2026 photo 4', 4),
  ('media', 'icdm-2026', 'portfolio/images/media/icdm-2026/5.jpg', 'ICDM 2026 photo 5', 5),
  ('media', 'icdm-2026', 'portfolio/images/media/icdm-2026/6.jpg', 'ICDM 2026 photo 6', 6),
  ('media', 'automl-2026', 'portfolio/images/media/automl-2026/1.jpg', 'SAMLB at AutoML 2026 photo 1', 1),
  ('media', 'automl-2026', 'portfolio/images/media/automl-2026/2.jpg', 'SAMLB at AutoML 2026 photo 2', 2),
  ('media', 'automl-2026', 'portfolio/images/media/automl-2026/3.jpg', 'SAMLB at AutoML 2026 photo 3', 3),
  ('media', 'automl-2026', 'portfolio/images/media/automl-2026/4.jpg', 'SAMLB at AutoML 2026 photo 4', 4),
  ('media', 'automl-2026', 'portfolio/images/media/automl-2026/5.jpg', 'SAMLB at AutoML 2026 photo 5', 5),
  ('media', 'automl-2026', 'portfolio/images/media/automl-2026/6.jpg', 'SAMLB at AutoML 2026 photo 6', 6),
  ('media', 'acml-fmlts-2026', 'portfolio/images/media/acml-fmlts-2026/1.jpg', 'FMLTS workshop at ACML 2026 photo 1', 1),
  ('project', 'chatui', 'portfolio/images/projects/chatui/1.png', 'chatui banner', 1);
-- Photo files are in backend/migrations/assets-0007/ (media/<slug>/N.jpg and chatui.png) and must be uploaded to the R2 bucket before going live:
--   (cd migrations/assets-0007/media && for f in */*.jpg; do npx wrangler r2 object put "nilesh-vault/portfolio/images/media/$f" --file="$f" --remote; done)
--   npx wrangler r2 object put "nilesh-vault/portfolio/images/projects/chatui/1.png" --file="migrations/assets-0007/chatui.png" --remote

-- 15. Research visits: one-week visit to Prof. Myra Spiliopoulou, University of Magdeburg.
UPDATE research_visits SET sort_order = sort_order + 1 WHERE sort_order >= 1;
INSERT INTO research_visits (institution, location, period, supervisor, supervisor_url, sort_order) VALUES
  ('Otto von Guericke University Magdeburg', 'Magdeburg, Germany', 'Oct 2026', 'Prof. Myra Spiliopoulou', 'https://www.kmd.ovgu.de/myra.html', 1);

-- 16. NOMAD, accepted at KDD 2027 (to appear). The DOI 10.1145/3862868.3871215 is assigned but not live yet, so it is left empty; add it in the admin panel once the proceedings are out.
UPDATE publications SET sort_order = sort_order + 1;
INSERT INTO publications (title, authors, venue, year, date, abstract, keywords, doi, paper_link, type, slug, sort_order) VALUES
  ('Neural Online Meta-learning for Automated Anomaly Detection',
   '["Nilesh Verma","Albert Bifet","Bernhard Pfahringer","Maroua Bahri"]',
   'KDD 2027 — Proceedings of the 33rd ACM SIGKDD Conference on Knowledge Discovery and Data Mining, San Jose, USA (to appear)', 2027, 'August 2027',
   'Automated anomaly detection on data streams requires selecting a detector and its hyperparameters on the fly because evolving data quickly makes any fixed configuration suboptimal. Automating this selection is hard because labels are unavailable, evaluating every candidate configuration is costly, and each decision must respect bounded memory and latency constraints. To address these challenges, we propose NOMAD (Neural Online Meta-learning for Automated Anomaly Detection), a framework that recommends effective detectors and their hyperparameter configurations from stream characteristics and updates these recommendations as the stream evolves. It maintains a pool of diverse detectors and evaluates them in a fully unsupervised manner through a consensus-based reward. This reward provides the training signal for an Algorithm-Aware Meta-Network (AAMN), whose shared encoder summarises the current stream state while algorithm-specific heads map hyperparameters to expected rewards, allowing NOMAD to rank unseen configurations without running them. To remain effective over long streams, it further combines diversity-aware selection, which preserves a robust detector pool, with drift detection, which resets the meta-learner when the distribution changes substantially. Experiments on diverse tabular datasets replayed as streams, and on streams with known drift, show that NOMAD achieves the best average rank among state-of-the-art anomaly detectors.',
   '["Meta-Learning","Streaming Anomaly Detection","AutoML"]', '', '', 'conference', '2027-nomad', 0);

-- 17. PhD oral examination (2 Nov 2026, online) as a Media entry, photos for it and the Télécom Paris seminar, and the Education line.
UPDATE media SET sort_order = sort_order + 1 WHERE sort_order >= 2;
INSERT INTO media (title, type, date, description, source, tags, links, slug, sort_order) VALUES
  ('Passed PhD Oral Examination — University of Waikato', 'news', '2 November 2026',
   'Passed the oral examination of my PhD thesis, "Automated Machine Learning for Evolving Data Streams", at the University of Waikato, held online. The thesis was examined by Prof. Mengjie Zhang (Victoria University of Wellington) and Dr. Jan N. van Rijn (Leiden University). The examination was convened by Alison Campbell of the School of Graduate Research, with my supervisors Prof. Albert Bifet and Prof. Bernhard Pfahringer attending.',
   'University of Waikato',
   '["PhD","Oral Examination","AutoML","Data Streams","University of Waikato"]',
   '[{"label":"Prof. Mengjie Zhang","url":"https://people.wgtn.ac.nz/mengjie.zhang"},{"label":"Dr. Jan N. van Rijn","url":"https://www.universiteitleiden.nl/en/staffmembers/jan-van-rijn"}]',
   'phd-oral-2026', 2);
INSERT INTO images (entity_type, entity_slug, r2_key, alt_text, sort_order) VALUES
  ('media', 'phd-oral-2026', 'portfolio/images/media/phd-oral-2026/1.jpg', 'PhD oral examination, online', 1),
  ('media', 'telecom-paris-seminar-2026', 'portfolio/images/media/telecom-paris-seminar-2026/1.jpg', 'DIG seminar at Télécom Paris, online', 1),
  -- Title slides of the two decks, shown first.
  ('media', 'phd-oral-2026', 'portfolio/images/media/phd-oral-2026/2.jpg', 'Title slide of the PhD oral examination presentation', 0),
  ('media', 'telecom-paris-seminar-2026', 'portfolio/images/media/telecom-paris-seminar-2026/2.jpg', 'Title slide of the Toward Adaptive Intelligence seminar', 0);
UPDATE education SET
  period = '2023 – 2026',
  detail = 'Thesis: Automated Machine Learning for Evolving Data Streams · Supervisors Prof. Albert Bifet and Prof. Bernhard Pfahringer · Oral examination passed November 2026 · Research & Enterprise Scholarship'
WHERE id = 1;
