interface FieldOption {
  label: string;
  value: string;
}

export default function Field({ label, value, onChange, type = 'text', textarea = false, options, placeholder, error }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  textarea?: boolean;
  options?: FieldOption[];
  placeholder?: string;
  error?: string;
}) {
  const cls = `w-full px-3 py-2 rounded border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent ${
    error ? 'border-destructive ring-1 ring-destructive/40' : 'border-border'
  }`;
  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground mb-1">{label}</label>
      {textarea ? (
        <textarea className={cls + " min-h-[80px]"} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : options ? (
        <select className={cls} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">{placeholder ?? `Select ${label}`}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      ) : (
        <input className={cls} type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
