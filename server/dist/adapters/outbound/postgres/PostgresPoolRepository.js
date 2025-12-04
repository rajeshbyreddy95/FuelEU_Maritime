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
exports.PostgresPoolRepository = void 0;
const inversify_1 = require("inversify");
const pool_1 = __importDefault(require("@infrastructure/db/pool"));
const Pool_1 = require("@core/domain/Pool");
const PoolMember_1 = require("@core/domain/PoolMember");
let PostgresPoolRepository = class PostgresPoolRepository {
    mapPoolRow(row) {
        return {
            id: row.id,
            year: row.year,
            createdAt: row.created_at,
        };
    }
    mapMemberRow(row) {
        return {
            id: row.id,
            poolId: row.pool_id,
            shipId: row.ship_id,
            cbBefore: parseFloat(row.cb_before),
            cbAfter: parseFloat(row.cb_after),
        };
    }
    async save(pool_obj, members) {
        const client = await pool_1.default.connect();
        try {
            await client.query('BEGIN');
            const poolResult = await client.query('INSERT INTO pools (year, created_at) VALUES ($1, $2) RETURNING *', [pool_obj.year, new Date()]);
            const savedPool = new Pool_1.Pool(this.mapPoolRow(poolResult.rows[0]));
            const savedMembers = [];
            for (const member of members) {
                const memberResult = await client.query('INSERT INTO pool_members (pool_id, ship_id, cb_before, cb_after) VALUES ($1, $2, $3, $4) RETURNING *', [savedPool.id, member.shipId, member.cbBefore, member.cbAfter]);
                savedMembers.push(new PoolMember_1.PoolMember(this.mapMemberRow(memberResult.rows[0])));
            }
            await client.query('COMMIT');
            return { pool: savedPool, members: savedMembers };
        }
        catch (err) {
            await client.query('ROLLBACK');
            throw err;
        }
        finally {
            client.release();
        }
    }
    async findById(id) {
        const poolResult = await pool_1.default.query('SELECT * FROM pools WHERE id = $1', [id]);
        if (poolResult.rows.length === 0)
            return null;
        const membersResult = await pool_1.default.query('SELECT * FROM pool_members WHERE pool_id = $1', [id]);
        return {
            pool: new Pool_1.Pool(this.mapPoolRow(poolResult.rows[0])),
            members: membersResult.rows.map((row) => new PoolMember_1.PoolMember(this.mapMemberRow(row))),
        };
    }
};
exports.PostgresPoolRepository = PostgresPoolRepository;
exports.PostgresPoolRepository = PostgresPoolRepository = __decorate([
    (0, inversify_1.injectable)()
], PostgresPoolRepository);
//# sourceMappingURL=PostgresPoolRepository.js.map