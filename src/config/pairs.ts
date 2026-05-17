import type { PairConfig } from '../types';

export const pairs: PairConfig[] = [
  {
    pair: 'EURUSD',
    base: 'EUR',
    quote: 'USD',
    positiveMeaning: 'EUR strength versus USD; buy EURUSD.',
    negativeMeaning: 'USD strength versus EUR; sell EURUSD.',
  },
  {
    pair: 'GBPAUD',
    base: 'GBP',
    quote: 'AUD',
    positiveMeaning: 'GBP strength versus AUD; buy GBPAUD.',
    negativeMeaning: 'AUD strength versus GBP; sell GBPAUD.',
  },
  {
    pair: 'USDCHF',
    base: 'USD',
    quote: 'CHF',
    positiveMeaning: 'USD strength versus CHF; buy USDCHF.',
    negativeMeaning: 'CHF strength versus USD; sell USDCHF.',
  },
];

export const pairOrder = pairs.map(({ pair }) => pair);
