import { Request, Response } from 'express';
import { BankSurplusUseCase } from '@core/application/BankSurplusUseCase';
import { ApplyBankedUseCase } from '@core/application/ApplyBankedUseCase';
export declare class BankingController {
    private bankSurplusUseCase;
    private applyBankedUseCase;
    constructor(bankSurplusUseCase: BankSurplusUseCase, applyBankedUseCase: ApplyBankedUseCase);
    bankSurplus(req: Request, res: Response): Promise<void>;
    applyBanked(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=BankingController.d.ts.map