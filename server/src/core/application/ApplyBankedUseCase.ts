import { injectable, inject } from 'inversify';
import { IBankingRepository } from '@core/ports/IBankingRepository';
import { ValidationError, NotFoundError } from '@shared/errors';

@injectable()
export class ApplyBankedUseCase {
  constructor(
    @inject(Symbol.for('IBankingRepository'))
    private bankingRepository: IBankingRepository
  ) {}

  async execute(shipId: string, year: number, amount: number): Promise<{ remaining: number }> {
    const available = await this.bankingRepository.findAvailableByShip(shipId);

    if (amount > available) {
      throw new ValidationError(`Cannot apply more than available banked amount of ${available}`);
    }

    const bankEntry = await this.bankingRepository.findByShipAndYear(shipId, year);
    if (!bankEntry) {
      throw new NotFoundError(`No banked entries for ${shipId}`);
    }

    bankEntry.amountGco2eq -= amount;
    await this.bankingRepository.update(bankEntry);

    return {
      remaining: bankEntry.amountGco2eq,
    };
  }
}
