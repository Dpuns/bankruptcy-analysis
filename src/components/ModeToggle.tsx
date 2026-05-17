import type { DashboardMode } from '../types';

type ModeToggleProps = {
  mode: DashboardMode;
  onChange: (mode: DashboardMode) => void;
};

export const ModeToggle = ({ mode, onChange }: ModeToggleProps) => (
  <div className="inline-flex rounded-full bg-slate-100 p-1 ring-1 ring-slate-200" aria-label="Dashboard mode toggle">
    {(['daily', 'weekly'] as const).map((option) => (
      <button
        key={option}
        type="button"
        onClick={() => onChange(option)}
        className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition ${
          mode === option ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        {option}
      </button>
    ))}
  </div>
);
