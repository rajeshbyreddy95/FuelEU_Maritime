export interface IPool {
    id: number;
    year: number;
    createdAt: Date;
}
export declare class Pool implements IPool {
    id: number;
    year: number;
    createdAt: Date;
    constructor(data: IPool);
    toPrimitive(): {
        id: number;
        year: number;
        createdAt: Date;
    };
}
//# sourceMappingURL=Pool.d.ts.map