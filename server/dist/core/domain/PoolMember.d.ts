export interface IPoolMember {
    id: number;
    poolId: number;
    shipId: string;
    cbBefore: number;
    cbAfter: number;
}
export declare class PoolMember implements IPoolMember {
    id: number;
    poolId: number;
    shipId: string;
    cbBefore: number;
    cbAfter: number;
    constructor(data: IPoolMember);
    toPrimitive(): {
        id: number;
        poolId: number;
        shipId: string;
        cbBefore: number;
        cbAfter: number;
    };
}
//# sourceMappingURL=PoolMember.d.ts.map