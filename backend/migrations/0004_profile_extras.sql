-- Add social links, organization, and about fields to profile
ALTER TABLE profile ADD COLUMN organization_name TEXT DEFAULT '';
ALTER TABLE profile ADD COLUMN organization_url TEXT DEFAULT '';
ALTER TABLE profile ADD COLUMN social_links TEXT DEFAULT '[]';
ALTER TABLE profile ADD COLUMN about_paragraphs TEXT DEFAULT '[]';

-- Seed existing data
UPDATE profile SET
  organization_name = 'University of Waikato',
  organization_url = 'https://www.waikato.ac.nz/',
  social_links = '[{"platform":"linkedin","url":"https://www.linkedin.com/in/techynilesh/"},{"platform":"github","url":"https://github.com/TechyNilesh"},{"platform":"scholar","url":"https://scholar.google.com/citations?user=ymceHxcAAAAJ&hl=en"},{"platform":"x","url":"https://x.com/techynilesh"},{"platform":"email","url":"mailto:me@nileshverma.com"}]',
  about_paragraphs = '["PhD Candidate in Computer Science at the **[University of Waikato](https://www.waikato.ac.nz/)**, New Zealand, specializing in ==AutoML for Data Streams== under the Research and Enterprise Scholarship.","As an experienced AI Developer, I have worked across multiple industries including **AI communication platforms**, **SaaS solutions**, automotive analytics, and **natural language processing** for regional languages.","My expertise spans the complete AI development lifecycle — from research and development to deployment of production systems. I have contributed to open-source projects with **80k+ downloads**, published research papers in top-tier conferences (KDD, PAKDD), and developed AI solutions across diverse industries and domains."]'
WHERE id = 1;
