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
export declare class Route implements IRoute {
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
    constructor(data: IRoute);
    toPrimitive(): {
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
    };
}
//# sourceMappingURL=Route.d.ts.map