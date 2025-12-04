import { IBankingRepository } from '@core/ports/IBankingRepository';
import { BankEntry } from '@core/domain/BankEntry';
export declare class PostgresBankingRepository implements IBankingRepository {
    private mapRow;
    findByShipAndYear(shipId: string, year: number): Promise<BankEntry | null>;
    findAvailableByShip(shipId: string): Promise<number>;
    save(entry: BankEntry): Promise<BankEntry>;
    update(entry: BankEntry): Promise<BankEntry>;
}
//# sourceMappingURL=PostgresBankingRepository.d.ts.map