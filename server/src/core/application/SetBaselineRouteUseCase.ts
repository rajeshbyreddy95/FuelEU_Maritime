import { injectable, inject } from 'inversify';
import { IRouteRepository } from '@core/ports/IRouteRepository';
import { Route } from '@core/domain/Route';
import { NotFoundError } from '@shared/errors';

@injectable()
export class SetBaselineRouteUseCase {
  constructor(
    @inject(Symbol.for('IRouteRepository'))
    private routeRepository: IRouteRepository
  ) {}

  async execute(routeId: string): Promise<Route> {
    const route = await this.routeRepository.findByRouteId(routeId);
    if (!route) {
      throw new NotFoundError(`Route ${routeId} not found`);
    }

    const currentBaseline = await this.routeRepository.findBaseline();
    if (currentBaseline && currentBaseline.id !== route.id) {
      currentBaseline.isBaseline = false;
      await this.routeRepository.update(currentBaseline);
    }

    route.isBaseline = true;
    return this.routeRepository.update(route);
  }
}
