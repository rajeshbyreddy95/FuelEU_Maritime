import { IPoolRepository } from '@core/ports/IPoolRepository';
import { PoolMember } from '@core/domain/PoolMember';
interface PoolMemberInput {
    shipId: string;
    cbBefore: number;
}
interface PoolResult {
    poolId: number;
    members: PoolMember[];
}
export declare class CreatePoolUseCase {
    private poolRepository;
    constructor(poolRepository: IPoolRepository);
    execute(year: number, members: PoolMemberInput[]): Promise<PoolResult>;
}
export {};
//# sourceMappingURL=CreatePoolUseCase.d.ts.map