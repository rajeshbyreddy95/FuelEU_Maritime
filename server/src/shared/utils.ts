import { TARGET_INTENSITY_GCO2E_PER_MJ, FUEL_ENERGY_CONVERSION } from './constants';

export function calculateComplianceBalance(
  actualIntensity: number,
  fuelConsumption: number
): number {
  const energy = fuelConsumption * FUEL_ENERGY_CONVERSION;
  return (TARGET_INTENSITY_GCO2E_PER_MJ - actualIntensity) * energy;
}

export function calculatePercentDifference(comparison: number, baseline: number): number {
  if (baseline === 0) return 0;
  return ((comparison / baseline) - 1) * 100;
}

export function isCompliant(intensity: number): boolean {
  return intensity < TARGET_INTENSITY_GCO2E_PER_MJ;
}

export function roundTo(value: number, decimals: number = 2): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}
