import { injectable } from 'inversify';
import pool from '@infrastructure/db/pool';
import { IComplianceRepository } from '@core/ports/IComplianceRepository';
import { ShipCompliance } from '@core/domain/ShipCompliance';

@injectable()
export class PostgresComplianceRepository implements IComplianceRepository {
  private mapRow(row: any) {
    return {
      id: row.id,
      shipId: row.ship_id,
      year: row.year,
      cbGco2eq: parseFloat(row.cb_gco2eq),
    };
  }

  async findByShipAndYear(shipId: string, year: number): Promise<ShipCompliance | null> {
    const result = await pool.query(
      'SELECT * FROM ship_compliance WHERE ship_id = $1 AND year = $2',
      [shipId, year]
    );
    if (result.rows.length === 0) return null;
    return new ShipCompliance(this.mapRow(result.rows[0]));
  }

  async save(compliance: ShipCompliance): Promise<ShipCompliance> {
    const result = await pool.query(
      'INSERT INTO ship_compliance (ship_id, year, cb_gco2eq) VALUES ($1, $2, $3) RETURNING *',
      [compliance.shipId, compliance.year, compliance.cbGco2eq]
    );
    return new ShipCompliance(this.mapRow(result.rows[0]));
  }

  async update(compliance: ShipCompliance): Promise<ShipCompliance> {
    const result = await pool.query(
      'UPDATE ship_compliance SET cb_gco2eq = $2 WHERE id = $1 RETURNING *',
      [compliance.id, compliance.cbGco2eq]
    );
    return new ShipCompliance(this.mapRow(result.rows[0]));
  }
}
