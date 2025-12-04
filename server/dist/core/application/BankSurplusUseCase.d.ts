import { IBankingRepository } from '@core/ports/IBankingRepository';
import { IComplianceRepository } from '@core/ports/IComplianceRepository';
import { BankEntry } from '@core/domain/BankEntry';
export declare class BankSurplusUseCase {
    private bankingRepository;
    private complianceRepository;
    constructor(bankingRepository: IBankingRepository, complianceRepository: IComplianceRepository);
    execute(shipId: string, year: number, amount: number): Promise<BankEntry>;
}
//# sourceMappingURL=BankSurplusUseCase.d.ts.map