import type { ScoredNowcast } from '../types';
import { formatSigned } from './scoring';

const sentenceCaseImpact = (impact: string) => impact.toLowerCase();

const getRiskToView = (nowcast: ScoredNowcast) => {
  if (nowcast.pair === 'EURUSD') return 'A stronger US inflation print, hawkish Fed repricing, or abrupt risk-off move could restore USD demand.';
  if (nowcast.pair === 'GBPAUD') return 'A UK inflation upside surprise or BoE hawkish repricing could support GBP; renewed China weakness could also reduce AUD support.';
  return 'A risk-off shock could increase CHF safe-haven demand and offset USD rate support.';
};

const getTrigger = (nowcast: ScoredNowcast) => {
  if (nowcast.finalScore >= 25) return 'Downgrade if score falls below +25 or the main positive driver rolls over with momentum confirmation.';
  if (nowcast.finalScore <= -25) return 'Upgrade toward neutral if score moves above -25 or the bearish driver contribution fades materially.';
  const direction = nowcast.finalScore >= 0 ? 'upgrade' : 'sell';
  const threshold = nowcast.finalScore >= 0 ? '+55' : '-25';
  return `Trigger to ${direction}: score breaks ${threshold} with confirmation from macro surprise and momentum.`;
};

export const generateMorningReport = (nowcasts: ScoredNowcast[]) =>
  nowcasts.map((nowcast) => ({
    pair: nowcast.pair,
    bias: nowcast.signal,
    score: formatSigned(nowcast.finalScore),
    mainDriver: `${nowcast.mainDriver.label} is the largest driver (${sentenceCaseImpact(nowcast.mainDriver.impact)} ${formatSigned(nowcast.mainDriver.contribution, 1)} contribution). ${nowcast.mainDriver.description}`,
    riskToView: getRiskToView(nowcast),
    trigger: getTrigger(nowcast),
  }));

export const getAgreementLabel = (daily: ScoredNowcast, weekly: ScoredNowcast) => {
  const dailyDirection = daily.finalScore > 25 ? 1 : daily.finalScore < -25 ? -1 : 0;
  const weeklyDirection = weekly.finalScore > 25 ? 1 : weekly.finalScore < -25 ? -1 : 0;

  if (dailyDirection === 0 || weeklyDirection === 0) return 'Mixed: one horizon is neutral';
  return dailyDirection === weeklyDirection ? 'Agree: daily and weekly signals align' : 'Conflict: daily and weekly signals diverge';
};
