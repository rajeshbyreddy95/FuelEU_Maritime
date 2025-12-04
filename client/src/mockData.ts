/**
 * Mock data for FuelEU Maritime Dashboard
 * Represents sample shipping routes and compliance data
 */

export interface Route {
  id: string;
  routeId: string;
  vesselType: string;
  fuelType: string;
  year: number;
  ghgIntensity: number; // gCO₂e/MJ
  fuelConsumption: number; // t
  distance: number; // km
  totalEmissions: number; // t
  isBaseline: boolean;
}

export interface ComplianceRecord {
  shipId: string;
  year: number;
  cbGco2eq: number; // Compliance Balance in gCO₂e
  status: 'compliant' | 'deficit';
}

export interface BankEntry {
  shipId: string;
  year: number;
  amountGco2eq: number;
  remainingAmount: number;
}

export interface PoolMember {
  shipId: string;
  cbBefore: number;
  cbAfter: number;
}

export interface Pool {
  poolId: string;
  year: number;
  members: PoolMember[];
  totalCBBefore: number;
  totalCBAfter: number;
}

// Target intensity per FuelEU Maritime Regulation 2023/1805
export const TARGET_INTENSITY = 89.3368; // gCO₂e/MJ (2% below 91.16)
export const FUEL_ENERGY_CONVERSION = 41000; // MJ/t

/**
 * Mock Routes Data
 * Represents 5 sample shipping routes with varying GHG intensities
 */
export const MOCK_ROUTES: Route[] = [
  {
    id: '1',
    routeId: 'ROUTE-001',
    vesselType: 'Container Ship',
    fuelType: 'Heavy Fuel Oil',
    year: 2024,
    ghgIntensity: 95.5,
    fuelConsumption: 5000,
    distance: 12000,
    totalEmissions: 4500,
    isBaseline: true,
  },
  {
    id: '2',
    routeId: 'ROUTE-002',
    vesselType: 'Bulk Carrier',
    fuelType: 'Liquefied Natural Gas',
    year: 2024,
    ghgIntensity: 88.0,
    fuelConsumption: 4800,
    distance: 11500,
    totalEmissions: 4200,
    isBaseline: false,
  },
  {
    id: '3',
    routeId: 'ROUTE-003',
    vesselType: 'Tanker',
    fuelType: 'Marine Gas Oil',
    year: 2024,
    ghgIntensity: 93.5,
    fuelConsumption: 5100,
    distance: 12500,
    totalEmissions: 4700,
    isBaseline: false,
  },
  {
    id: '4',
    routeId: 'ROUTE-004',
    vesselType: 'RoRo Ship',
    fuelType: 'Heavy Fuel Oil',
    year: 2025,
    ghgIntensity: 89.2,
    fuelConsumption: 4900,
    distance: 11800,
    totalEmissions: 4300,
    isBaseline: false,
  },
  {
    id: '5',
    routeId: 'ROUTE-005',
    vesselType: 'Container Ship',
    fuelType: 'Liquefied Natural Gas',
    year: 2025,
    ghgIntensity: 90.5,
    fuelConsumption: 4950,
    distance: 11900,
    totalEmissions: 4400,
    isBaseline: false,
  },
];

/**
 * Mock Compliance Records
 * Shows compliance balance for different ships
 */
export const MOCK_COMPLIANCE: ComplianceRecord[] = [
  {
    shipId: 'SHIP-001',
    year: 2024,
    cbGco2eq: 28500,
    status: 'compliant',
  },
  {
    shipId: 'SHIP-002',
    year: 2024,
    cbGco2eq: -15000,
    status: 'deficit',
  },
  {
    shipId: 'SHIP-003',
    year: 2024,
    cbGco2eq: 45200,
    status: 'compliant',
  },
];

/**
 * Mock Banking Records
 * Shows banked surplus CB from previous years
 */
export const MOCK_BANKING: BankEntry[] = [
  {
    shipId: 'SHIP-001',
    year: 2023,
    amountGco2eq: 18000,
    remainingAmount: 15500,
  },
  {
    shipId: 'SHIP-003',
    year: 2022,
    amountGco2eq: 25000,
    remainingAmount: 22000,
  },
];

/**
 * Mock Pooling Data
 * Shows example compliance pool with members
 */
export const MOCK_POOL: Pool = {
  poolId: 'POOL-2024-001',
  year: 2024,
  members: [
    {
      shipId: 'SHIP-001',
      cbBefore: 28500,
      cbAfter: 23500,
    },
    {
      shipId: 'SHIP-002',
      cbBefore: -15000,
      cbAfter: 0,
    },
    {
      shipId: 'SHIP-003',
      cbBefore: 45200,
      cbAfter: 40200,
    },
  ],
  totalCBBefore: 58700,
  totalCBAfter: 63700,
};

/**
 * Utility functions for calculations
 */

export const calculateComplianceBalance = (
  ghgIntensity: number,
  fuelConsumption: number // in tonnes
): number => {
  const energyMJ = fuelConsumption * FUEL_ENERGY_CONVERSION;
  return (TARGET_INTENSITY - ghgIntensity) * energyMJ;
};

export const calculatePercentDifference = (current: number, baseline: number): number => {
  if (baseline === 0) return 0;
  return ((current / baseline) - 1) * 100;
};

export const isCompliant = (ghgIntensity: number): boolean => {
  return ghgIntensity <= TARGET_INTENSITY;
};

export const getRouteComparisons = (
  baseline: Route,
  routes: Route[]
): Array<Route & { percentDiff: number; compliant: boolean }> => {
  return routes.map((route) => ({
    ...route,
    percentDiff: calculatePercentDifference(route.ghgIntensity, baseline.ghgIntensity),
    compliant: isCompliant(route.ghgIntensity),
  }));
};
