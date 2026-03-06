import SectionWrapper from '../../../components/SectionWrapper';
import { useApi } from '../../../hooks/useApi';

interface Achievement {
  id: number;
  title: string;
  category: string;
}

export default function Achievements() {
  const { data: achievements, loading } = useApi<Achievement[]>('/api/achievements', []);

  if (loading || achievements.length === 0) return null;

  return (
    <SectionWrapper id="achievements" title="Achievements">
      <p className="body-text mb-6">
        Hackathon wins, national-level recognitions, and academic honors earned along the way.
      </p>

      <div className="space-y-0">
        {achievements.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 hover:bg-accent/5 -mx-4 px-4 py-4 rounded-xl transition-all duration-300"
          >
            <h3 className="font-serif text-xl leading-snug text-foreground group-hover:text-primary transition-colors">
              {item.title}
            </h3>
            <span className="shrink-0 text-xs uppercase tracking-widest text-muted-foreground/60">
              {item.category}
            </span>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
