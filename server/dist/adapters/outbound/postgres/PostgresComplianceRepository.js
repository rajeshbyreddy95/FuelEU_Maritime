"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostgresComplianceRepository = void 0;
const inversify_1 = require("inversify");
const pool_1 = __importDefault(require("@infrastructure/db/pool"));
const ShipCompliance_1 = require("@core/domain/ShipCompliance");
let PostgresComplianceRepository = class PostgresComplianceRepository {
    mapRow(row) {
        return {
            id: row.id,
            shipId: row.ship_id,
            year: row.year,
            cbGco2eq: parseFloat(row.cb_gco2eq),
        };
    }
    async findByShipAndYear(shipId, year) {
        const result = await pool_1.default.query('SELECT * FROM ship_compliance WHERE ship_id = $1 AND year = $2', [shipId, year]);
        if (result.rows.length === 0)
            return null;
        return new ShipCompliance_1.ShipCompliance(this.mapRow(result.rows[0]));
    }
    async save(compliance) {
        const result = await pool_1.default.query('INSERT INTO ship_compliance (ship_id, year, cb_gco2eq) VALUES ($1, $2, $3) RETURNING *', [compliance.shipId, compliance.year, compliance.cbGco2eq]);
        return new ShipCompliance_1.ShipCompliance(this.mapRow(result.rows[0]));
    }
    async update(compliance) {
        const result = await pool_1.default.query('UPDATE ship_compliance SET cb_gco2eq = $2 WHERE id = $1 RETURNING *', [compliance.id, compliance.cbGco2eq]);
        return new ShipCompliance_1.ShipCompliance(this.mapRow(result.rows[0]));
    }
};
exports.PostgresComplianceRepository = PostgresComplianceRepository;
exports.PostgresComplianceRepository = PostgresComplianceRepository = __decorate([
    (0, inversify_1.injectable)()
], PostgresComplianceRepository);
//# sourceMappingURL=PostgresComplianceRepository.js.map