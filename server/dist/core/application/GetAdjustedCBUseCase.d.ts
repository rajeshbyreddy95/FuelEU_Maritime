import { IComplianceRepository } from '@core/ports/IComplianceRepository';
import { IBankingRepository } from '@core/ports/IBankingRepository';
interface AdjustedCBResult {
    cbBefore: number;
    bankedApplied: number;
    poolAdjustments: number;
    cbAfter: number;
}
export declare class GetAdjustedCBUseCase {
    private complianceRepository;
    private bankingRepository;
    constructor(complianceRepository: IComplianceRepository, bankingRepository: IBankingRepository);
    execute(shipId: string, year: number): Promise<AdjustedCBResult>;
}
export {};
//# sourceMappingURL=GetAdjustedCBUseCase.d.ts.map