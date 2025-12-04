"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pool = void 0;
class Pool {
    constructor(data) {
        this.id = data.id;
        this.year = data.year;
        this.createdAt = data.createdAt;
    }
    toPrimitive() {
        return {
            id: this.id,
            year: this.year,
            createdAt: this.createdAt,
        };
    }
}
exports.Pool = Pool;
//# sourceMappingURL=Pool.js.map