export type Pair = 'EURUSD' | 'GBPAUD' | 'USDCHF';
export type DashboardMode = 'daily' | 'weekly';
export type DriverDirection = 1 | -1;
export type Signal = 'Strong Buy' | 'Buy Bias' | 'Neutral' | 'Sell Bias' | 'Strong Sell';

export type DriverInput = {
  key: string;
  label: string;
  category: string;
  zScore: number;
  weight: number;
  direction: DriverDirection;
  description: string;
};

export type PairNowcast = {
  pair: Pair;
  mode: DashboardMode;
  drivers: DriverInput[];
  lastUpdated: string;
  macroEvents: string[];
};

export type DriverContribution = DriverInput & {
  clampedZScore: number;
  contribution: number;
  impact: 'Bullish' | 'Bearish' | 'Neutral';
};

export type ScoredNowcast = PairNowcast & {
  rawScore: number;
  finalScore: number;
  probabilityUp: number;
  confidence: number;
  signal: Signal;
  regime: string;
  contributions: DriverContribution[];
  topPositiveDrivers: DriverContribution[];
  topNegativeDrivers: DriverContribution[];
  mainDriver: DriverContribution;
};

export type PairConfig = {
  pair: Pair;
  base: string;
  quote: string;
  positiveMeaning: string;
  negativeMeaning: string;
};
