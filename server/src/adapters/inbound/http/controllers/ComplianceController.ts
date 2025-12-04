import { injectable, inject } from 'inversify';
import { Request, Response } from 'express';
import { ComputeComplianceBalanceUseCase } from '@core/application/ComputeComplianceBalanceUseCase';
import { GetAdjustedCBUseCase } from '@core/application/GetAdjustedCBUseCase';

@injectable()
export class ComplianceController {
  constructor(
    @inject('ComputeComplianceBalanceUseCase')
    private computeComplianceBalanceUseCase: ComputeComplianceBalanceUseCase,
    @inject('GetAdjustedCBUseCase') private getAdjustedCBUseCase: GetAdjustedCBUseCase
  ) {}

  async computeComplianceBalance(req: Request, res: Response): Promise<void> {
    try {
      const { shipId, year, routeId } = req.body;
      if (!shipId || !year || !routeId) {
        res.status(400).json({ error: 'shipId, year, and routeId required' });
        return;
      }
      const compliance = await this.computeComplianceBalanceUseCase.execute(
        shipId,
        year,
        routeId
      );
      res.json({ data: compliance.toPrimitive(), success: true });
    } catch (error) {
      const status = (error as any).statusCode || 500;
      res.status(status).json({ error: (error as Error).message });
    }
  }

  async getAdjustedCB(req: Request, res: Response): Promise<void> {
    try {
      const { shipId, year } = req.query;
      if (!shipId || !year) {
        res.status(400).json({ error: 'shipId and year required' });
        return;
      }
      const adjusted = await this.getAdjustedCBUseCase.execute(shipId as string, parseInt(year as string));
      res.json({ data: { adjustedCB: adjusted }, success: true });
    } catch (error) {
      const status = (error as any).statusCode || 500;
      res.status(status).json({ error: (error as Error).message });
    }
  }
}
