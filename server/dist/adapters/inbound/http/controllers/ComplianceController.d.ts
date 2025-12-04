import { Request, Response } from 'express';
import { ComputeComplianceBalanceUseCase } from '@core/application/ComputeComplianceBalanceUseCase';
import { GetAdjustedCBUseCase } from '@core/application/GetAdjustedCBUseCase';
export declare class ComplianceController {
    private computeComplianceBalanceUseCase;
    private getAdjustedCBUseCase;
    constructor(computeComplianceBalanceUseCase: ComputeComplianceBalanceUseCase, getAdjustedCBUseCase: GetAdjustedCBUseCase);
    computeComplianceBalance(req: Request, res: Response): Promise<void>;
    getAdjustedCB(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=ComplianceController.d.ts.map