export default function FlexibleDateField({ label, value, onChange }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const cls = 'w-full px-3 py-2 rounded border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent';

  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground mb-1">{label}</label>
      <input
        className={cls}
        type="text"
        value={value}
        placeholder="2024 or September 2024 or 7 March 2026"
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="mt-1 text-xs text-muted-foreground/70">
        Supported formats: `2024`, `September 2024`, `7 March 2026`
      </p>
    </div>
  );
}
