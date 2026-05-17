type RegimeBadgeProps = {
  regime: string;
};

const regimeClass = (regime: string) => {
  if (regime.includes('Risk-on')) return 'bg-sky-50 text-sky-700 ring-sky-200';
  if (regime.includes('Risk-off') || regime.includes('Safe')) return 'bg-violet-50 text-violet-700 ring-violet-200';
  if (regime.includes('Policy')) return 'bg-blue-50 text-blue-700 ring-blue-200';
  if (regime.includes('Commodity')) return 'bg-lime-50 text-lime-700 ring-lime-200';
  return 'bg-slate-50 text-slate-600 ring-slate-200';
};

export const RegimeBadge = ({ regime }: RegimeBadgeProps) => (
  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${regimeClass(regime)}`}>{regime}</span>
);
