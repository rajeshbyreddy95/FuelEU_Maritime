import { IRouteRepository } from '@core/ports/IRouteRepository';
import { Route } from '@core/domain/Route';
export declare class GetRoutesUseCase {
    private routeRepository;
    constructor(routeRepository: IRouteRepository);
    execute(): Promise<Route[]>;
}
//# sourceMappingURL=GetRoutesUseCase.d.ts.map