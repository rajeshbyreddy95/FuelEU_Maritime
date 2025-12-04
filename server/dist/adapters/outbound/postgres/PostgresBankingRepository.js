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
exports.PostgresBankingRepository = void 0;
const inversify_1 = require("inversify");
const pool_1 = __importDefault(require("@infrastructure/db/pool"));
const BankEntry_1 = require("@core/domain/BankEntry");
let PostgresBankingRepository = class PostgresBankingRepository {
    mapRow(row) {
        return {
            id: row.id,
            shipId: row.ship_id,
            year: row.year,
            amountGco2eq: parseFloat(row.amount_gco2eq),
        };
    }
    async findByShipAndYear(shipId, year) {
        const result = await pool_1.default.query('SELECT * FROM bank_entries WHERE ship_id = $1 AND year = $2', [shipId, year]);
        if (result.rows.length === 0)
            return null;
        return new BankEntry_1.BankEntry(this.mapRow(result.rows[0]));
    }
    async findAvailableByShip(shipId) {
        const result = await pool_1.default.query('SELECT COALESCE(SUM(amount_gco2eq), 0) as total FROM bank_entries WHERE ship_id = $1', [shipId]);
        return parseFloat(result.rows[0].total);
    }
    async save(entry) {
        const result = await pool_1.default.query('INSERT INTO bank_entries (ship_id, year, amount_gco2eq) VALUES ($1, $2, $3) RETURNING *', [entry.shipId, entry.year, entry.amountGco2eq]);
        return new BankEntry_1.BankEntry(this.mapRow(result.rows[0]));
    }
    async update(entry) {
        const result = await pool_1.default.query('UPDATE bank_entries SET amount_gco2eq = $2 WHERE id = $1 RETURNING *', [entry.id, entry.amountGco2eq]);
        return new BankEntry_1.BankEntry(this.mapRow(result.rows[0]));
    }
};
exports.PostgresBankingRepository = PostgresBankingRepository;
exports.PostgresBankingRepository = PostgresBankingRepository = __decorate([
    (0, inversify_1.injectable)()
], PostgresBankingRepository);
//# sourceMappingURL=PostgresBankingRepository.js.map