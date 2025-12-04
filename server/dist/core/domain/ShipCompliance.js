"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShipCompliance = void 0;
class ShipCompliance {
    constructor(data) {
        this.id = data.id;
        this.shipId = data.shipId;
        this.year = data.year;
        this.cbGco2eq = data.cbGco2eq;
    }
    toPrimitive() {
        return {
            id: this.id,
            shipId: this.shipId,
            year: this.year,
            cbGco2eq: this.cbGco2eq,
        };
    }
}
exports.ShipCompliance = ShipCompliance;
//# sourceMappingURL=ShipCompliance.js.map