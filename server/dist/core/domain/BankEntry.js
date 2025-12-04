"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankEntry = void 0;
class BankEntry {
    constructor(data) {
        this.id = data.id;
        this.shipId = data.shipId;
        this.year = data.year;
        this.amountGco2eq = data.amountGco2eq;
    }
    toPrimitive() {
        return {
            id: this.id,
            shipId: this.shipId,
            year: this.year,
            amountGco2eq: this.amountGco2eq,
        };
    }
}
exports.BankEntry = BankEntry;
//# sourceMappingURL=BankEntry.js.map