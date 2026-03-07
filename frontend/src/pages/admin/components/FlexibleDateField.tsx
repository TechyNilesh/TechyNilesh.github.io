import { useEffect, useMemo, useState } from 'react';

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

type DateMode = 'year' | 'month' | 'date';

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function formatMonth(monthValue: string): string {
  const [year, month] = monthValue.split('-');
  const monthIndex = Number(month) - 1;
  if (!year || monthIndex < 0 || monthIndex > 11) return '';
  return `${monthNames[monthIndex]} ${year}`;
}

function formatDate(dateValue: string): string {
  const [year, month, day] = dateValue.split('-');
  const monthIndex = Number(month) - 1;
  if (!year || monthIndex < 0 || monthIndex > 11 || !day) return '';
  return `${Number(day)} ${monthNames[monthIndex]} ${year}`;
}

function parseStoredDate(value: string): { mode: DateMode; inputValue: string } {
  const trimmed = value.trim();
  if (!trimmed) return { mode: 'month', inputValue: '' };

  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return { mode: 'date', inputValue: trimmed };
  }

  if (/^\d{4}$/.test(trimmed)) {
    return { mode: 'year', inputValue: trimmed };
  }

  if (/^\d{4}-\d{2}$/.test(trimmed)) {
    return { mode: 'month', inputValue: trimmed };
  }

  const monthMatch = trimmed.match(/^(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})$/i);
  if (monthMatch) {
    const monthIndex = monthNames.findIndex((month) => month.toLowerCase() === monthMatch[1].toLowerCase());
    return { mode: 'month', inputValue: `${monthMatch[2]}-${pad(monthIndex + 1)}` };
  }

  const dateMatch = trimmed.match(/^(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})$/i);
  if (dateMatch) {
    const monthIndex = monthNames.findIndex((month) => month.toLowerCase() === dateMatch[2].toLowerCase());
    return { mode: 'date', inputValue: `${dateMatch[3]}-${pad(monthIndex + 1)}-${pad(Number(dateMatch[1]))}` };
  }

  return { mode: 'year', inputValue: trimmed.replace(/\D+/g, '').slice(0, 4) };
}

export default function FlexibleDateField({ label, value, onChange }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const parsed = useMemo(() => parseStoredDate(value), [value]);
  const [mode, setMode] = useState<DateMode>(parsed.mode);
  const [inputValue, setInputValue] = useState(parsed.inputValue);

  useEffect(() => {
    setMode(parsed.mode);
    setInputValue(parsed.inputValue);
  }, [parsed]);

  const baseClass = 'w-full px-3 py-2 rounded border border-border bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent';

  const handleModeChange = (nextMode: DateMode) => {
    setMode(nextMode);
    if (nextMode === 'month') {
      setInputValue('');
      onChange('');
      return;
    }

    if (nextMode === 'year') {
      setInputValue('');
      onChange('');
      return;
    }

    if (nextMode === 'date') {
      setInputValue('');
      onChange('');
      return;
    }
  };

  const handleValueChange = (nextValue: string) => {
    setInputValue(nextValue);
    if (!nextValue) {
      onChange('');
      return;
    }

    if (mode === 'month') {
      onChange(formatMonth(nextValue));
      return;
    }

    if (mode === 'date') {
      onChange(formatDate(nextValue));
      return;
    }

    onChange(nextValue.replace(/\D+/g, '').slice(0, 4));
  };

  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground mb-1">{label}</label>
      <div className="space-y-2">
        <select className={baseClass} value={mode} onChange={(e) => handleModeChange(e.target.value as DateMode)}>
          <option value="year">Year Only</option>
          <option value="month">Month and Year</option>
          <option value="date">Full Date</option>
        </select>

        {mode === 'year' && (
          <input className={baseClass} type="number" min="1900" max="9999" value={inputValue} placeholder="e.g. 2024" onChange={(e) => handleValueChange(e.target.value)} />
        )}

        {mode === 'month' && (
          <input className={baseClass} type="month" value={inputValue} onChange={(e) => handleValueChange(e.target.value)} />
        )}

        {mode === 'date' && (
          <input className={baseClass} type="date" value={inputValue} onChange={(e) => handleValueChange(e.target.value)} />
        )}
      </div>
    </div>
  );
}
