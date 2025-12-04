import { IComplianceRepository } from '@core/ports/IComplianceRepository';
import { IRouteRepository } from '@core/ports/IRouteRepository';
import { ShipCompliance } from '@core/domain/ShipCompliance';
export declare class ComputeComplianceBalanceUseCase {
    private complianceRepository;
    private routeRepository;
    constructor(complianceRepository: IComplianceRepository, routeRepository: IRouteRepository);
    execute(shipId: string, year: number, routeId: string): Promise<ShipCompliance>;
}
//# sourceMappingURL=ComputeComplianceBalanceUseCase.d.ts.map