export interface IPool {
  id: number;
  year: number;
  createdAt: Date;
}

export class Pool implements IPool {
  id: number;
  year: number;
  createdAt: Date;

  constructor(data: IPool) {
    this.id = data.id;
    this.year = data.year;
    this.createdAt = data.createdAt;
  }

  toPrimitive() {
    return {
      id: this.id,
      year: this.year,
      createdAt: this.createdAt,
    };
  }
}
