import SectionWrapper from '../../../components/SectionWrapper';
import { useApi } from '../../../hooks/useApi';

interface ResearchVisit {
  id: number;
  institution: string;
  location: string;
  period: string;
  supervisor: string;
  supervisor_url: string;
}

interface ServiceItem {
  id: number;
  name: string;
  category: string;
  years: string;
}

// Supervisor text may contain [Name](url) links, so a visit can link several people.
// Plain text falls back to the single supervisor_url.
function renderSupervisor(text: string, url?: string | null) {
  const linkClass = 'text-primary hover:underline';
  if (!text.includes('](')) {
    return url ? (
      <a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>{text}</a>
    ) : (
      <span className="text-foreground/80">{text}</span>
    );
  }
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <a key={m.index} href={m[2]} target="_blank" rel="noopener noreferrer" className={linkClass}>{m[1]}</a>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <span className="text-foreground/80">{parts}</span>;
}

const categoryOrder: { key: string; label: string }[] = [
  { key: 'other', label: 'Organising' },
  { key: 'conference', label: 'Reviewer' },
  { key: 'journal', label: 'Journals' },
];

export default function AcademicService() {
  const { data: visits, loading: visitsLoading } = useApi<ResearchVisit[]>('/api/research-visits', []);
  const { data: service, loading: serviceLoading } = useApi<ServiceItem[]>('/api/academic-service', []);

  if (visitsLoading || serviceLoading) return null;
  if (visits.length === 0 && service.length === 0) return null;

  const grouped = categoryOrder
    .map(({ key, label }) => ({ label, items: service.filter((s) => s.category === key) }))
    .filter((g) => g.items.length > 0);

  return (
    <SectionWrapper id="academic-service" title="Academic Activities" contentClassName="space-y-12">
      {visits.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-6">
            Research Visits
          </h3>
          <div className="relative space-y-8 pl-8 before:absolute before:inset-y-0 before:left-[3.5px] before:w-[2px] before:bg-gradient-to-b before:from-primary/40 before:via-border/40 before:to-transparent">
            {visits.map((visit) => (
              <div key={visit.id} className="relative group">
                {/* Dot */}
                <div className="absolute -left-[32px] top-[3px] h-[9px] w-[9px] rounded-full bg-background border-2 border-primary ring-4 ring-background transition-colors duration-300 group-hover:bg-primary" />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                  <h4 className="font-serif text-xl leading-snug text-foreground group-hover:text-primary transition-colors">
                    {visit.institution}
                  </h4>
                  {visit.period && (
                    <span className="shrink-0 text-xs uppercase tracking-widest text-muted-foreground/60">
                      {visit.period}
                    </span>
                  )}
                </div>
                {visit.location && (
                  <p className="text-sm font-medium text-muted-foreground mt-1">{visit.location}</p>
                )}
                {visit.supervisor && (
                  <p className="text-sm text-muted-foreground/70 font-light mt-1">
                    Visiting researcher under the supervision of{' '}
                    {renderSupervisor(visit.supervisor, visit.supervisor_url)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {grouped.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-6">
            Committees &amp; Reviewing
          </h3>
          <div className="space-y-5">
            {grouped.map((group) => (
              <div
                key={group.label}
                className="flex flex-col sm:flex-row gap-1 sm:gap-4"
              >
                <span className="shrink-0 sm:w-32 text-sm font-semibold text-foreground">
                  {group.label}
                </span>
                <p className="text-sm text-muted-foreground/90 leading-relaxed">
                  {group.items.map((item, i) => (
                    <span key={item.id}>
                      <span className="text-foreground/90">{item.name}</span>
                      {item.years && <span className="text-muted-foreground/70"> {item.years}</span>}
                      {i < group.items.length - 1 && <span className="text-muted-foreground/40">; </span>}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
