import type { DashboardMode, DriverInput, Pair } from '../types';

type DriverTemplate = Omit<DriverInput, 'zScore'>;
type DriverConfig = Record<Pair, DriverTemplate[]>;

export const driverConfig: DriverConfig = {
  EURUSD: [
    { key: 'eurusd_rate_diff', label: 'ECB-Fed rate differential', category: 'Policy rates', weight: 30, direction: 1, description: 'Front-end rate spread and repricing in favor of EUR versus USD.' },
    { key: 'eurusd_macro_surprise', label: 'Eurozone vs US macro surprise', category: 'Macro surprise', weight: 20, direction: 1, description: 'Relative data surprise momentum for Eurozone against the US.' },
    { key: 'broad_usd_strength', label: 'Broad USD strength', category: 'USD beta', weight: 15, direction: -1, description: 'DXY-style USD impulse; stronger USD weighs on EURUSD.' },
    { key: 'europe_energy_stress', label: 'Europe energy stress', category: 'Energy stress', weight: 10, direction: -1, description: 'Higher gas or power stress is a EUR headwind.' },
    { key: 'euro_peripheral_risk', label: 'Euro peripheral risk', category: 'Sovereign risk', weight: 8, direction: -1, description: 'Wider peripheral spreads weigh on EUR risk appetite.' },
    { key: 'ecb_fed_tone', label: 'ECB vs Fed central bank tone', category: 'Central bank tone', weight: 7, direction: 1, description: 'Relative policy communication balance.' },
    { key: 'global_risk_on', label: 'Global risk-on', category: 'Risk regime', weight: 5, direction: 1, description: 'Constructive risk appetite can reduce USD safe-haven support.' },
    { key: 'eurusd_momentum', label: 'EURUSD short-term momentum', category: 'Momentum', weight: 3, direction: 1, description: 'Spot momentum and trend-following pressure.' },
    { key: 'eurusd_risk_reversal', label: 'EURUSD options risk reversal', category: 'Options', weight: 1, direction: 1, description: 'Options skew demand for EUR calls versus puts.' },
    { key: 'cftc_eur_positioning', label: 'CFTC EUR positioning', category: 'Positioning', weight: 1, direction: 1, description: 'Weekly speculative positioning impulse.' },
  ],
  GBPAUD: [
    { key: 'gbpaud_rate_diff', label: 'BoE-RBA rate differential', category: 'Policy rates', weight: 25, direction: 1, description: 'Front-end rate spread and repricing in favor of GBP versus AUD.' },
    { key: 'uk_macro_surprise', label: 'UK macro surprise', category: 'Macro surprise', weight: 15, direction: 1, description: 'UK data surprise momentum.' },
    { key: 'uk_political_risk', label: 'UK political/fiscal risk', category: 'Political risk', weight: 15, direction: -1, description: 'Higher UK fiscal or political stress weighs on GBP.' },
    { key: 'china_growth_impulse', label: 'China/Australia growth impulse', category: 'China growth', weight: 15, direction: -1, description: 'Stronger China impulse supports AUD and weighs on GBPAUD.' },
    { key: 'iron_ore_impulse', label: 'Iron ore impulse', category: 'Commodities', weight: 6, direction: -1, description: 'Iron ore strength supports AUD.' },
    { key: 'aud_commodity_impulse', label: 'AUD commodity impulse', category: 'Commodities', weight: 4, direction: -1, description: 'Commodity basket strength supports AUD.' },
    { key: 'global_risk_on', label: 'Global risk-on', category: 'Risk regime', weight: 8, direction: -1, description: 'Risk-on usually supports high-beta AUD.' },
    { key: 'gbp_options_skew', label: 'GBP options skew', category: 'Options', weight: 3, direction: 1, description: 'GBP call demand versus AUD.' },
    { key: 'aud_positioning', label: 'AUD positioning', category: 'Positioning', weight: 3, direction: -1, description: 'AUD positioning impulse; stronger AUD demand weighs on GBPAUD.' },
    { key: 'gbpaud_momentum', label: 'GBPAUD short-term momentum', category: 'Momentum', weight: 6, direction: 1, description: 'Spot momentum and trend-following pressure.' },
  ],
  USDCHF: [
    { key: 'usdchf_rate_diff', label: 'US-Swiss rate differential', category: 'Policy rates', weight: 25, direction: 1, description: 'Front-end rate spread and repricing in favor of USD versus CHF.' },
    { key: 'broad_usd_strength', label: 'Broad USD strength', category: 'USD beta', weight: 20, direction: 1, description: 'DXY-style USD impulse; stronger USD supports USDCHF.' },
    { key: 'us_macro_surprise', label: 'US macro surprise', category: 'Macro surprise', weight: 15, direction: 1, description: 'US data surprise momentum.' },
    { key: 'global_risk_on', label: 'Global risk-on', category: 'Risk regime', weight: 15, direction: 1, description: 'Risk-on weakens CHF safe-haven demand and supports USDCHF.' },
    { key: 'chf_safe_haven_demand', label: 'CHF safe-haven demand', category: 'Safe haven', weight: 15, direction: -1, description: 'Higher CHF safe-haven demand weighs on USDCHF.' },
    { key: 'snb_weak_chf_bias', label: 'SNB weak-CHF / intervention bias', category: 'Central bank tone', weight: 5, direction: 1, description: 'SNB tolerance for CHF weakness supports USDCHF.' },
    { key: 'eurchf_anchor', label: 'EURCHF anchor', category: 'Cross anchor', weight: 3, direction: 1, description: 'EURCHF stability can reduce CHF strength pressure.' },
    { key: 'swiss_macro_surprise', label: 'Swiss macro surprise', category: 'Macro surprise', weight: 1, direction: -1, description: 'Swiss data strength can support CHF.' },
    { key: 'usdchf_momentum', label: 'USDCHF short-term momentum', category: 'Momentum', weight: 1, direction: 1, description: 'Spot momentum and trend-following pressure.' },
    { key: 'usdchf_funding_stress', label: 'USDCHF funding stress', category: 'Funding', weight: 0, direction: -1, description: 'Funding stress can distort spot signals; monitored as a risk flag.' },
  ],
};

export const modeGuidance: Record<DashboardMode, string> = {
  daily: 'Daily model emphasizes 1-day data surprises, latest risk regime changes, headlines, and short-term momentum.',
  weekly: 'Weekly model emphasizes 5-day macro trends, rate differential trend, weekly positioning, and regime persistence.',
};

export const apiIntegrationNote =
  'Replace mock input arrays with API-normalized z-score feeds while preserving DriverInput shape: key, zScore, weight, direction, and description.';
