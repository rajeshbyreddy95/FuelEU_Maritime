import { injectable, inject } from 'inversify';
import { IComplianceRepository } from '@core/ports/IComplianceRepository';
import { IRouteRepository } from '@core/ports/IRouteRepository';
import { ShipCompliance } from '@core/domain/ShipCompliance';
import { calculateComplianceBalance } from '@shared/utils';
import { NotFoundError } from '@shared/errors';

@injectable()
export class ComputeComplianceBalanceUseCase {
  constructor(
    @inject(Symbol.for('IComplianceRepository'))
    private complianceRepository: IComplianceRepository,
    @inject(Symbol.for('IRouteRepository'))
    private routeRepository: IRouteRepository
  ) {}

  async execute(shipId: string, year: number, routeId: string): Promise<ShipCompliance> {
    const route = await this.routeRepository.findByRouteId(routeId);
    if (!route) {
      throw new NotFoundError(`Route ${routeId} not found`);
    }

    const cb = calculateComplianceBalance(route.ghgIntensity, route.fuelConsumption);

    let compliance = await this.complianceRepository.findByShipAndYear(shipId, year);
    if (!compliance) {
      compliance = new ShipCompliance({ id: 0, shipId, year, cbGco2eq: cb });
      return this.complianceRepository.save(compliance);
    }

    compliance.cbGco2eq = cb;
    return this.complianceRepository.update(compliance);
  }
}
