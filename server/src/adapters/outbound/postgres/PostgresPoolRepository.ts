import { injectable } from 'inversify';
import pool from '@infrastructure/db/pool';
import { IPoolRepository } from '@core/ports/IPoolRepository';
import { Pool } from '@core/domain/Pool';
import { PoolMember, IPoolMember } from '@core/domain/PoolMember';

@injectable()
export class PostgresPoolRepository implements IPoolRepository {
  private mapPoolRow(row: any) {
    return {
      id: row.id,
      year: row.year,
      createdAt: row.created_at,
    };
  }

  private mapMemberRow(row: any): IPoolMember {
    return {
      id: row.id,
      poolId: row.pool_id,
      shipId: row.ship_id,
      cbBefore: parseFloat(row.cb_before),
      cbAfter: parseFloat(row.cb_after),
    };
  }

  async save(
    pool_obj: Pool,
    members: PoolMember[]
  ): Promise<{ pool: Pool; members: PoolMember[] }> {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const poolResult = await client.query(
        'INSERT INTO pools (year, created_at) VALUES ($1, $2) RETURNING *',
        [pool_obj.year, new Date()]
      );
      const savedPool = new Pool(this.mapPoolRow(poolResult.rows[0]));

      const savedMembers: PoolMember[] = [];
      for (const member of members) {
        const memberResult = await client.query(
          'INSERT INTO pool_members (pool_id, ship_id, cb_before, cb_after) VALUES ($1, $2, $3, $4) RETURNING *',
          [savedPool.id, member.shipId, member.cbBefore, member.cbAfter]
        );
        savedMembers.push(new PoolMember(this.mapMemberRow(memberResult.rows[0])));
      }

      await client.query('COMMIT');
      return { pool: savedPool, members: savedMembers };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  }

  async findById(id: number): Promise<{ pool: Pool; members: PoolMember[] } | null> {
    const poolResult = await pool.query('SELECT * FROM pools WHERE id = $1', [id]);
    if (poolResult.rows.length === 0) return null;

    const membersResult = await pool.query(
      'SELECT * FROM pool_members WHERE pool_id = $1',
      [id]
    );

    return {
      pool: new Pool(this.mapPoolRow(poolResult.rows[0])),
      members: membersResult.rows.map((row) => new PoolMember(this.mapMemberRow(row))),
    };
  }
}
