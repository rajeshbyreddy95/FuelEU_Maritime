import { IComplianceRepository } from '@core/ports/IComplianceRepository';
import { ShipCompliance } from '@core/domain/ShipCompliance';
export declare class PostgresComplianceRepository implements IComplianceRepository {
    private mapRow;
    findByShipAndYear(shipId: string, year: number): Promise<ShipCompliance | null>;
    save(compliance: ShipCompliance): Promise<ShipCompliance>;
    update(compliance: ShipCompliance): Promise<ShipCompliance>;
}
//# sourceMappingURL=PostgresComplianceRepository.d.ts.map