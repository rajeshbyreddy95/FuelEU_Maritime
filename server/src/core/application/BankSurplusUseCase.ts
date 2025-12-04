import { injectable, inject } from 'inversify';
import { IBankingRepository } from '@core/ports/IBankingRepository';
import { IComplianceRepository } from '@core/ports/IComplianceRepository';
import { BankEntry } from '@core/domain/BankEntry';
import { ValidationError, NotFoundError } from '@shared/errors';
import { MIN_BANKABLE_CB } from '@shared/constants';

@injectable()
export class BankSurplusUseCase {
  constructor(
    @inject(Symbol.for('IBankingRepository'))
    private bankingRepository: IBankingRepository,
    @inject(Symbol.for('IComplianceRepository'))
    private complianceRepository: IComplianceRepository
  ) {}

  async execute(shipId: string, year: number, amount: number): Promise<BankEntry> {
    const compliance = await this.complianceRepository.findByShipAndYear(shipId, year);
    if (!compliance) {
      throw new NotFoundError(`No compliance record for ${shipId} in ${year}`);
    }

    if (amount <= MIN_BANKABLE_CB) {
      throw new ValidationError(`Amount must be greater than ${MIN_BANKABLE_CB}`);
    }

    if (amount > compliance.cbGco2eq) {
      throw new ValidationError(`Cannot bank more than available CB of ${compliance.cbGco2eq}`);
    }

    const existing = await this.bankingRepository.findByShipAndYear(shipId, year);
    if (existing) {
      existing.amountGco2eq += amount;
      return this.bankingRepository.update(existing);
    }

    const entry = new BankEntry({
      id: 0,
      shipId,
      year,
      amountGco2eq: amount,
    });

    return this.bankingRepository.save(entry);
  }
}
