import { injectable, inject } from 'inversify';
import { Request, Response } from 'express';
import { GetRoutesUseCase } from '@core/application/GetRoutesUseCase';
import { SetBaselineRouteUseCase } from '@core/application/SetBaselineRouteUseCase';
import { CompareRoutesUseCase } from '@core/application/CompareRoutesUseCase';

@injectable()
export class RouteController {
  constructor(
    @inject('GetRoutesUseCase') private getRoutesUseCase: GetRoutesUseCase,
    @inject('SetBaselineRouteUseCase') private setBaselineRouteUseCase: SetBaselineRouteUseCase,
    @inject('CompareRoutesUseCase') private compareRoutesUseCase: CompareRoutesUseCase
  ) {}

  async getAllRoutes(_req: Request, res: Response): Promise<void> {
    try {
      const routes = await this.getRoutesUseCase.execute();
      res.json({ data: routes.map((r) => r.toPrimitive()), success: true });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async setBaseline(req: Request, res: Response): Promise<void> {
    try {
      const { routeId } = req.params;
      const result = await this.setBaselineRouteUseCase.execute(routeId);
      res.json({ data: result.toPrimitive(), success: true });
    } catch (error) {
      const status = (error as any).statusCode || 400;
      res.status(status).json({ error: (error as Error).message });
    }
  }

  async compareRoutes(_req: Request, res: Response): Promise<void> {
    try {
      const comparison = await this.compareRoutesUseCase.execute();
      res.json({
        data: comparison.map((c) => ({
          routeId: c.routeId,
          vesselType: c.vesselType,
          fuelType: c.fuelType,
          baselineIntensity: c.baselineIntensity,
          comparisonIntensity: c.comparisonIntensity,
          percentDiff: c.percentDiff,
          compliant: c.compliant,
        })),
        success: true,
      });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }
}
