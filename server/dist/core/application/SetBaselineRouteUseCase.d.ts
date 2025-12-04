import { IRouteRepository } from '@core/ports/IRouteRepository';
import { Route } from '@core/domain/Route';
export declare class SetBaselineRouteUseCase {
    private routeRepository;
    constructor(routeRepository: IRouteRepository);
    execute(routeId: string): Promise<Route>;
}
//# sourceMappingURL=SetBaselineRouteUseCase.d.ts.map