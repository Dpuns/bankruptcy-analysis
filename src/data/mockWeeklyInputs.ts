import type { PairNowcast } from '../types';

// Weekly sample data uses the same schema as daily data but represents 5-trading-day
// z-score changes, trend persistence, and weekly positioning. API adapters can emit
// this array from economic calendars, rates curves, market data, and positioning feeds.
export const mockWeeklyInputs: PairNowcast[] = [
  {
    pair: 'EURUSD',
    mode: 'weekly',
    lastUpdated: 'Monday 07:00 London',
    macroEvents: ['FOMC minutes', 'Eurozone PMIs', 'US PCE inflation', 'ECB speakers'],
    drivers: [
      { key: 'eurusd_rate_diff', label: 'ECB-Fed rate differential', category: 'Policy rates', zScore: 1.4, weight: 34, direction: 1, description: 'Five-day rates trend has moved in EUR favor.' },
      { key: 'eurusd_macro_surprise', label: 'Eurozone vs US macro surprise', category: 'Macro surprise', zScore: 0.9, weight: 23, direction: 1, description: 'Weekly macro surprise trend favors the Eurozone.' },
      { key: 'broad_usd_strength', label: 'Broad USD strength', category: 'USD beta', zScore: -0.4, weight: 12, direction: -1, description: 'Weekly USD trend is softer.' },
      { key: 'europe_energy_stress', label: 'Europe energy stress', category: 'Energy stress', zScore: 0.1, weight: 8, direction: -1, description: 'Energy stress is contained.' },
      { key: 'euro_peripheral_risk', label: 'Euro peripheral risk', category: 'Sovereign risk', zScore: 0.0, weight: 7, direction: -1, description: 'Peripheral risk is neutral.' },
      { key: 'ecb_fed_tone', label: 'ECB vs Fed central bank tone', category: 'Central bank tone', zScore: 0.6, weight: 8, direction: 1, description: 'Central bank tone favors EUR modestly.' },
      { key: 'global_risk_on', label: 'Global risk-on', category: 'Risk regime', zScore: 0.3, weight: 3, direction: 1, description: 'Regime persistence is mildly risk-on.' },
      { key: 'eurusd_momentum', label: 'EURUSD weekly momentum', category: 'Momentum', zScore: 0.5, weight: 2, direction: 1, description: 'Weekly momentum is positive.' },
      { key: 'eurusd_risk_reversal', label: 'EURUSD options risk reversal', category: 'Options', zScore: 0.4, weight: 1, direction: 1, description: 'Options skew confirms modest EUR call demand.' },
      { key: 'cftc_eur_positioning', label: 'CFTC EUR positioning', category: 'Positioning', zScore: 0.7, weight: 2, direction: 1, description: 'Weekly positioning trend supports EUR.' },
    ],
  },
  {
    pair: 'GBPAUD',
    mode: 'weekly',
    lastUpdated: 'Monday 07:00 London',
    macroEvents: ['UK CPI and wages', 'China PMIs', 'Australian labor data', 'RBA communication'],
    drivers: [
      { key: 'gbpaud_rate_diff', label: 'BoE-RBA rate differential', category: 'Policy rates', zScore: -0.2, weight: 28, direction: 1, description: 'Weekly rates trend is slightly AUD favorable.' },
      { key: 'uk_macro_surprise', label: 'UK macro surprise', category: 'Macro surprise', zScore: -0.6, weight: 18, direction: 1, description: 'UK data trend is soft.' },
      { key: 'uk_political_risk', label: 'UK political/fiscal risk', category: 'Political risk', zScore: 0.3, weight: 13, direction: -1, description: 'Fiscal risk premium is modestly higher.' },
      { key: 'china_growth_impulse', label: 'China/Australia growth impulse', category: 'China growth', zScore: 1.2, weight: 17, direction: -1, description: 'China growth impulse remains AUD supportive.' },
      { key: 'iron_ore_impulse', label: 'Iron ore impulse', category: 'Commodities', zScore: 1.1, weight: 6, direction: -1, description: 'Iron ore trend is firm.' },
      { key: 'aud_commodity_impulse', label: 'AUD commodity impulse', category: 'Commodities', zScore: 0.9, weight: 4, direction: -1, description: 'Commodity basket supports AUD.' },
      { key: 'global_risk_on', label: 'Global risk-on', category: 'Risk regime', zScore: 0.5, weight: 5, direction: -1, description: 'Risk regime persistence favors AUD.' },
      { key: 'gbp_options_skew', label: 'GBP options skew', category: 'Options', zScore: -0.1, weight: 2, direction: 1, description: 'Options skew offers little GBP support.' },
      { key: 'aud_positioning', label: 'AUD positioning', category: 'Positioning', zScore: 0.7, weight: 5, direction: -1, description: 'Weekly positioning favors AUD.' },
      { key: 'gbpaud_momentum', label: 'GBPAUD weekly momentum', category: 'Momentum', zScore: -0.7, weight: 2, direction: 1, description: 'Weekly trend is lower.' },
    ],
  },
  {
    pair: 'USDCHF',
    mode: 'weekly',
    lastUpdated: 'Monday 07:00 London',
    macroEvents: ['US payrolls', 'US ISM', 'Swiss CPI', 'SNB commentary', 'Global risk assets'],
    drivers: [
      { key: 'usdchf_rate_diff', label: 'US-Swiss rate differential', category: 'Policy rates', zScore: 0.6, weight: 28, direction: 1, description: 'Rate differential trend remains USD supportive.' },
      { key: 'broad_usd_strength', label: 'Broad USD strength', category: 'USD beta', zScore: 0.2, weight: 18, direction: 1, description: 'Weekly USD trend is modestly positive.' },
      { key: 'us_macro_surprise', label: 'US macro surprise', category: 'Macro surprise', zScore: 0.0, weight: 16, direction: 1, description: 'US surprise trend is neutral.' },
      { key: 'global_risk_on', label: 'Global risk-on', category: 'Risk regime', zScore: -0.2, weight: 13, direction: 1, description: 'Weekly risk tone is slightly cautious.' },
      { key: 'chf_safe_haven_demand', label: 'CHF safe-haven demand', category: 'Safe haven', zScore: 0.5, weight: 15, direction: -1, description: 'CHF demand has risen on the week.' },
      { key: 'snb_weak_chf_bias', label: 'SNB weak-CHF / intervention bias', category: 'Central bank tone', zScore: 0.3, weight: 5, direction: 1, description: 'SNB communication is mildly USDCHF supportive.' },
      { key: 'eurchf_anchor', label: 'EURCHF anchor', category: 'Cross anchor', zScore: 0.2, weight: 3, direction: 1, description: 'EURCHF remains a modest anchor.' },
      { key: 'swiss_macro_surprise', label: 'Swiss macro surprise', category: 'Macro surprise', zScore: 0.2, weight: 1, direction: -1, description: 'Swiss data are marginally CHF supportive.' },
      { key: 'usdchf_momentum', label: 'USDCHF weekly momentum', category: 'Momentum', zScore: 0.2, weight: 1, direction: 1, description: 'Weekly momentum is mildly positive.' },
      { key: 'usdchf_funding_stress', label: 'USDCHF funding stress', category: 'Funding', zScore: 0.0, weight: 0, direction: -1, description: 'Funding stress is neutral.' },
    ],
  },
];
