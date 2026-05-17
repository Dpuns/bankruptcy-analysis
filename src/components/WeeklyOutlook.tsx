import type { ScoredNowcast } from '../types';
import { getAgreementLabel } from '../lib/reportGenerator';
import { formatSigned, getSignalClasses } from '../lib/scoring';

type WeeklyOutlookProps = {
  weeklyNowcasts: ScoredNowcast[];
  dailyNowcasts: ScoredNowcast[];
};

export const WeeklyOutlook = ({ weeklyNowcasts, dailyNowcasts }: WeeklyOutlookProps) => (
  <section className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-slate-200">
    <div>
      <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-400">Weekly outlook</p>
      <h2 className="mt-1 text-2xl font-bold text-slate-950">5-trading-day directional outlook</h2>
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-3">
      {weeklyNowcasts.map((weekly) => {
        const daily = dailyNowcasts.find((nowcast) => nowcast.pair === weekly.pair) ?? weekly;
        return (
          <article key={weekly.pair} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-black text-slate-950">{weekly.pair}</h3>
                <p className="mt-1 text-sm text-slate-500">Weekly score {formatSigned(weekly.finalScore)}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-sm font-bold ring-1 ${getSignalClasses(weekly.signal)}`}>{weekly.signal}</span>
            </div>
            <div className="mt-4 rounded-2xl bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Daily vs weekly</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{getAgreementLabel(daily, weekly)}</p>
            </div>
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Key macro events to watch</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                {weekly.macroEvents.map((event) => (
                  <li key={event}>{event}</li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);
