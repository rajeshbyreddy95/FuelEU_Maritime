import { IBankingRepository } from '@core/ports/IBankingRepository';
export declare class ApplyBankedUseCase {
    private bankingRepository;
    constructor(bankingRepository: IBankingRepository);
    execute(shipId: string, year: number, amount: number): Promise<{
        remaining: number;
    }>;
}
//# sourceMappingURL=ApplyBankedUseCase.d.ts.map