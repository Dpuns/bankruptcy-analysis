import type { ScoredNowcast } from '../types';
import { generateMorningReport } from '../lib/reportGenerator';

type MorningReportProps = {
  nowcasts: ScoredNowcast[];
};

export const MorningReport = ({ nowcasts }: MorningReportProps) => {
  const report = generateMorningReport(nowcasts);

  return (
    <section className="rounded-3xl bg-slate-950 p-6 text-white shadow-card">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-sky-300">Morning report mode</p>
          <h2 className="mt-1 text-2xl font-bold">Pre-London directional briefing</h2>
        </div>
        <p className="text-sm text-slate-300">Concise decision-support summary</p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {report.map((item) => (
          <article key={item.pair} className="rounded-2xl bg-white/8 p-5 ring-1 ring-white/10">
            <h3 className="text-xl font-black text-white">{item.pair}</h3>
            <dl className="mt-4 space-y-3 text-sm leading-6">
              <div>
                <dt className="font-semibold text-sky-200">Today&apos;s bias</dt>
                <dd>{item.bias} ({item.score})</dd>
              </div>
              <div>
                <dt className="font-semibold text-sky-200">Main driver</dt>
                <dd>{item.mainDriver}</dd>
              </div>
              <div>
                <dt className="font-semibold text-sky-200">Risk to view</dt>
                <dd>{item.riskToView}</dd>
              </div>
              <div>
                <dt className="font-semibold text-sky-200">What would change the signal</dt>
                <dd>{item.trigger}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
};
