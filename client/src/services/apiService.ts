const API_BASE_URL = 'http://localhost:3001/api';

export interface Route {
  id: number;
  routeId: string;
  vesselType: string;
  fuelType: string;
  year: number;
  ghgIntensity: number;
  fuelConsumption: number;
  distance: number;
  totalEmissions: number;
  isBaseline: boolean;
}

export interface ComparisonRow {
  routeId: string;
  vesselType: string;
  fuelType: string;
  baselineIntensity: number;
  comparisonIntensity: number;
  percentDiff: number;
  compliant: boolean;
}

export interface ShipCompliance {
  id: number;
  shipId: string;
  year: number;
  cbGco2eq: number;
}

export interface BankEntry {
  id: number;
  shipId: string;
  year: number;
  amountGco2eq: number;
}

// Routes API
export const getRoutes = async (): Promise<Route[]> => {
  const res = await fetch(`${API_BASE_URL}/routes`);
  if (!res.ok) throw new Error('Failed to fetch routes');
  const data = await res.json();
  return data.data;
};

export const setBaseline = async (routeId: string): Promise<Route> => {
  const res = await fetch(`${API_BASE_URL}/routes/${routeId}/baseline`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error('Failed to set baseline');
  const data = await res.json();
  return data.data;
};

export const compareRoutes = async (): Promise<ComparisonRow[]> => {
  const res = await fetch(`${API_BASE_URL}/routes/comparison`);
  if (!res.ok) throw new Error('Failed to compare routes');
  const data = await res.json();
  return data.data;
};

// Compliance API
export const computeComplianceBalance = async (
  shipId: string,
  year: number,
  routeId: string
): Promise<ShipCompliance> => {
  const res = await fetch(`${API_BASE_URL}/compliance/cb`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ shipId, year, routeId }),
  });
  if (!res.ok) throw new Error('Failed to compute compliance balance');
  const data = await res.json();
  return data.data;
};

export const getAdjustedCB = async (shipId: string, year: number): Promise<{ adjustedCB: number }> => {
  const res = await fetch(`${API_BASE_URL}/compliance/adjusted-cb?shipId=${shipId}&year=${year}`);
  if (!res.ok) throw new Error('Failed to get adjusted CB');
  const data = await res.json();
  return data.data;
};

// Banking API
export const bankSurplus = async (shipId: string, year: number, amount: number): Promise<BankEntry> => {
  const res = await fetch(`${API_BASE_URL}/banking/surplus`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ shipId, year, amount }),
  });
  if (!res.ok) throw new Error('Failed to bank surplus');
  const data = await res.json();
  return data.data;
};

export const applyBanked = async (
  shipId: string,
  year: number,
  amount: number
): Promise<{ remaining: number }> => {
  const res = await fetch(`${API_BASE_URL}/banking/apply`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ shipId, year, amount }),
  });
  if (!res.ok) throw new Error('Failed to apply banked credits');
  const data = await res.json();
  return data.data;
};

// Pooling API
export interface PoolMember {
  shipId: string;
  cbBefore: number;
  cbAfter: number;
}

export const createPool = async (
  year: number,
  members: { shipId: string; cbBefore: number }[]
): Promise<{ poolId: number; members: PoolMember[] }> => {
  const res = await fetch(`${API_BASE_URL}/pools`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ year, members }),
  });
  if (!res.ok) throw new Error('Failed to create pool');
  const data = await res.json();
  return data.data;
};
