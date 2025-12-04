"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("@infrastructure/server/app"));
const pool_1 = __importDefault(require("@infrastructure/db/pool"));
const migrations_1 = __importDefault(require("@infrastructure/db/migrations"));
const PORT = process.env.PORT || 5000;
async function startServer() {
    try {
        // Run database migrations
        await (0, migrations_1.default)();
        // Test database connection
        const result = await pool_1.default.query('SELECT NOW()');
        console.log('✓ Database connected at:', result.rows[0].now);
        // Start server
        app_1.default.listen(PORT, () => {
            console.log(`\n🚀 Server running on http://localhost:${PORT}`);
            console.log(`📊 Health check: http://localhost:${PORT}/health`);
            console.log('\nAPI Endpoints:');
            console.log(`  GET  /api/routes`);
            console.log(`  POST /api/routes/:routeId/baseline`);
            console.log(`  GET  /api/routes/comparison`);
            console.log(`  POST /api/compliance/cb`);
            console.log(`  GET  /api/compliance/adjusted-cb`);
            console.log(`  POST /api/banking/surplus`);
            console.log(`  POST /api/banking/apply`);
            console.log(`  POST /api/pools\n`);
        });
    }
    catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=index.js.map