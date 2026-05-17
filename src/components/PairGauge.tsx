import type { ScoredNowcast } from '../types';
import { formatSigned } from '../lib/scoring';

type PairGaugeProps = {
  nowcast: ScoredNowcast;
};

const polarToCartesian = (cx: number, cy: number, radius: number, angleDeg: number) => {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + radius * Math.cos(angleRad), y: cy + radius * Math.sin(angleRad) };
};

const arcPath = (startAngle: number, endAngle: number) => {
  const start = polarToCartesian(100, 100, 76, endAngle);
  const end = polarToCartesian(100, 100, 76, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A 76 76 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
};

const scoreToAngle = (score: number) => -90 + ((score + 100) / 200) * 180;

export const PairGauge = ({ nowcast }: PairGaugeProps) => {
  const needleAngle = scoreToAngle(nowcast.finalScore);
  const needleEnd = polarToCartesian(100, 100, 60, needleAngle);

  return (
    <article className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-slate-200">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-950">{nowcast.pair}</h3>
        <span className="text-sm font-semibold text-slate-500">{nowcast.signal}</span>
      </div>
      <div className="mx-auto mt-2 max-w-xs">
        <svg viewBox="0 0 200 125" role="img" aria-label={`${nowcast.pair} score gauge`} className="h-auto w-full">
          <path d={arcPath(-90, -25)} fill="none" stroke="#ef4444" strokeWidth="20" strokeLinecap="round" />
          <path d={arcPath(-18, 18)} fill="none" stroke="#facc15" strokeWidth="20" strokeLinecap="round" />
          <path d={arcPath(25, 90)} fill="none" stroke="#22c55e" strokeWidth="20" strokeLinecap="round" />
          <line x1="100" y1="100" x2={needleEnd.x} y2={needleEnd.y} stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <circle cx="100" cy="100" r="7" fill="#0f172a" />
          <text x="28" y="118" className="fill-slate-500 text-[10px] font-bold">Sell</text>
          <text x="82" y="118" className="fill-slate-500 text-[10px] font-bold">Neutral</text>
          <text x="153" y="118" className="fill-slate-500 text-[10px] font-bold">Buy</text>
        </svg>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Nowcast score</p>
          <p className="text-2xl font-black text-slate-950">{formatSigned(nowcast.finalScore)}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Probability up</p>
          <p className="text-2xl font-black text-slate-950">{nowcast.probabilityUp.toFixed(0)}%</p>
        </div>
      </div>
    </article>
  );
};
