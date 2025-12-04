import { injectable, inject } from 'inversify';
import { Request, Response } from 'express';
import { CreatePoolUseCase } from '@core/application/CreatePoolUseCase';

@injectable()
export class PoolingController {
  constructor(
    @inject('CreatePoolUseCase') private createPoolUseCase: CreatePoolUseCase
  ) {}

  async createPool(req: Request, res: Response): Promise<void> {
    try {
      const { year, members } = req.body;
      if (!year || !members || !Array.isArray(members)) {
        res.status(400).json({ error: 'year and members (array with shipId, cbBefore) required' });
        return;
      }
      const result = await this.createPoolUseCase.execute(year, members);
      res.status(201).json({
        data: {
          poolId: result.poolId,
          members: result.members.map((m) => m.toPrimitive()),
        },
        success: true,
      });
    } catch (error) {
      const status = (error as any).statusCode || 400;
      res.status(status).json({ error: (error as Error).message });
    }
  }
}
