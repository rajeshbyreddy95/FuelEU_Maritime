import { injectable, inject } from 'inversify';
import { IRouteRepository } from '@core/ports/IRouteRepository';
import { Route } from '@core/domain/Route';

@injectable()
export class GetRoutesUseCase {
  constructor(
    @inject(Symbol.for('IRouteRepository'))
    private routeRepository: IRouteRepository
  ) {}

  async execute(): Promise<Route[]> {
    return this.routeRepository.findAll();
  }
}
