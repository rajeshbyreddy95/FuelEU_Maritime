import { injectable, inject } from 'inversify';
import { IPoolRepository } from '@core/ports/IPoolRepository';
import { Pool } from '@core/domain/Pool';
import { PoolMember } from '@core/domain/PoolMember';
import { ValidationError } from '@shared/errors';

interface PoolMemberInput {
  shipId: string;
  cbBefore: number;
}

interface PoolResult {
  poolId: number;
  members: PoolMember[];
}

@injectable()
export class CreatePoolUseCase {
  constructor(
    @inject(Symbol.for('IPoolRepository'))
    private poolRepository: IPoolRepository
  ) {}

  async execute(year: number, members: PoolMemberInput[]): Promise<PoolResult> {
    // Validate total CB >= 0
    const totalCB = members.reduce((sum, m) => sum + m.cbBefore, 0);
    if (totalCB < 0) {
      throw new ValidationError('Pool total CB must be >= 0');
    }

    // Apply greedy algorithm
    const sortedMembers = [...members].sort((a, b) => b.cbBefore - a.cbBefore);
    const allocated: { shipId: string; cbBefore: number; cbAfter: number }[] = [];

    // Process deficits (negative CB)
    const deficitMembers = sortedMembers.filter((m) => m.cbBefore < 0);
    const surplusMembers = sortedMembers.filter((m) => m.cbBefore >= 0);

    // Allocate surplus to deficits
    for (const deficitMember of deficitMembers) {
      let deficit = Math.abs(deficitMember.cbBefore);
      let cbAfter = deficitMember.cbBefore;

      for (const surplusMember of surplusMembers) {
        if (deficit <= 0) break;
        const allocation = Math.min(surplusMember.cbBefore, deficit);
        cbAfter += allocation;
        surplusMember.cbBefore -= allocation;
        deficit -= allocation;
      }

      // Validate: deficit ship cannot exit worse
      if (cbAfter < deficitMember.cbBefore) {
        throw new ValidationError(`Deficit ship ${deficitMember.shipId} would exit worse`);
      }

      allocated.push({
        shipId: deficitMember.shipId,
        cbBefore: deficitMember.cbBefore,
        cbAfter,
      });
    }

    // Add surplus members (validate they don't exit negative)
    for (const surplusMember of surplusMembers) {
      if (surplusMember.cbBefore < 0) {
        throw new ValidationError(`Surplus ship ${surplusMember.shipId} would exit negative`);
      }

      allocated.push({
        shipId: surplusMember.shipId,
        cbBefore: surplusMember.cbBefore,
        cbAfter: surplusMember.cbBefore,
      });
    }

    // Create pool
    const pool = new Pool({
      id: 0,
      year,
      createdAt: new Date(),
    });

    const poolMembers = allocated.map(
      (m, idx) =>
        new PoolMember({
          id: idx,
          poolId: 0,
          shipId: m.shipId,
          cbBefore: m.cbBefore,
          cbAfter: m.cbAfter,
        })
    );

    const result = await this.poolRepository.save(pool, poolMembers);

    return {
      poolId: result.pool.id,
      members: result.members,
    };
  }
}
