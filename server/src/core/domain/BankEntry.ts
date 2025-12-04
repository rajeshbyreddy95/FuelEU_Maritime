export interface IBankEntry {
  id: number;
  shipId: string;
  year: number;
  amountGco2eq: number;
}

export class BankEntry implements IBankEntry {
  id: number;
  shipId: string;
  year: number;
  amountGco2eq: number;

  constructor(data: IBankEntry) {
    this.id = data.id;
    this.shipId = data.shipId;
    this.year = data.year;
    this.amountGco2eq = data.amountGco2eq;
  }

  toPrimitive() {
    return {
      id: this.id,
      shipId: this.shipId,
      year: this.year,
      amountGco2eq: this.amountGco2eq,
    };
  }
}
