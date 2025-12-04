import { injectable, inject } from 'inversify';
import { Request, Response } from 'express';
import { BankSurplusUseCase } from '@core/application/BankSurplusUseCase';
import { ApplyBankedUseCase } from '@core/application/ApplyBankedUseCase';

@injectable()
export class BankingController {
  constructor(
    @inject('BankSurplusUseCase') private bankSurplusUseCase: BankSurplusUseCase,
    @inject('ApplyBankedUseCase') private applyBankedUseCase: ApplyBankedUseCase
  ) {}

  async bankSurplus(req: Request, res: Response): Promise<void> {
    try {
      const { shipId, year, amount } = req.body;
      if (!shipId || !year || amount === undefined) {
        res.status(400).json({ error: 'shipId, year, and amount required' });
        return;
      }
      const banked = await this.bankSurplusUseCase.execute(shipId, year, amount);
      res.json({ data: banked.toPrimitive(), success: true });
    } catch (error) {
      const status = (error as any).statusCode || 400;
      res.status(status).json({ error: (error as Error).message });
    }
  }

  async applyBanked(req: Request, res: Response): Promise<void> {
    try {
      const { shipId, year, amount } = req.body;
      if (!shipId || !year || amount === undefined) {
        res.status(400).json({ error: 'shipId, year, and amount required' });
        return;
      }
      const result = await this.applyBankedUseCase.execute(shipId, year, amount);
      res.json({ data: result, success: true });
    } catch (error) {
      const status = (error as any).statusCode || 400;
      res.status(status).json({ error: (error as Error).message });
    }
  }
}
