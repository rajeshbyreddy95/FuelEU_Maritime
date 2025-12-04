"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PoolMember = void 0;
class PoolMember {
    constructor(data) {
        this.id = data.id;
        this.poolId = data.poolId;
        this.shipId = data.shipId;
        this.cbBefore = data.cbBefore;
        this.cbAfter = data.cbAfter;
    }
    toPrimitive() {
        return {
            id: this.id,
            poolId: this.poolId,
            shipId: this.shipId,
            cbBefore: this.cbBefore,
            cbAfter: this.cbAfter,
        };
    }
}
exports.PoolMember = PoolMember;
//# sourceMappingURL=PoolMember.js.map