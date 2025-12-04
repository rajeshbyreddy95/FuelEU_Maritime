import { injectable } from 'inversify';
import pool from '@infrastructure/db/pool';
import { IRouteRepository } from '@core/ports/IRouteRepository';
import { Route, IRoute } from '@core/domain/Route';

@injectable()
export class PostgresRouteRepository implements IRouteRepository {
  private mapRow(row: any): IRoute {
    return {
      id: row.id,
      routeId: row.route_id,
      vesselType: row.vessel_type,
      fuelType: row.fuel_type,
      year: row.year,
      ghgIntensity: parseFloat(row.ghg_intensity),
      fuelConsumption: parseFloat(row.fuel_consumption),
      distance: parseFloat(row.distance),
      totalEmissions: parseFloat(row.total_emissions),
      isBaseline: row.is_baseline,
    };
  }

  async findAll(): Promise<Route[]> {
    const result = await pool.query('SELECT * FROM routes ORDER BY route_id');
    return result.rows.map((row) => new Route(this.mapRow(row)));
  }

  async findByRouteId(routeId: string): Promise<Route | null> {
    const result = await pool.query('SELECT * FROM routes WHERE route_id = $1', [routeId]);
    if (result.rows.length === 0) return null;
    return new Route(this.mapRow(result.rows[0]));
  }

  async findBaseline(): Promise<Route | null> {
    const result = await pool.query('SELECT * FROM routes WHERE is_baseline = true LIMIT 1');
    if (result.rows.length === 0) return null;
    return new Route(this.mapRow(result.rows[0]));
  }

  async save(route: Route): Promise<Route> {
    const result = await pool.query(
      'INSERT INTO routes (route_id, vessel_type, fuel_type, year, ghg_intensity, fuel_consumption, distance, total_emissions, is_baseline) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
      [
        route.routeId,
        route.vesselType,
        route.fuelType,
        route.year,
        route.ghgIntensity,
        route.fuelConsumption,
        route.distance,
        route.totalEmissions,
        route.isBaseline,
      ]
    );
    return new Route(result.rows[0]);
  }

  async update(route: Route): Promise<Route> {
    const result = await pool.query(
      'UPDATE routes SET is_baseline = $2 WHERE id = $1 RETURNING *',
      [route.id, route.isBaseline]
    );
    return new Route(result.rows[0]);
  }

  async delete(id: number): Promise<void> {
    await pool.query('DELETE FROM routes WHERE id = $1', [id]);
  }
}
