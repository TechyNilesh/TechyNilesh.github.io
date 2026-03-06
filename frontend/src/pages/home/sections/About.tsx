import SectionWrapper from '../../../components/SectionWrapper';
import { useApi } from '../../../hooks/useApi';

interface ProfileData {
  about_paragraphs: string[];
}

function renderParagraph(text: string) {
  // Simple markdown: **bold**, ==[highlight]==, [text](url)
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    // Link: [text](url)
    const linkMatch = remaining.match(/^\[([^\]]+)\]\(([^)]+)\)/);
    if (linkMatch) {
      parts.push(
        <a key={key++} href={linkMatch[2]} target="_blank" rel="noopener noreferrer"
          className="font-medium text-foreground hover:text-primary border-b border-primary/30 hover:border-primary transition-all duration-300">
          {linkMatch[1]}
        </a>
      );
      remaining = remaining.slice(linkMatch[0].length);
      continue;
    }

    // Highlight: ==text==
    const highlightMatch = remaining.match(/^==([^=]+)==/);
    if (highlightMatch) {
      parts.push(<span key={key++} className="font-normal text-primary/90">{highlightMatch[1]}</span>);
      remaining = remaining.slice(highlightMatch[0].length);
      continue;
    }

    // Bold: **text**
    const boldMatch = remaining.match(/^\*\*([^*]+)\*\*/);
    if (boldMatch) {
      parts.push(<span key={key++} className="font-medium text-foreground">{boldMatch[1]}</span>);
      remaining = remaining.slice(boldMatch[0].length);
      continue;
    }

    // Regular text until next special character
    const nextSpecial = remaining.search(/\[|\*\*|==/);
    if (nextSpecial === -1) {
      parts.push(remaining);
      break;
    } else if (nextSpecial === 0) {
      // No match at position 0, consume one character
      parts.push(remaining[0]);
      remaining = remaining.slice(1);
    } else {
      parts.push(remaining.slice(0, nextSpecial));
      remaining = remaining.slice(nextSpecial);
    }
  }

  return parts;
}

export default function About() {
  const { data: profile } = useApi<ProfileData>('/api/profile', { about_paragraphs: [] });

  if (!profile.about_paragraphs?.length) return null;

  return (
    <SectionWrapper id="about" title="About" contentClassName="space-y-6">
      <div className="space-y-8 font-sans">
        {profile.about_paragraphs.map((para, i) => (
          <p key={i} className={i === 0
            ? "text-xl leading-relaxed text-foreground/90 font-light tracking-wide"
            : "text-lg leading-relaxed text-muted-foreground"
          }>
            {renderParagraph(para)}
          </p>
        ))}
      </div>
    </SectionWrapper>
  );
}
