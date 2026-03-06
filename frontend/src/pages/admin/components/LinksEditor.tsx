import { Plus, X } from 'lucide-react';

export default function LinksEditor({ links, onChange }: {
  links: { label: string; url: string }[];
  onChange: (links: { label: string; url: string }[]) => void;
}) {
  const update = (index: number, field: 'label' | 'url', value: string) => {
    const updated = links.map((l, i) => i === index ? { ...l, [field]: value } : l);
    onChange(updated);
  };
  const add = () => onChange([...links, { label: '', url: '' }]);
  const remove = (index: number) => onChange(links.filter((_, i) => i !== index));

  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground mb-1">Links</label>
      <div className="space-y-2">
        {links.map((link, i) => (
          <div key={i} className="flex items-center gap-2">
            <input className="flex-1 px-3 py-2 rounded border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Label" value={link.label} onChange={(e) => update(i, 'label', e.target.value)} />
            <input className="flex-[2] px-3 py-2 rounded border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="URL" value={link.url} onChange={(e) => update(i, 'url', e.target.value)} />
            <button onClick={() => remove(i)} className="p-1.5 text-destructive/60 hover:text-destructive">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        <button onClick={add} className="text-xs text-primary hover:text-primary/80 flex items-center gap-1">
          <Plus className="w-3 h-3" /> Add Link
        </button>
      </div>
    </div>
  );
}
