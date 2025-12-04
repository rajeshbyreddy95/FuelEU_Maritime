import { Request, Response } from 'express';
import { GetRoutesUseCase } from '@core/application/GetRoutesUseCase';
import { SetBaselineRouteUseCase } from '@core/application/SetBaselineRouteUseCase';
import { CompareRoutesUseCase } from '@core/application/CompareRoutesUseCase';
export declare class RouteController {
    private getRoutesUseCase;
    private setBaselineRouteUseCase;
    private compareRoutesUseCase;
    constructor(getRoutesUseCase: GetRoutesUseCase, setBaselineRouteUseCase: SetBaselineRouteUseCase, compareRoutesUseCase: CompareRoutesUseCase);
    getAllRoutes(_req: Request, res: Response): Promise<void>;
    setBaseline(req: Request, res: Response): Promise<void>;
    compareRoutes(_req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=RouteController.d.ts.map