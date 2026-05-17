import { useMemo, useState } from 'react';
import { apiIntegrationNote, modeGuidance } from '../config/drivers';
import { mockDailyInputs } from '../data/mockDailyInputs';
import { mockWeeklyInputs } from '../data/mockWeeklyInputs';
import { scoreNowcasts } from '../lib/scoring';
import type { DashboardMode } from '../types';
import { DriverContributionTable } from './DriverContributionTable';
import { ModeToggle } from './ModeToggle';
import { MorningReport } from './MorningReport';
import { PairGauge } from './PairGauge';
import { SignalCard } from './SignalCard';
import { WeeklyOutlook } from './WeeklyOutlook';

const reportDate = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'Europe/London',
}).format(new Date());

export const Dashboard = () => {
  const [mode, setMode] = useState<DashboardMode>('daily');

  const dailyNowcasts = useMemo(() => scoreNowcasts(mockDailyInputs), []);
  const weeklyNowcasts = useMemo(() => scoreNowcasts(mockWeeklyInputs), []);
  const activeNowcasts = mode === 'daily' ? dailyNowcasts : weeklyNowcasts;

  return (
    <main className="min-h-screen bg-institutional-bg px-4 py-6 text-institutional-ink sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="rounded-[2rem] bg-white p-6 shadow-card ring-1 ring-slate-200 lg:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-600">7:00 AM London session</p>
              <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950 lg:text-5xl">FX Nowcasting Dashboard</h1>
              <p className="mt-2 text-lg text-slate-600">Daily &amp; Weekly Directional Signals</p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
              <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
                <span className="font-semibold text-slate-950">{reportDate}</span> · Morning report
              </div>
              <ModeToggle mode={mode} onChange={setMode} />
            </div>
          </div>
          <div className="mt-6 rounded-2xl bg-blue-50 p-4 text-sm leading-6 text-blue-900 ring-1 ring-blue-100">
            <strong>Model note:</strong> {modeGuidance[mode]} {apiIntegrationNote}
          </div>
        </header>

        <section className="grid gap-5 lg:grid-cols-3" aria-label="Top summary cards">
          {activeNowcasts.map((nowcast) => (
            <SignalCard key={nowcast.pair} nowcast={nowcast} />
          ))}
        </section>

        <section className="grid gap-5 lg:grid-cols-3" aria-label="Gauge panel">
          {activeNowcasts.map((nowcast) => (
            <PairGauge key={nowcast.pair} nowcast={nowcast} />
          ))}
        </section>

        <section className="grid gap-5" aria-label="Driver contribution panel">
          {activeNowcasts.map((nowcast) => (
            <DriverContributionTable key={nowcast.pair} nowcast={nowcast} />
          ))}
        </section>

        {mode === 'daily' ? <MorningReport nowcasts={dailyNowcasts} /> : <WeeklyOutlook weeklyNowcasts={weeklyNowcasts} dailyNowcasts={dailyNowcasts} />}

        <footer className="rounded-3xl bg-white p-5 text-sm leading-6 text-slate-500 shadow-card ring-1 ring-slate-200">
          This dashboard is a decision-support tool, not financial advice. FX nowcasting is probabilistic and can be wrong, especially around high-impact news events.
        </footer>
      </div>
    </main>
  );
};
