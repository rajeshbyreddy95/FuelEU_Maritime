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
exports.PostgresRouteRepository = void 0;
const inversify_1 = require("inversify");
const pool_1 = __importDefault(require("@infrastructure/db/pool"));
const Route_1 = require("@core/domain/Route");
let PostgresRouteRepository = class PostgresRouteRepository {
    mapRow(row) {
        return {
            id: row.id,
            routeId: row.route_id,
            vesselType: row.vessel_type,
            fuelType: row.fuel_type,
            year: row.year,
            ghgIntensity: parseFloat(row.ghg_intensity),
            fuelConsumption: parseFloat(row.fuel_consumption),
            distance: parseFloat(row.distance),
            totalEmissions: parseFloat(row.total_emissions),
            isBaseline: row.is_baseline,
        };
    }
    async findAll() {
        const result = await pool_1.default.query('SELECT * FROM routes ORDER BY route_id');
        return result.rows.map((row) => new Route_1.Route(this.mapRow(row)));
    }
    async findByRouteId(routeId) {
        const result = await pool_1.default.query('SELECT * FROM routes WHERE route_id = $1', [routeId]);
        if (result.rows.length === 0)
            return null;
        return new Route_1.Route(this.mapRow(result.rows[0]));
    }
    async findBaseline() {
        const result = await pool_1.default.query('SELECT * FROM routes WHERE is_baseline = true LIMIT 1');
        if (result.rows.length === 0)
            return null;
        return new Route_1.Route(this.mapRow(result.rows[0]));
    }
    async save(route) {
        const result = await pool_1.default.query('INSERT INTO routes (route_id, vessel_type, fuel_type, year, ghg_intensity, fuel_consumption, distance, total_emissions, is_baseline) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *', [
            route.routeId,
            route.vesselType,
            route.fuelType,
            route.year,
            route.ghgIntensity,
            route.fuelConsumption,
            route.distance,
            route.totalEmissions,
            route.isBaseline,
        ]);
        return new Route_1.Route(result.rows[0]);
    }
    async update(route) {
        const result = await pool_1.default.query('UPDATE routes SET is_baseline = $2 WHERE id = $1 RETURNING *', [route.id, route.isBaseline]);
        return new Route_1.Route(result.rows[0]);
    }
    async delete(id) {
        await pool_1.default.query('DELETE FROM routes WHERE id = $1', [id]);
    }
};
exports.PostgresRouteRepository = PostgresRouteRepository;
exports.PostgresRouteRepository = PostgresRouteRepository = __decorate([
    (0, inversify_1.injectable)()
], PostgresRouteRepository);
//# sourceMappingURL=PostgresRouteRepository.js.map