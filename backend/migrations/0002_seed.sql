-- Profile
INSERT INTO profile (id, name, title, bio, location, email, profile_image_url, resume_url)
VALUES (1, 'Nilesh Verma', 'Research Scholar & AI Engineer',
  'Research Scholar at University of Waikato specializing in AutoML for Data Streams. Expertise in AI, deep learning, and open-source contributions.',
  'Auckland, New Zealand', NULL, 'portfolio/images/profile.webp', 'portfolio/documents/Nilesh-Verma-CV-Latest.pdf');

-- Experiences
INSERT INTO experiences (role, company, period, location, description, sort_order) VALUES
  ('Project Assistant', 'TAIAO, AI Institute, University of Waikato', 'Jan 2025 – Present', 'Hamilton, New Zealand', 'Contributing to Weka Web and Weka Copilot to make machine learning accessible to millions. Building end-to-end ML pipelines and helping companies integrate AI solutions.', 1),
  ('Research Visitor', 'CNRS Labs, Sorbonne Université', 'Sep 2025 – Oct 2025', 'Paris, France', 'Conducted research on AutoML and model selection for streaming ML workloads. Worked on Bayesian optimization methods for hyperparameter tuning under resource constraints.', 2),
  ('AI Consultant', 'Moana Digital Solutions', 'Nov 2023 – Aug 2024', 'Auckland, New Zealand', 'Developed AI micro SaaS products including APIs for grammar checking, text completion, and web search bots. Built comprehensive law AI Solution and AI Coach audio bot.', 3),
  ('Data Scientist', 'Amlgo Labs', 'May 2022 – Jun 2023', 'Gurugram, India', 'Created end-to-end AI analytical applications on AWS Cloud for automotive industry. Extracted information from unstructured text using NLP predictive modeling.', 4),
  ('Data Scientist', 'Xceedance Inc', 'May 2021 – May 2022', 'Gurugram, India', 'Developed deep learning and ML models for NLP and computer vision tasks (BERT, YOLO). Worked on data extraction from unstructured raw data.', 5),
  ('ML Developer', 'Ganani.ai', 'May 2020 – May 2021', 'Bangalore, India', 'Worked on speech/text analytics and created NLP models for regional languages (Hindi, Tamil, Marathi). Built Conversation AI solution for multiple languages.', 6);

-- Education
INSERT INTO education (degree, institution, period, detail, sort_order) VALUES
  ('PhD in Computer Science', 'University of Waikato, New Zealand', '2023 – Present', 'Research & Enterprise Scholarship · AutoML for Data Streams', 1),
  ('M.Sc. Computer Science', 'Atal Bihari Vajpayee Vishwavidyalaya, India', '2020', 'Gold Medalist · 88.95% Aggregate Score', 2),
  ('B.Sc. Computer Science', 'Bilaspur University, India', '2017', 'Gold Medalist · 82.54% Aggregate Score', 3);

-- Skills
INSERT INTO skills (category, items, sort_order) VALUES
  ('Generative AI & LLMs', '["OpenAI GPT","Claude","Gemini","LangChain","CrewAI","RAG Systems","Prompt Engineering","Fine-Tuning","Agentic Workflows","Multimodal AI","Hugging Face","Multi-Agent Orchestration"]', 1),
  ('ML Frameworks', '["TensorFlow","PyTorch","Scikit-learn","Keras","FastAI","River","Weka","AutoML","Computer Vision","NLP","BERT","YOLO"]', 2),
  ('Cloud & DevOps', '["AWS","Azure","GCP","Docker","Kubernetes","Nginx","Git","MLOps","MLFlow"]', 3),
  ('Web & APIs', '["React","FastAPI","Flask","Node.js","Tailwind CSS","RESTful APIs","WebSockets","WebRTC","HTML5","CSS3","Twilio"]', 4),
  ('Databases', '["PostgreSQL","MongoDB","Redis","SQL","Vector DB","Chroma","FAISS"]', 5),
  ('Languages & Tools', '["Python","JavaScript","C++","LaTeX","VS Code","Anaconda","Google Colab","GitHub Copilot","n8n"]', 6);

-- Publications
INSERT INTO publications (title, authors, venue, year, date, abstract, keywords, doi, paper_link, type, slug) VALUES
  ('Bayesian Stream Tuner: Dynamic Hyperparameter Optimization for Real-Time Data Streams',
   '["Nilesh Verma","Albert Bifet","Bernhard Pfahringer","Maroua Bahri"]',
   'KDD 2025 — Proceedings of the 31st ACM SIGKDD Conference on Knowledge Discovery and Data Mining',
   2025, 'January 2025',
   'This paper presents Bayesian Stream Tuner, a novel framework for dynamic hyperparameter optimization in real-time data stream environments. Traditional hyperparameter optimization methods are inadequate for streaming scenarios due to concept drift and the need for continuous adaptation. Our approach leverages Bayesian optimization techniques to dynamically adjust hyperparameters as data characteristics evolve, ensuring optimal model performance throughout the stream lifecycle. The framework incorporates uncertainty quantification and adaptive exploration strategies specifically designed for non-stationary environments.',
   '["Hyperparameter Optimization","Data Streams","Concept Drift","Bayesian Optimization","Real-Time ML"]',
   NULL, 'https://nileshverma.com/publication/bayesian-stream-tuner/', 'conference', '2025-bayesian-stream-tuner'),

  ('Auto-Reg: A Dynamic AutoML Framework for Streaming Regression',
   '["Nilesh Verma","Albert Bifet","Bernhard Pfahringer","Maroua Bahri"]',
   'PAKDD 2025 — Pacific-Asia Conference on Knowledge Discovery and Data Mining',
   2025, 'April 2025',
   'Auto-Reg introduces a comprehensive AutoML framework tailored for streaming regression scenarios with capabilities for dynamic adaptation to changing data patterns. The framework features intelligent model selection, automated feature engineering, and real-time hyperparameter tuning. Key innovations include a concept drift detection mechanism designed specifically for regression tasks and an adaptive ensemble method that sustains prediction performance as data distributions evolve. The research demonstrates measurable gains in both predictive accuracy and computational performance across various streaming regression applications.',
   '["AutoML","Streaming Regression","Concept Drift Detection","Adaptive Ensemble","Feature Engineering"]',
   NULL, 'https://nileshverma.com/publication/auto-reg/', 'conference', '2025-auto-reg'),

  ('ASML-REG: Automated Machine Learning for Data Stream Regression',
   '["Nilesh Verma","Albert Bifet","Bernhard Pfahringer","Maroua Bahri"]',
   'ACM SAC 2025 — Proceedings of the 40th ACM/SIGAPP Symposium on Applied Computing',
   2025, 'March 2025',
   'ASML-REG extends automated machine learning capabilities to data stream regression tasks. This work addresses the unique challenges of regression in streaming environments, including concept drift detection, adaptive model selection, and real-time performance optimization. The system automatically selects and configures regression algorithms, handles feature engineering, and maintains prediction accuracy as data distributions evolve over time. Experimental evaluation demonstrates superior performance compared to static AutoML approaches on various streaming regression benchmarks.',
   '["AutoML","Data Streams","Regression","Concept Drift","Model Selection"]',
   NULL, 'https://nileshverma.com/publication/asml-reg/', 'conference', '2025-asml-reg'),

  ('COVIS-Health: A Deep Learning and Explainable AI-Based Decision Support System for Identification of COVID-19',
   '["RK Sharma","Nilesh Verma","RK Hota"]',
   'ICAIHC 2025 — International Conference on Ambient Intelligence in Health Care',
   2025, 'February 2025',
   'COVIS-Health presents an advanced decision support system for COVID-19 identification using deep learning and explainable AI techniques. The system analyzes chest CT-scan images to classify positive and negative cases with high accuracy while providing transparent explanations for medical professionals. Key features include a robust deep learning architecture achieving 99% accuracy, integration of explainable AI techniques to highlight infection areas, and a user-friendly web-based interface. The system demonstrates significant potential for clinical deployment and aids healthcare professionals in rapid COVID-19 diagnosis.',
   '["Deep Learning","Explainable AI","COVID-19","CT-Scan","Decision Support System"]',
   NULL, 'https://nileshverma.com/publication/covis-health/', 'conference', '2025-covis-health'),

  ('ASML: A Scalable and Efficient AutoML Solution for Data Streams',
   '["Nilesh Verma","Albert Bifet","Bernhard Pfahringer","Maroua Bahri"]',
   'AutoML 2024 — International Conference on Automated Machine Learning',
   2024, 'September 2024',
   'ASML introduces a scalable automated machine learning system designed for streaming data environments. It addresses key challenges including concept drift, limited computational resources, and the need for real-time processing through adaptive learning algorithms and resource-aware optimization strategies. Comprehensive evaluation demonstrates that ASML achieves competitive performance on multiple streaming benchmarks while maintaining computational efficiency suitable for real-time deployment.',
   '["AutoML","Data Streams","Scalability","Concept Drift","Real-Time Processing"]',
   NULL, 'https://nileshverma.com/publication/asml-scalable-automl/', 'conference', '2024-asml'),

  ('Design and Development of Machine Learning-Based Depression Identification Decision Support System',
   '["Nilesh Verma","RK Hota"]',
   'Machine Learning for Real World Applications — Springer',
   2024, 'January 2024',
   'This work presents a comprehensive decision support system for depression identification using machine learning techniques. The framework integrates actigraphy data, social media text analysis, and behavioral patterns to provide multi-modal depression detection. It utilizes advanced NLP techniques for social media sentiment analysis and time-series analysis for activity data. The system achieves high accuracy in depression detection while providing interpretable outputs suitable for clinical use and early intervention programs.',
   '["Depression Detection","Machine Learning","NLP","Decision Support System","Mental Health"]',
   NULL, 'https://nileshverma.com/publication/depression-identification/', 'book-chapter', '2024-depression-identification'),

  ('Integration of Deep Learning Techniques for Sentiment and Emotion Analysis of Social Media Data',
   '["H.S. Hota","D.K. Sharma","Nilesh Verma"]',
   'International Journal of Intelligent Systems Technologies and Applications',
   2023, '2023',
   'This paper explores the integration of deep learning techniques for comprehensive sentiment and emotion analysis on social media data. The work examines various neural network architectures for text classification, comparing their effectiveness in detecting nuanced emotional states beyond simple positive/negative sentiment.',
   '["Deep Learning","Sentiment Analysis","Emotion Analysis","Social Media","NLP"]',
   NULL, NULL, 'journal', '2023-sentiment-emotion-analysis'),

  ('COVID-19: Machine Learning Methods Applied for Twitter Sentiment Analysis of Indians Before, During and After Lockdown',
   '["H.S. Hota","D.K. Sharma","Nilesh Verma"]',
   'International Journal of Computing Science and Mathematics 17 (1), 95-105',
   2023, '2023',
   'This study applies machine learning methods to analyze Twitter sentiment among Indian users across three distinct phases: before, during, and after the COVID-19 lockdown. The research tracks the evolution of public sentiment through these critical periods, providing insights into how lockdown policies impacted public opinion and emotional responses.',
   '["COVID-19","Sentiment Analysis","Twitter","Machine Learning","Lockdown"]',
   NULL, NULL, 'journal', '2023-covid-twitter-sentiment'),

  ('Python Adventures: A Beginner''s Guide for Young Coders',
   '["Nilesh Verma"]',
   'Google Books',
   2023, '2023',
   'A beginner-friendly book designed to introduce young learners to the world of programming through Python. The book covers fundamental programming concepts with engaging examples and hands-on exercises, making coding accessible and fun for young coders.',
   '["Python","Programming","Education","Beginner","Coding"]',
   NULL, 'https://books.google.co.in/books?id=VJCnEAAAQBAJ', 'book', '2023-python-adventures'),

  ('Analyzing the Sentiments by Classifying the Tweets Based on COVID-19 Using Machine Learning Classifiers',
   '["D. Dangi","D.K. Dixit","A. Bhagat","R. Nair","Nilesh Verma"]',
   '2021 IEEE International Conference on Technology, Research, and Innovation for Betterment of Society (TRIBES)',
   2022, '2022',
   'This paper analyzes public sentiments by classifying COVID-19 related tweets using various machine learning classifiers. The study compares the performance of multiple classification algorithms on tweet datasets, evaluating their effectiveness in capturing the diverse range of public opinions during the pandemic.',
   '["COVID-19","Tweet Classification","Machine Learning","Sentiment Analysis"]',
   NULL, NULL, 'conference', '2022-covid-tweet-classification'),

  ('A Device for the Production of Ethanol from Lignocellulosic Biomass',
   '["Latika Bhatia","Dipankar Ghosh","Dilip Kumar Sahu","Prakash Kumar Sarangi","Nilesh Verma"]',
   'DE Patent 202,022,102,746',
   2022, '2022',
   'A patented device designed for the efficient production of ethanol from lignocellulosic biomass. The invention addresses the conversion of plant-based cellulosic materials into bioethanol through an optimized production process.',
   '["Ethanol","Lignocellulosic Biomass","Biofuel","Patent","Renewable Energy"]',
   NULL, NULL, 'patent', '2022-ethanol-patent'),

  ('Lexicon-based Sentiment Analysis Using Twitter Data — A Case of COVID-19 Outbreak in India and Abroad',
   '["HS Hota","DK Sharma","Nilesh Verma"]',
   'Data Science for COVID-19 — Elsevier',
   2021, 'September 2021',
   'This research applies lexicon-based and VADER sentiment analysis methods to Twitter data collected from March 15 to April 15, 2020 across six countries. Results indicate varying levels of negativity across nations, with the UK showing the highest negativity at 23.03% using the simple lexicon approach while India showed the lowest at 18.39%. VADER-based analysis revealed higher negativity rates across all nations. Analysis of India-specific data demonstrated increasing negativity post-lockdown with slight decreases during lockdown 2.0.',
   '["Sentiment Analysis","Lexicon-based","VADER","COVID-19","Twitter"]',
   'https://doi.org/10.1016/B978-0-12-824536-1.00015-0', 'https://nileshverma.com/publication/lexicon-based-sentiment-analysis/', 'book-chapter', '2021-lexicon-sentiment-analysis'),

  ('Deep Image Search — AI-Based Image Search Engine',
   '["Nilesh Verma"]',
   'GitHub — Open Source Software',
   2021, '2021',
   'An AI-based image search engine leveraging deep transfer learning for visual similarity search. The library enables efficient reverse image search using pre-trained deep learning models to extract visual features and find similar images from large datasets.',
   '["Image Search","Deep Learning","Transfer Learning","Computer Vision","Open Source"]',
   NULL, 'https://github.com/TechyNilesh/DeepImageSearch', 'journal', '2021-deep-image-search'),

  ('Classification of Pima Indian Diabetes Dataset Using Decision Tree Techniques',
   '["Nilesh Verma"]',
   'IJSRD — International Journal for Scientific Research & Development',
   2020, '2020',
   'This paper applies decision tree classification techniques to the Pima Indian Diabetes dataset for predicting diabetes onset. The study evaluates various decision tree algorithms and their effectiveness in medical diagnosis, providing a comparative analysis of classification accuracy and interpretability.',
   '["Decision Tree","Diabetes Prediction","Classification","Machine Learning","Healthcare"]',
   NULL, NULL, 'journal', '2020-pima-diabetes-classification');

-- Projects
INSERT INTO projects (title, type, subtitle, description, tags, link, github_url, slug, sort_order) VALUES
  ('AkoDesk', 'product', 'AI Voice Calling Platform', 'AI voice calling platform providing intelligent voice assistants for business communications, including inbound and outbound calling workflows.', '["Voice AI","LLM","Telephony","Automation"]', 'https://akodesk.com/', NULL, 'akodesk', 1),
  ('BhriguGPT', 'product', 'AI Spiritual Guidance Platform', 'AI-powered platform combining Vedic astrology and related systems with conversational AI for personalized spiritual guidance.', '["Generative AI","Astrology","Chatbot","NLP"]', 'https://bhrigugpt.com/', NULL, 'bhrigugpt', 2),
  ('OmniScholar', 'product', 'AI Research Productivity Platform', 'AI platform that streamlines academic workflows from literature discovery to publication with summarization, note-taking, and research agents.', '["Research AI","LLM Agents","Productivity","Academic"]', 'https://omnischolar.pro/', NULL, 'omnischolar', 3),
  ('Weka.ai', 'product', 'Machine Learning for Everyone', 'Making machine learning and data science accessible to everyone. No complex setup, no steep learning curves — just powerful AI tools that work.', '["AutoML","Weka","Web Platform","Education"]', 'https://weka.ai/', NULL, 'weka-ai', 4),
  ('DeepImageSearch', 'opensource', NULL, 'AI-based image search engine with deep transfer learning', '["Computer Vision","Deep Learning","Search"]', 'https://github.com/TechyNilesh/DeepImageSearch', 'https://github.com/TechyNilesh/DeepImageSearch', 'deep-image-search', 5),
  ('DeepTextSearch', 'opensource', NULL, 'Multilingual text search with transformer embeddings (50+ languages)', '["NLP","Transformers","Search"]', 'https://github.com/TechyNilesh/DeepTextSearch', 'https://github.com/TechyNilesh/DeepTextSearch', 'deep-text-search', 6),
  ('SSEM', 'opensource', NULL, 'Semantic similarity evaluation for NLP text generation tasks', '["NLP","Evaluation","Metrics"]', 'https://github.com/TechyNilesh/SSEM', 'https://github.com/TechyNilesh/SSEM', 'ssem', 7),
  ('Autowave', 'opensource', NULL, 'Audio automatic classification library with augmentation', '["Audio","Classification","Augmentation"]', 'https://github.com/TechyNilesh/Autowave', 'https://github.com/TechyNilesh/Autowave', 'autowave', 8);

-- Media
INSERT INTO media (title, type, date, description, source, tags, links, slug, sort_order) VALUES
  ('Bayesian Stream Tuner — KDD 2025 Oral Presentation', 'presentation', 'August 2025',
   'Oral presentation at ACM SIGKDD 2025 (Toronto, Canada) on "Bayesian Stream Tuner: Dynamic Hyperparameter Optimization for Real-Time Data Streams". The paper introduces a Bayesian optimization framework that continuously adapts hyperparameters on-the-fly without expensive retraining cycles, maintaining robust performance in non-stationary streaming environments. Co-authored with Albert Bifet, Bernhard Pfahringer, and Maroua Bahri.',
   'ACM KDD 2025', '["Machine Learning","Bayesian Optimization","AutoML","Data Streams","Hyperparameter Optimization","KDD 2025"]', NULL, 'kdd-2025', 1),

  ('Auto-Reg — PAKDD 2025 Presentation', 'presentation', 'May 2025',
   'Presented research paper "Auto-Reg: A Dynamic AutoML Framework for Streaming Regression" at PAKDD 2025 in Sydney, Australia. The work introduces a novel approach to automated machine learning for streaming data, addressing the critical challenge of regression in dynamic environments where data continuously evolves. Co-authored with Albert Bifet and Bernhard Pfahringer from the University of Waikato, and Maroua Bahri from Sorbonne University, Paris.',
   'PAKDD 2025', '["Machine Learning","AutoML","Streaming Data","Regression","Data Science","PAKDD 2025"]', NULL, 'pakdd-2025', 2),

  ('ASML-REG — SAC 2025 Presentation', 'presentation', 'March 2025',
   'Presented research paper "ASML-REG: Automated Machine Learning for Data Stream Regression" at The 40th ACM/SIGAPP Symposium on Applied Computing (SAC 2025) in Catania, Sicily, Italy. Hosted by the University of Catania, the work focuses on automating machine learning for dynamic data stream regression. Co-authored with Albert Bifet, Bernhard Pfahringer, and Maroua Bahri.',
   'ACM SAC 2025', '["Machine Learning","Data Streams","AutoML","Regression","Applied Computing","SAC 2025"]', NULL, 'sac-2025', 3),

  ('AutoSAD — PRICAI 2025 Poster', 'poster', 'February 2025',
   'Poster presentation at PRICAI 2025 (Wellington, New Zealand) on AutoSAD: An Adaptive Framework for Automated Streaming Anomaly Detection. AutoSAD introduces an automated approach to anomaly detection in data streams using multi-armed bandit optimization and evolutionary algorithms, addressing the challenge of adapting to evolving data patterns in real-time streaming environments. Co-authored with Albert Bifet, Bernhard Pfahringer, and Maroua Bahri.',
   'PRICAI 2025', '["Machine Learning","Anomaly Detection","AutoML","Data Streams","PRICAI 2025"]', NULL, 'pricai-2025', 4),

  ('ASML — AutoML Conference 2024 Presentation & Poster', 'poster', 'September 2024',
   'Paper "ASML: A Scalable and Efficient AutoML Solution for Data Streams" selected in the main track of the AutoML Conference 2024 in Paris, France. Delivered a short pitch and engaged in a vibrant poster session with insightful discussions around the work. Co-authored with Albert Bifet, Bernhard Pfahringer, and Maroua Bahri.',
   'AutoML Conference 2024', '["Machine Learning","AutoML","Data Streams","AutoML 2024"]', '[{"text":"Paper","url":"https://lnkd.in/gEeVyp88"}]', 'automl-2024', 5),

  ('Started Ph.D. at the University of Waikato', 'news', 'March 2024',
   'Began Ph.D. journey at the University of Waikato with a full scholarship, supervised by Prof. Albert Bifet (Chief Supervisor) and Prof. Bernhard Pfahringer (Co-Supervisor). Research focus on AI and machine learning, exploring their applications across various domains. Coming from a small village and a Hindi medium school, this opportunity represents a dream come true.',
   'University of Waikato', '["PhD","AI","Machine Learning","Research","Scholarship","University of Waikato"]', NULL, 'phd-waikato', 6),

  ('NLP Seminar at Atal Bihari Vajpayee University, Bilaspur', 'presentation', '2023',
   'Invited seminar on Natural Language Processing at Atal Bihari Vajpayee University, Bilaspur. Covered topics including Transformers, Text Summarisation, and fine-tuning BERT models on downstream tasks. Honoured by the Vice Chancellor, HOD, and faculty members. Presented to students from multiple colleges.',
   'Atal Bihari Vajpayee University', '["NLP","Transformers","BERT","Text Summarisation","Machine Learning","Seminar"]', NULL, 'abv-university-seminar', 7),

  ('M.Sc. Computer Science Gold Medal — Governor of Chhattisgarh', 'news', '2023',
   'Awarded the Gold Medal for M.Sc. Computer Science in Application by the Governor of Chhattisgarh at the convocation ceremony. Recognised for outstanding academic achievement in the programme.',
   'Atal Bihari Vajpayee University', '["Gold Medal","Computer Science","M.Sc.","Academic Excellence"]', NULL, 'msc-gold-medal-ceremony', 8),

  ('B.Sc. Gold Medal — Governor of Chhattisgarh', 'news', '2019',
   'Received the Gold Medal for B.Sc. from Her Excellency, the Governor of Chhattisgarh, at the convocation ceremony.',
   'Atal Bihari Vajpayee University', '["Gold Medal","B.Sc.","Academic Excellence","Convocation"]', NULL, 'bsc-gold-medal-ceremony', 9);

-- Achievements
INSERT INTO achievements (title, category, sort_order) VALUES
  ('Awarded the Research and Enterprise Scholarship by the University of Waikato for Ph.D. studies.', 'Scholarship', 1),
  ('Recognition of being placed 3rd in AppScript, a 48-Hour Hackathon conducted by IEEE APSIT on 6-7th Feb 2021.', 'Hackathon', 2),
  ('Secured 1st rank in The Great Indian Hiring Hackathon (Nov 2020) based on Foretelling the Retail Price, hosted by MachineHack.', 'Hackathon', 3),
  ('Achieved 1st rank in Data Sprint #16: Electronic Products Pricing Hackathon (December 2020) hosted by DPhi.', 'Hackathon', 4),
  ('1st rank in Robotics, Big Data, and Android Application Development university-level workshop.', 'Workshop', 5),
  ('Various state-level news covers the development of real-time COVID-19 detection through CT-Scan software.', 'Media', 6),
  ('Cleared NTA-NET exam on the first attempt and eligible for Assistant Professor in all over India.', 'Exam', 7);

-- Certifications
INSERT INTO certifications (name, provider, year, link, sort_order) VALUES
  ('Deep Learning Specialization', 'DeepLearning.ai', '2020', 'https://www.coursera.org/account/accomplishments/specialization/M8E9YNLQU9KJ', 1),
  ('Machine Learning Specialization', 'Stanford / Coursera', '2020', 'https://www.coursera.org/account/accomplishments/specialization/certificate/HAH73BGNA8ZG', 2),
  ('Data Science Math Skills', 'Duke University', '2020', 'https://www.coursera.org/account/accomplishments/verify/PDRAULFZAKTH', 3),
  ('Problem Solving', 'HackerRank', '2020', 'https://www.hackerrank.com/certificates/fd3a96cf6181', 4),
  ('Python 101 for Data Science', 'IBM Cognitive Class', '2020', 'https://courses.cognitiveclass.ai/certificates/8d1b178e28d64e3681d440aeaddefcb9', 5);
