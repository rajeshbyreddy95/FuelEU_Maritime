"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePoolUseCase = void 0;
const inversify_1 = require("inversify");
const Pool_1 = require("@core/domain/Pool");
const PoolMember_1 = require("@core/domain/PoolMember");
const errors_1 = require("@shared/errors");
let CreatePoolUseCase = class CreatePoolUseCase {
    constructor(poolRepository) {
        this.poolRepository = poolRepository;
    }
    async execute(year, members) {
        // Validate total CB >= 0
        const totalCB = members.reduce((sum, m) => sum + m.cbBefore, 0);
        if (totalCB < 0) {
            throw new errors_1.ValidationError('Pool total CB must be >= 0');
        }
        // Apply greedy algorithm
        const sortedMembers = [...members].sort((a, b) => b.cbBefore - a.cbBefore);
        const allocated = [];
        // Process deficits (negative CB)
        const deficitMembers = sortedMembers.filter((m) => m.cbBefore < 0);
        const surplusMembers = sortedMembers.filter((m) => m.cbBefore >= 0);
        // Allocate surplus to deficits
        for (const deficitMember of deficitMembers) {
            let deficit = Math.abs(deficitMember.cbBefore);
            let cbAfter = deficitMember.cbBefore;
            for (const surplusMember of surplusMembers) {
                if (deficit <= 0)
                    break;
                const allocation = Math.min(surplusMember.cbBefore, deficit);
                cbAfter += allocation;
                surplusMember.cbBefore -= allocation;
                deficit -= allocation;
            }
            // Validate: deficit ship cannot exit worse
            if (cbAfter < deficitMember.cbBefore) {
                throw new errors_1.ValidationError(`Deficit ship ${deficitMember.shipId} would exit worse`);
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
                throw new errors_1.ValidationError(`Surplus ship ${surplusMember.shipId} would exit negative`);
            }
            allocated.push({
                shipId: surplusMember.shipId,
                cbBefore: surplusMember.cbBefore,
                cbAfter: surplusMember.cbBefore,
            });
        }
        // Create pool
        const pool = new Pool_1.Pool({
            id: 0,
            year,
            createdAt: new Date(),
        });
        const poolMembers = allocated.map((m, idx) => new PoolMember_1.PoolMember({
            id: idx,
            poolId: 0,
            shipId: m.shipId,
            cbBefore: m.cbBefore,
            cbAfter: m.cbAfter,
        }));
        const result = await this.poolRepository.save(pool, poolMembers);
        return {
            poolId: result.pool.id,
            members: result.members,
        };
    }
};
exports.CreatePoolUseCase = CreatePoolUseCase;
exports.CreatePoolUseCase = CreatePoolUseCase = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(Symbol.for('IPoolRepository'))),
    __metadata("design:paramtypes", [Object])
], CreatePoolUseCase);
//# sourceMappingURL=CreatePoolUseCase.js.map