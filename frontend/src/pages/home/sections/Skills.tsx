import SectionWrapper from '../../../components/SectionWrapper';
import { sectionCardBase } from '../../../components/SectionCard';
import { useApi } from '../../../hooks/useApi';

interface SkillCategory {
  id: number;
  category: string;
  items: string[];
}

export default function Skills() {
  const { data: skillCategories, loading } = useApi<SkillCategory[]>('/api/skills', []);

  if (loading || skillCategories.length === 0) return null;

  return (
    <SectionWrapper id="skills" title="Expertise">
      <p className="body-text mb-6">
        Research expertise in adaptive machine learning, backed by the software skills to turn methods into working open-source systems.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
        {skillCategories.map((category) => (
          <div
            key={category.id}
            className={sectionCardBase}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-1 w-6 rounded-full bg-primary/40 group-hover:w-10 group-hover:bg-primary transition-all duration-300" />
              <h3 className="font-serif text-lg font-semibold text-foreground tracking-wide">
                {category.category}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md bg-muted/50 text-muted-foreground border border-transparent hover:border-primary/30 hover:text-primary hover:bg-primary/5 transition-colors duration-200 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
