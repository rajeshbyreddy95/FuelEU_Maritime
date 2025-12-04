export interface IShipCompliance {
    id: number;
    shipId: string;
    year: number;
    cbGco2eq: number;
}
export declare class ShipCompliance implements IShipCompliance {
    id: number;
    shipId: string;
    year: number;
    cbGco2eq: number;
    constructor(data: IShipCompliance);
    toPrimitive(): {
        id: number;
        shipId: string;
        year: number;
        cbGco2eq: number;
    };
}
//# sourceMappingURL=ShipCompliance.d.ts.map