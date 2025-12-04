import { Pool } from '../domain/Pool';
import { PoolMember } from '../domain/PoolMember';
export interface IPoolRepository {
    save(pool: Pool, members: PoolMember[]): Promise<{
        pool: Pool;
        members: PoolMember[];
    }>;
    findById(id: number): Promise<{
        pool: Pool;
        members: PoolMember[];
    } | null>;
}
//# sourceMappingURL=IPoolRepository.d.ts.map