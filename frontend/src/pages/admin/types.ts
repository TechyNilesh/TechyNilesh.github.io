export interface SocialLink { platform: string; url: string; }

export interface ProfileData {
  id: number; name: string; title: string; bio: string; location: string;
  email: string | null; profile_image_url: string; resume_url: string;
  organization_name: string; organization_url: string;
  social_links: SocialLink[]; about_paragraphs: string[];
}

export interface ExperienceData {
  id: number; role: string; company: string; period: string; location: string;
  description: string; sort_order: number;
}

export interface EducationData {
  id: number; degree: string; institution: string; period: string;
  detail: string; sort_order: number;
}

export interface SkillData {
  id: number; category: string; items: string[]; sort_order: number;
}

export interface AchievementData {
  id: number; title: string; category: string; sort_order: number;
}

export interface CertificationData {
  id: number; name: string; provider: string; year: number; link: string;
  sort_order: number;
}

export interface ResearchVisitData {
  id: number; institution: string; location: string; period: string;
  supervisor: string; supervisor_url: string; sort_order: number;
}

export interface AcademicServiceData {
  id: number; name: string; category: string; years: string; sort_order: number;
}

export interface PublicationData {
  id: number; title: string; authors: string[]; venue: string; year: number;
  date: string; abstract: string; keywords: string[]; doi: string;
  paper_link: string; type: string; slug: string; sort_order: number; images: ImageData[];
}

export interface ProjectData {
  id: number; title: string; type: string; subtitle: string; description: string;
  tags: string[]; link: string; github_url: string; slug: string; sort_order: number;
  images: ImageData[];
}

export interface MediaData {
  id: number; title: string; type: string; date: string; description: string;
  source: string; tags: string[]; links: { label: string; url: string }[];
  slug: string; sort_order: number; images: ImageData[];
}

export interface ImageData {
  id: number; entity_type: string; entity_slug: string; r2_key: string;
  alt: string; sort_order: number;
}
