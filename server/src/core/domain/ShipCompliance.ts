export interface IShipCompliance {
  id: number;
  shipId: string;
  year: number;
  cbGco2eq: number;
}

export class ShipCompliance implements IShipCompliance {
  id: number;
  shipId: string;
  year: number;
  cbGco2eq: number;

  constructor(data: IShipCompliance) {
    this.id = data.id;
    this.shipId = data.shipId;
    this.year = data.year;
    this.cbGco2eq = data.cbGco2eq;
  }

  toPrimitive() {
    return {
      id: this.id,
      shipId: this.shipId,
      year: this.year,
      cbGco2eq: this.cbGco2eq,
    };
  }
}
