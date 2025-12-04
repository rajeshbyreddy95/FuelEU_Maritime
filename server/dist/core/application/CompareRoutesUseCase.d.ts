import { IRouteRepository } from '@core/ports/IRouteRepository';
interface ComparisonRow {
    routeId: string;
    vesselType: string;
    fuelType: string;
    baselineIntensity: number;
    comparisonIntensity: number;
    percentDiff: number;
    compliant: boolean;
}
export declare class CompareRoutesUseCase {
    private routeRepository;
    constructor(routeRepository: IRouteRepository);
    execute(): Promise<ComparisonRow[]>;
}
export {};
//# sourceMappingURL=CompareRoutesUseCase.d.ts.map