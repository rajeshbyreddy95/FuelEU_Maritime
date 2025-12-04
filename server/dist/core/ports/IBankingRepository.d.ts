import { BankEntry } from '../domain/BankEntry';
export interface IBankingRepository {
    findByShipAndYear(shipId: string, year: number): Promise<BankEntry | null>;
    findAvailableByShip(shipId: string): Promise<number>;
    save(entry: BankEntry): Promise<BankEntry>;
    update(entry: BankEntry): Promise<BankEntry>;
}
//# sourceMappingURL=IBankingRepository.d.ts.map