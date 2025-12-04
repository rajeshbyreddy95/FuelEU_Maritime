import { injectable, inject } from 'inversify';
import { IRouteRepository } from '@core/ports/IRouteRepository';
import { calculatePercentDifference, isCompliant } from '@shared/utils';
import { NotFoundError } from '@shared/errors';

interface ComparisonRow {
  routeId: string;
  vesselType: string;
  fuelType: string;
  baselineIntensity: number;
  comparisonIntensity: number;
  percentDiff: number;
  compliant: boolean;
}

@injectable()
export class CompareRoutesUseCase {
  constructor(
    @inject(Symbol.for('IRouteRepository'))
    private routeRepository: IRouteRepository
  ) {}

  async execute(): Promise<ComparisonRow[]> {
    const baseline = await this.routeRepository.findBaseline();
    if (!baseline) {
      throw new NotFoundError('No baseline route set');
    }

    const allRoutes = await this.routeRepository.findAll();
    const otherRoutes = allRoutes.filter((r) => r.id !== baseline.id);

    return otherRoutes.map((route) => ({
      routeId: route.routeId,
      vesselType: route.vesselType,
      fuelType: route.fuelType,
      baselineIntensity: baseline.ghgIntensity,
      comparisonIntensity: route.ghgIntensity,
      percentDiff: calculatePercentDifference(route.ghgIntensity, baseline.ghgIntensity),
      compliant: isCompliant(route.ghgIntensity),
    }));
  }
}
