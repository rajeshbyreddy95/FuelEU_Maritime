"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Route_1 = require("@core/domain/Route");
const ShipCompliance_1 = require("@core/domain/ShipCompliance");
const BankEntry_1 = require("@core/domain/BankEntry");
const Pool_1 = require("@core/domain/Pool");
const PoolMember_1 = require("@core/domain/PoolMember");
describe('Domain Entities', () => {
    describe('Route', () => {
        it('should create route with valid data', () => {
            const route = new Route_1.Route({
                id: 1,
                routeId: 'ROUTE_001',
                vesselType: 'Panamax',
                fuelType: 'HFO',
                year: 2024,
                ghgIntensity: 85.2,
                fuelConsumption: 15000,
                distance: 3500,
                totalEmissions: 1278000,
                isBaseline: true,
            });
            expect(route.id).toBe(1);
            expect(route.routeId).toBe('ROUTE_001');
            expect(route.isBaseline).toBe(true);
            expect(route.toPrimitive()).toHaveProperty('ghgIntensity');
        });
    });
    describe('ShipCompliance', () => {
        it('should create compliance record with CB value', () => {
            const compliance = new ShipCompliance_1.ShipCompliance({
                id: 1,
                shipId: 'SHIP001',
                year: 2024,
                cbGco2eq: 125.5,
            });
            expect(compliance.shipId).toBe('SHIP001');
            expect(compliance.cbGco2eq).toBe(125.5);
            expect(compliance.toPrimitive()).toHaveProperty('cbGco2eq', 125.5);
        });
    });
    describe('BankEntry', () => {
        it('should create bank entry with amount', () => {
            const entry = new BankEntry_1.BankEntry({
                id: 1,
                shipId: 'SHIP001',
                year: 2024,
                amountGco2eq: 50.0,
            });
            expect(entry.shipId).toBe('SHIP001');
            expect(entry.amountGco2eq).toBe(50.0);
        });
    });
    describe('Pool', () => {
        it('should create pool with year and timestamp', () => {
            const pool = new Pool_1.Pool({
                id: 1,
                year: 2024,
                createdAt: new Date(),
            });
            expect(pool.year).toBe(2024);
            expect(pool.createdAt).toBeInstanceOf(Date);
        });
    });
    describe('PoolMember', () => {
        it('should create pool member with CB before and after', () => {
            const member = new PoolMember_1.PoolMember({
                id: 1,
                poolId: 1,
                shipId: 'SHIP001',
                cbBefore: -50,
                cbAfter: 25,
            });
            expect(member.shipId).toBe('SHIP001');
            expect(member.cbBefore).toBe(-50);
            expect(member.cbAfter).toBe(25);
        });
    });
});
//# sourceMappingURL=domain.entities.test.js.map