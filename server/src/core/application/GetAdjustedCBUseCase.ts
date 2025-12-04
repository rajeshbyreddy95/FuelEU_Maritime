import { injectable, inject } from 'inversify';
import { IComplianceRepository } from '@core/ports/IComplianceRepository';
import { IBankingRepository } from '@core/ports/IBankingRepository';
import { NotFoundError } from '@shared/errors';

interface AdjustedCBResult {
  cbBefore: number;
  bankedApplied: number;
  poolAdjustments: number;
  cbAfter: number;
}

@injectable()
export class GetAdjustedCBUseCase {
  constructor(
    @inject(Symbol.for('IComplianceRepository'))
    private complianceRepository: IComplianceRepository,
    @inject(Symbol.for('IBankingRepository'))
    private bankingRepository: IBankingRepository
  ) {}

  async execute(shipId: string, year: number): Promise<AdjustedCBResult> {
    const compliance = await this.complianceRepository.findByShipAndYear(shipId, year);
    if (!compliance) {
      throw new NotFoundError(`No compliance record for ${shipId} in ${year}`);
    }

    const bankedAvailable = await this.bankingRepository.findAvailableByShip(shipId);
    const bankedApplied = Math.min(Math.abs(Math.min(0, compliance.cbGco2eq)), bankedAvailable);

    return {
      cbBefore: compliance.cbGco2eq,
      bankedApplied,
      poolAdjustments: 0, // Will be updated by pooling logic
      cbAfter: compliance.cbGco2eq + bankedApplied,
    };
  }
}
