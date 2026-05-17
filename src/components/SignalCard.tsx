import type { ScoredNowcast } from '../types';
import { formatSigned, getSignalClasses } from '../lib/scoring';
import { RegimeBadge } from './RegimeBadge';

type SignalCardProps = {
  nowcast: ScoredNowcast;
};

export const SignalCard = ({ nowcast }: SignalCardProps) => (
  <article className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-slate-200">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-400">{nowcast.mode} signal</p>
        <h2 className="mt-1 text-3xl font-bold text-slate-950">{nowcast.pair}</h2>
      </div>
      <span className={`rounded-full px-3 py-1 text-sm font-bold ring-1 ${getSignalClasses(nowcast.signal)}`}>{nowcast.signal}</span>
    </div>

    <div className="mt-5 grid grid-cols-3 gap-3">
      <div className="rounded-2xl bg-slate-50 p-3">
        <p className="text-xs text-slate-500">Score</p>
        <p className="text-xl font-bold text-slate-950">{formatSigned(nowcast.finalScore)}</p>
      </div>
      <div className="rounded-2xl bg-slate-50 p-3">
        <p className="text-xs text-slate-500">Probability Up</p>
        <p className="text-xl font-bold text-slate-950">{nowcast.probabilityUp.toFixed(0)}%</p>
      </div>
      <div className="rounded-2xl bg-slate-50 p-3">
        <p className="text-xs text-slate-500">Confidence</p>
        <p className="text-xl font-bold text-slate-950">{nowcast.confidence.toFixed(0)}%</p>
      </div>
    </div>

    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
      <RegimeBadge regime={nowcast.regime} />
      <span className="text-slate-500">Updated {nowcast.lastUpdated}</span>
    </div>
  </article>
);
