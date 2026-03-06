import { ExternalLink } from 'lucide-react';
import SectionWrapper from '../../../components/SectionWrapper';
import { sectionCardBase } from '../../../components/SectionCard';
import { useApi } from '../../../hooks/useApi';

interface Certification {
  id: number;
  name: string;
  provider: string;
  year: string;
  link: string;
}

export default function Certifications() {
  const { data: certificates, loading } = useApi<Certification[]>('/api/certifications', []);

  if (loading || certificates.length === 0) return null;

  return (
    <SectionWrapper id="certifications" title="Certifications">
      <p className="body-text mb-6">
        Professional certifications in deep learning, machine learning, and data science from leading institutions.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {certificates.map((cert) => (
          <a
            key={cert.id}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className={sectionCardBase}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-serif text-base font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                {cert.name}
              </h3>
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-primary transition-colors duration-300" />
            </div>
            <p className="text-sm text-muted-foreground font-light">
              {cert.provider} &middot; {cert.year}
            </p>
          </a>
        ))}
      </div>
    </SectionWrapper>
  );
}
