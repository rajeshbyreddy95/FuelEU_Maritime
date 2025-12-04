import { Route } from '../domain/Route';
export interface IRouteRepository {
    findAll(): Promise<Route[]>;
    findByRouteId(routeId: string): Promise<Route | null>;
    findBaseline(): Promise<Route | null>;
    save(route: Route): Promise<Route>;
    update(route: Route): Promise<Route>;
    delete(id: number): Promise<void>;
}
//# sourceMappingURL=IRouteRepository.d.ts.map