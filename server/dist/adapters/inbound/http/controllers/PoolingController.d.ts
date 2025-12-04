import { Request, Response } from 'express';
import { CreatePoolUseCase } from '@core/application/CreatePoolUseCase';
export declare class PoolingController {
    private createPoolUseCase;
    constructor(createPoolUseCase: CreatePoolUseCase);
    createPool(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=PoolingController.d.ts.map