export interface IBankEntry {
    id: number;
    shipId: string;
    year: number;
    amountGco2eq: number;
}
export declare class BankEntry implements IBankEntry {
    id: number;
    shipId: string;
    year: number;
    amountGco2eq: number;
    constructor(data: IBankEntry);
    toPrimitive(): {
        id: number;
        shipId: string;
        year: number;
        amountGco2eq: number;
    };
}
//# sourceMappingURL=BankEntry.d.ts.map