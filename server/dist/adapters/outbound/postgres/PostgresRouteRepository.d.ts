import { IRouteRepository } from '@core/ports/IRouteRepository';
import { Route } from '@core/domain/Route';
export declare class PostgresRouteRepository implements IRouteRepository {
    private mapRow;
    findAll(): Promise<Route[]>;
    findByRouteId(routeId: string): Promise<Route | null>;
    findBaseline(): Promise<Route | null>;
    save(route: Route): Promise<Route>;
    update(route: Route): Promise<Route>;
    delete(id: number): Promise<void>;
}
//# sourceMappingURL=PostgresRouteRepository.d.ts.map