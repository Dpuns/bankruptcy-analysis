import type { DriverContribution, Pair, PairNowcast, ScoredNowcast, Signal } from '../types';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const sigmoid = (value: number) => 1 / (1 + Math.exp(-value));

export const formatSigned = (value: number, decimals = 0) => `${value > 0 ? '+' : ''}${value.toFixed(decimals)}`;

export const getSignal = (score: number): Signal => {
  if (score >= 55) return 'Strong Buy';
  if (score >= 25) return 'Buy Bias';
  if (score <= -55) return 'Strong Sell';
  if (score <= -25) return 'Sell Bias';
  return 'Neutral';
};

export const getSignalClasses = (signal: Signal) => {
  if (signal.includes('Buy')) return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
  if (signal.includes('Sell')) return 'bg-rose-50 text-rose-700 ring-rose-200';
  return 'bg-amber-50 text-amber-700 ring-amber-200';
};

const getDriver = (contributions: DriverContribution[], key: string) =>
  contributions.find((driver) => driver.key === key);

const categoryMagnitude = (contributions: DriverContribution[], categories: string[]) =>
  contributions
    .filter((driver) => categories.includes(driver.category))
    .reduce((sum, driver) => sum + Math.abs(driver.contribution), 0);

export const inferRegime = (pair: Pair, contributions: DriverContribution[]) => {
  const largestDriver = [...contributions].sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution))[0];
  const risk = getDriver(contributions, 'global_risk_on');
  const creditStress = getDriver(contributions, 'euro_peripheral_risk') ?? getDriver(contributions, 'usdchf_funding_stress');

  if (pair === 'GBPAUD') {
    const commodityChina = categoryMagnitude(contributions, ['China growth', 'Commodities']);
    if (commodityChina >= Math.abs(largestDriver.contribution) * 0.9) return 'Commodity/China regime';
  }

  if (pair === 'USDCHF') {
    const safeHaven = getDriver(contributions, 'chf_safe_haven_demand');
    if (safeHaven && Math.abs(safeHaven.contribution) >= Math.abs(largestDriver.contribution) * 0.75) return 'Safe-haven regime';
  }

  if (largestDriver?.category === 'Policy rates') return 'Policy divergence';
  if (risk && risk.zScore > 0 && (!creditStress || creditStress.zScore <= 0.5)) return 'Risk-on';
  if (risk && risk.zScore < 0 && creditStress && creditStress.zScore > 0) return 'Risk-off';
  return risk && risk.zScore >= 0 ? 'Risk-on' : 'Balanced regime';
};

export const scoreNowcast = (nowcast: PairNowcast): ScoredNowcast => {
  const contributions = nowcast.drivers.map<DriverContribution>((driver) => {
    const clampedZScore = clamp(driver.zScore, -3, 3);
    const contribution = clampedZScore * driver.weight * driver.direction;
    return {
      ...driver,
      clampedZScore,
      contribution,
      impact: contribution > 0.1 ? 'Bullish' : contribution < -0.1 ? 'Bearish' : 'Neutral',
    };
  });

  const rawScore = contributions.reduce((sum, driver) => sum + driver.contribution, 0);
  const finalScore = clamp(rawScore, -100, 100);
  const probabilityUp = sigmoid(finalScore / 22) * 100;
  const confidence = Math.abs(probabilityUp - 50) * 2;
  const sortedByContribution = [...contributions].sort((a, b) => b.contribution - a.contribution);
  const mainDriver = [...contributions].sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution))[0];

  return {
    ...nowcast,
    rawScore,
    finalScore,
    probabilityUp,
    confidence,
    signal: getSignal(finalScore),
    regime: inferRegime(nowcast.pair, contributions),
    contributions,
    topPositiveDrivers: sortedByContribution.filter((driver) => driver.contribution > 0).slice(0, 3),
    topNegativeDrivers: sortedByContribution.filter((driver) => driver.contribution < 0).slice(-3).reverse(),
    mainDriver,
  };
};

export const scoreNowcasts = (nowcasts: PairNowcast[]) => nowcasts.map(scoreNowcast);
