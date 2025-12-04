import { Route } from '../services/apiService';

const BASELINE_STORAGE_KEY = 'baselineRoute';

/**
 * Get the currently set baseline route from localStorage
 */
export const getBaselineRoute = (): Route | null => {
  try {
    const stored = localStorage.getItem(BASELINE_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (e) {
    console.error('Error reading baseline from localStorage:', e);
    return null;
  }
};

/**
 * Set the baseline route and store it in localStorage
 */
export const setBaselineRoute = (route: Route): void => {
  try {
    localStorage.setItem(BASELINE_STORAGE_KEY, JSON.stringify(route));
  } catch (e) {
    console.error('Error storing baseline in localStorage:', e);
  }
};

/**
 * Clear the baseline route
 */
export const clearBaselineRoute = (): void => {
  try {
    localStorage.removeItem(BASELINE_STORAGE_KEY);
  } catch (e) {
    console.error('Error clearing baseline from localStorage:', e);
  }
};

/**
 * Get baseline or throw error if not set
 */
export const getBaselineOrThrow = (): Route => {
  const baseline = getBaselineRoute();
  if (!baseline) {
    throw new Error('No baseline route has been set');
  }
  return baseline;
};
