import type { ScoredNowcast } from '../types';
import { formatSigned } from '../lib/scoring';

type DriverContributionTableProps = {
  nowcast: ScoredNowcast;
};

const impactClass = (impact: string) => {
  if (impact === 'Bullish') return 'bg-emerald-50 text-emerald-700';
  if (impact === 'Bearish') return 'bg-rose-50 text-rose-700';
  return 'bg-amber-50 text-amber-700';
};

export const DriverContributionTable = ({ nowcast }: DriverContributionTableProps) => {
  const visibleDrivers = [...nowcast.topPositiveDrivers, ...nowcast.topNegativeDrivers]
    .sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));

  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-slate-200">
      <div className="border-b border-slate-200 p-5">
        <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-400">Driver contribution</p>
        <h3 className="mt-1 text-xl font-bold text-slate-950">{nowcast.pair} top positive & negative drivers</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3 font-semibold">Driver</th>
              <th className="px-5 py-3 font-semibold">Category</th>
              <th className="px-5 py-3 text-right font-semibold">Z-score</th>
              <th className="px-5 py-3 text-right font-semibold">Weight</th>
              <th className="px-5 py-3 text-right font-semibold">Contribution</th>
              <th className="px-5 py-3 font-semibold">Impact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {visibleDrivers.map((driver) => (
              <tr key={driver.key} className="align-top">
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-950">{driver.label}</p>
                  <p className="mt-1 max-w-xl text-xs leading-5 text-slate-500">{driver.description}</p>
                </td>
                <td className="px-5 py-4 text-slate-600">{driver.category}</td>
                <td className="px-5 py-4 text-right font-mono text-slate-700">{formatSigned(driver.clampedZScore, 1)}</td>
                <td className="px-5 py-4 text-right font-mono text-slate-700">{driver.weight.toFixed(0)}%</td>
                <td className="px-5 py-4 text-right font-mono font-bold text-slate-950">{formatSigned(driver.contribution, 1)}</td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${impactClass(driver.impact)}`}>{driver.impact}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
};
