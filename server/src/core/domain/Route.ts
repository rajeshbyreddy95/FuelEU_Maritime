export interface IRoute {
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

export class Route implements IRoute {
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

  constructor(data: IRoute) {
    this.id = data.id;
    this.routeId = data.routeId;
    this.vesselType = data.vesselType;
    this.fuelType = data.fuelType;
    this.year = data.year;
    this.ghgIntensity = data.ghgIntensity;
    this.fuelConsumption = data.fuelConsumption;
    this.distance = data.distance;
    this.totalEmissions = data.totalEmissions;
    this.isBaseline = data.isBaseline;
  }

  toPrimitive() {
    return {
      id: this.id,
      routeId: this.routeId,
      vesselType: this.vesselType,
      fuelType: this.fuelType,
      year: this.year,
      ghgIntensity: this.ghgIntensity,
      fuelConsumption: this.fuelConsumption,
      distance: this.distance,
      totalEmissions: this.totalEmissions,
      isBaseline: this.isBaseline,
    };
  }
}
