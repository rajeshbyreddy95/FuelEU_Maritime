export interface IPoolMember {
  id: number;
  poolId: number;
  shipId: string;
  cbBefore: number;
  cbAfter: number;
}

export class PoolMember implements IPoolMember {
  id: number;
  poolId: number;
  shipId: string;
  cbBefore: number;
  cbAfter: number;

  constructor(data: IPoolMember) {
    this.id = data.id;
    this.poolId = data.poolId;
    this.shipId = data.shipId;
    this.cbBefore = data.cbBefore;
    this.cbAfter = data.cbAfter;
  }

  toPrimitive() {
    return {
      id: this.id,
      poolId: this.poolId,
      shipId: this.shipId,
      cbBefore: this.cbBefore,
      cbAfter: this.cbAfter,
    };
  }
}
