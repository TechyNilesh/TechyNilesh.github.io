import { Linkedin, Github, Mail, MapPin, GraduationCap } from 'lucide-react';
import { useApi } from '../../../hooks/useApi';
import { API } from '../../../lib/api';

const XIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GoogleScholarIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
  </svg>
);

const platformIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  linkedin: Linkedin,
  github: Github,
  scholar: GoogleScholarIcon,
  x: XIcon,
  email: Mail,
};

interface ProfileData {
  name: string; title: string; location: string;
  profile_image_url: string; organization_name: string; organization_url: string;
  social_links: { platform: string; url: string }[];
}

export default function Hero() {
  const { data: profile } = useApi<ProfileData>('/api/profile', {
    name: '', title: '', location: '', profile_image_url: '',
    organization_name: '', organization_url: '', social_links: [],
  });

  if (!profile.name) return null;

  const titleParts = profile.title.split(/\s*&\s*/);

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center py-20 px-4 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative mb-8 z-10">
        <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl scale-110" />
        <div className="profile-image w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 relative z-10 group transition-transform duration-500 hover:scale-[1.02]">
          <img
            src={API.assetUrl(profile.profile_image_url)}
            loading="eager"
            decoding="async"
            alt={profile.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="text-center space-y-6 mb-10 z-10 max-w-4xl mx-auto">
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-tight leading-tight">
          {profile.name}
        </h1>

        <div className="flex flex-col items-center gap-4">
          <p className="font-sans text-xs sm:text-sm md:text-base font-medium text-primary tracking-[0.2em] uppercase py-2 border-y border-border/50">
            {titleParts.join(' \u00B7 ')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground/80 mt-2">
            {profile.organization_name && (
              <a
                href={profile.organization_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary transition-colors duration-300 group"
              >
                <GraduationCap className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors" />
                <span>{profile.organization_name}</span>
              </a>
            )}
            {profile.organization_name && profile.location && (
              <span className="hidden sm:inline text-border">|</span>
            )}
            {profile.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary/70" />
                <span>{profile.location}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-6 z-10">
        {profile.social_links.map((link) => {
          const Icon = platformIcons[link.platform];
          if (!Icon) return null;
          return (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground hover:text-primary hover:border-primary/50 bg-background/50 backdrop-blur-sm"
              aria-label={link.platform}
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          );
        })}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/50 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
