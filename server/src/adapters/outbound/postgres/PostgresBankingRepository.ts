import { injectable } from 'inversify';
import pool from '@infrastructure/db/pool';
import { IBankingRepository } from '@core/ports/IBankingRepository';
import { BankEntry } from '@core/domain/BankEntry';

@injectable()
export class PostgresBankingRepository implements IBankingRepository {
  private mapRow(row: any) {
    return {
      id: row.id,
      shipId: row.ship_id,
      year: row.year,
      amountGco2eq: parseFloat(row.amount_gco2eq),
    };
  }

  async findByShipAndYear(shipId: string, year: number): Promise<BankEntry | null> {
    const result = await pool.query(
      'SELECT * FROM bank_entries WHERE ship_id = $1 AND year = $2',
      [shipId, year]
    );
    if (result.rows.length === 0) return null;
    return new BankEntry(this.mapRow(result.rows[0]));
  }

  async findAvailableByShip(shipId: string): Promise<number> {
    const result = await pool.query(
      'SELECT COALESCE(SUM(amount_gco2eq), 0) as total FROM bank_entries WHERE ship_id = $1',
      [shipId]
    );
    return parseFloat(result.rows[0].total);
  }

  async save(entry: BankEntry): Promise<BankEntry> {
    const result = await pool.query(
      'INSERT INTO bank_entries (ship_id, year, amount_gco2eq) VALUES ($1, $2, $3) RETURNING *',
      [entry.shipId, entry.year, entry.amountGco2eq]
    );
    return new BankEntry(this.mapRow(result.rows[0]));
  }

  async update(entry: BankEntry): Promise<BankEntry> {
    const result = await pool.query(
      'UPDATE bank_entries SET amount_gco2eq = $2 WHERE id = $1 RETURNING *',
      [entry.id, entry.amountGco2eq]
    );
    return new BankEntry(this.mapRow(result.rows[0]));
  }
}
