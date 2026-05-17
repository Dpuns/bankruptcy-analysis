import type { PairNowcast } from '../types';

// Manual-first data source: update these normalized z-scores each morning.
// Future API integration should map vendor fields into this same PairNowcast[] shape
// after validation, winsorization, and z-score normalization to the -3..+3 range.
export const mockDailyInputs: PairNowcast[] = [
  {
    pair: 'EURUSD',
    mode: 'daily',
    lastUpdated: '07:00 London',
    macroEvents: ['US CPI flash estimates', 'ECB speakers', 'Eurozone gas storage update'],
    drivers: [
      { key: 'eurusd_rate_diff', label: 'ECB-Fed rate differential', category: 'Policy rates', zScore: 1.1, weight: 30, direction: 1, description: 'EUR front-end spread improved versus USD overnight.' },
      { key: 'eurusd_macro_surprise', label: 'Eurozone vs US macro surprise', category: 'Macro surprise', zScore: 0.7, weight: 20, direction: 1, description: 'Eurozone data momentum is modestly outperforming US surprises.' },
      { key: 'broad_usd_strength', label: 'Broad USD strength', category: 'USD beta', zScore: -0.8, weight: 15, direction: -1, description: 'Broad USD momentum is fading, supporting EURUSD.' },
      { key: 'europe_energy_stress', label: 'Europe energy stress', category: 'Energy stress', zScore: -0.3, weight: 10, direction: -1, description: 'Energy stress is below recent norms.' },
      { key: 'euro_peripheral_risk', label: 'Euro peripheral risk', category: 'Sovereign risk', zScore: 0.1, weight: 8, direction: -1, description: 'Peripheral spreads are stable with limited drag.' },
      { key: 'ecb_fed_tone', label: 'ECB vs Fed central bank tone', category: 'Central bank tone', zScore: 0.4, weight: 7, direction: 1, description: 'ECB tone is slightly firmer relative to the Fed.' },
      { key: 'global_risk_on', label: 'Global risk-on', category: 'Risk regime', zScore: 0.6, weight: 5, direction: 1, description: 'Risk appetite is constructive before London.' },
      { key: 'eurusd_momentum', label: 'EURUSD short-term momentum', category: 'Momentum', zScore: 0.9, weight: 3, direction: 1, description: 'Spot momentum is positive on the 1-day horizon.' },
      { key: 'eurusd_risk_reversal', label: 'EURUSD options risk reversal', category: 'Options', zScore: 0.4, weight: 1, direction: 1, description: 'Options skew shows mild EUR call demand.' },
      { key: 'cftc_eur_positioning', label: 'CFTC EUR positioning', category: 'Positioning', zScore: -0.2, weight: 1, direction: 1, description: 'Positioning is slightly less supportive but not dominant.' },
    ],
  },
  {
    pair: 'GBPAUD',
    mode: 'daily',
    lastUpdated: '07:00 London',
    macroEvents: ['UK CPI preview', 'China activity data', 'RBA minutes follow-through'],
    drivers: [
      { key: 'gbpaud_rate_diff', label: 'BoE-RBA rate differential', category: 'Policy rates', zScore: 0.1, weight: 25, direction: 1, description: 'Rate spread is little changed.' },
      { key: 'uk_macro_surprise', label: 'UK macro surprise', category: 'Macro surprise', zScore: -0.4, weight: 15, direction: 1, description: 'UK surprise data are mixed to soft.' },
      { key: 'uk_political_risk', label: 'UK political/fiscal risk', category: 'Political risk', zScore: 0.2, weight: 15, direction: -1, description: 'Fiscal headline risk is modestly higher.' },
      { key: 'china_growth_impulse', label: 'China/Australia growth impulse', category: 'China growth', zScore: 0.9, weight: 15, direction: -1, description: 'China growth impulse is AUD supportive.' },
      { key: 'iron_ore_impulse', label: 'Iron ore impulse', category: 'Commodities', zScore: 1.0, weight: 6, direction: -1, description: 'Iron ore strength supports AUD.' },
      { key: 'aud_commodity_impulse', label: 'AUD commodity impulse', category: 'Commodities', zScore: 0.8, weight: 4, direction: -1, description: 'Broader commodity impulse is AUD positive.' },
      { key: 'global_risk_on', label: 'Global risk-on', category: 'Risk regime', zScore: 0.7, weight: 8, direction: -1, description: 'Risk-on supports AUD beta.' },
      { key: 'gbp_options_skew', label: 'GBP options skew', category: 'Options', zScore: 0.2, weight: 3, direction: 1, description: 'Options skew is mildly GBP supportive.' },
      { key: 'aud_positioning', label: 'AUD positioning', category: 'Positioning', zScore: 0.4, weight: 3, direction: -1, description: 'AUD positioning is improving.' },
      { key: 'gbpaud_momentum', label: 'GBPAUD short-term momentum', category: 'Momentum', zScore: -0.6, weight: 6, direction: 1, description: 'Short-term momentum has turned lower.' },
    ],
  },
  {
    pair: 'USDCHF',
    mode: 'daily',
    lastUpdated: '07:00 London',
    macroEvents: ['US retail sales', 'SNB sight deposits', 'Global equity open'],
    drivers: [
      { key: 'usdchf_rate_diff', label: 'US-Swiss rate differential', category: 'Policy rates', zScore: 0.8, weight: 25, direction: 1, description: 'US-Swiss front-end spread remains USD supportive.' },
      { key: 'broad_usd_strength', label: 'Broad USD strength', category: 'USD beta', zScore: 0.5, weight: 20, direction: 1, description: 'Broad USD impulse remains positive.' },
      { key: 'us_macro_surprise', label: 'US macro surprise', category: 'Macro surprise', zScore: 0.3, weight: 15, direction: 1, description: 'US data surprise is modestly positive.' },
      { key: 'global_risk_on', label: 'Global risk-on', category: 'Risk regime', zScore: 0.9, weight: 15, direction: 1, description: 'Risk-on weakens CHF safe-haven demand.' },
      { key: 'chf_safe_haven_demand', label: 'CHF safe-haven demand', category: 'Safe haven', zScore: -0.4, weight: 15, direction: -1, description: 'CHF safe-haven demand is below trend.' },
      { key: 'snb_weak_chf_bias', label: 'SNB weak-CHF / intervention bias', category: 'Central bank tone', zScore: 0.2, weight: 5, direction: 1, description: 'SNB bias is mildly tolerant of CHF weakness.' },
      { key: 'eurchf_anchor', label: 'EURCHF anchor', category: 'Cross anchor', zScore: 0.5, weight: 3, direction: 1, description: 'EURCHF stability anchors CHF.' },
      { key: 'swiss_macro_surprise', label: 'Swiss macro surprise', category: 'Macro surprise', zScore: -0.1, weight: 1, direction: -1, description: 'Swiss surprise is slightly soft.' },
      { key: 'usdchf_momentum', label: 'USDCHF short-term momentum', category: 'Momentum', zScore: 0.7, weight: 1, direction: 1, description: 'Spot momentum is positive.' },
      { key: 'usdchf_funding_stress', label: 'USDCHF funding stress', category: 'Funding', zScore: 0.0, weight: 0, direction: -1, description: 'Funding stress is neutral.' },
    ],
  },
];
