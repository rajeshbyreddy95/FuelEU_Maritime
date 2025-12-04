import { IPoolRepository } from '@core/ports/IPoolRepository';
import { Pool } from '@core/domain/Pool';
import { PoolMember } from '@core/domain/PoolMember';
export declare class PostgresPoolRepository implements IPoolRepository {
    private mapPoolRow;
    private mapMemberRow;
    save(pool_obj: Pool, members: PoolMember[]): Promise<{
        pool: Pool;
        members: PoolMember[];
    }>;
    findById(id: number): Promise<{
        pool: Pool;
        members: PoolMember[];
    } | null>;
}
//# sourceMappingURL=PostgresPoolRepository.d.ts.map