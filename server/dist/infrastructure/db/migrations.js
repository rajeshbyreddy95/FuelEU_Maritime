"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const pool_1 = __importDefault(require("@infrastructure/db/pool"));
async function runMigrations() {
    const client = await pool_1.default.connect();
    try {
        console.log('🔄 Running database migrations...\n');
        const migrationsDir = path_1.default.join(__dirname, '../../../migrations');
        const migrationFiles = fs_1.default
            .readdirSync(migrationsDir)
            .filter((f) => f.endsWith('.sql'))
            .sort();
        for (const file of migrationFiles) {
            const filePath = path_1.default.join(migrationsDir, file);
            const sql = fs_1.default.readFileSync(filePath, 'utf-8');
            console.log(`  ✓ Executing ${file}...`);
            await client.query(sql);
        }
        console.log('\n✅ All migrations completed successfully!\n');
    }
    catch (error) {
        console.error('❌ Migration failed:', error);
        throw error;
    }
    finally {
        client.release();
    }
}
exports.default = runMigrations;
//# sourceMappingURL=migrations.js.map