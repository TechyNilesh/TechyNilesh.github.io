import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../../components/SEO';
import LazySection from '../../components/LazySection';
import {
  AboutSkeleton,
  ExperienceSkeleton,
  SkillsSkeleton,
  AchievementsSkeleton,
  EducationSkeleton,
  AcademicServiceSkeleton,
  ResumeSkeleton,
} from '../../components/SectionSkeletons';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Achievements from './sections/Achievements';
import Education from './sections/Education';
import AcademicService from './sections/AcademicService';
import Resume from './sections/Resume';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://nileshverma.com/#website',
      name: 'Nilesh Verma',
      url: 'https://nileshverma.com/',
    },
    {
      '@type': 'Person',
      '@id': 'https://nileshverma.com/#person',
      name: 'Nilesh Verma',
      url: 'https://nileshverma.com/',
      image: 'https://api.nileshverma.com/api/assets/portfolio/images/profile-2026-12.webp',
      jobTitle: 'Research Fellow',
      description: 'AI researcher working on adaptive intelligence across automated machine learning, online and continual learning, foundation models on data streams, and agentic AI.',
      knowsAbout: ['Automated Machine Learning', 'Data Stream Learning', 'Tabular Foundation Models', 'Agentic AI'],
      affiliation: {
        '@type': 'Organization',
        name: 'AI Institute, University of Waikato',
        url: 'https://www.waikato.ac.nz/',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'University of Waikato',
        url: 'https://www.waikato.ac.nz/',
      },
      sameAs: [
        'https://www.linkedin.com/in/techynilesh/',
        'https://github.com/TechyNilesh',
        'https://x.com/techynilesh',
        'https://scholar.google.com/citations?user=ymceHxcAAAAJ&hl=en',
      ],
    },
  ],
};

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, [hash]);

  return (
    <main>
      <SEO
        title="Nilesh Verma | AI Research Scientist, University of Waikato"
        description="AI research scientist at the University of Waikato working on AutoML, data stream learning, foundation models and agentic AI, with papers at KDD and ICDM."
        path="/"
        type="profile"
        jsonLd={personJsonLd}
      />
      <Hero />
      <LazySection skeleton={<AboutSkeleton />}>
        <About />
      </LazySection>
      <LazySection skeleton={<ExperienceSkeleton />}>
        <Experience />
      </LazySection>
      <LazySection skeleton={<EducationSkeleton />}>
        <Education />
      </LazySection>
      <LazySection skeleton={<AcademicServiceSkeleton />}>
        <AcademicService />
      </LazySection>
      <LazySection skeleton={<AchievementsSkeleton />}>
        <Achievements />
      </LazySection>
      <LazySection skeleton={<SkillsSkeleton />}>
        <Skills />
      </LazySection>
      <LazySection skeleton={<ResumeSkeleton />}>
        <Resume />
      </LazySection>
    </main>
  );
}
