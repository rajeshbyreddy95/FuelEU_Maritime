"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const routeRoutes_1 = __importDefault(require("@adapters/inbound/http/routes/routeRoutes"));
const complianceRoutes_1 = __importDefault(require("@adapters/inbound/http/routes/complianceRoutes"));
const bankingRoutes_1 = __importDefault(require("@adapters/inbound/http/routes/bankingRoutes"));
const poolingRoutes_1 = __importDefault(require("@adapters/inbound/http/routes/poolingRoutes"));
const app = (0, express_1.default)();
// Middleware
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// CORS headers
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
        return;
    }
    next();
});
// Health check
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
// API Routes
app.use('/api/routes', routeRoutes_1.default);
app.use('/api/compliance', complianceRoutes_1.default);
app.use('/api/banking', bankingRoutes_1.default);
app.use('/api/pools', poolingRoutes_1.default);
// 404 handler
app.use((_req, res) => {
    res.status(404).json({ error: 'Not Found' });
});
// Error handler
app.use((err, _req, res) => {
    console.error(err);
    res.status(err.statusCode || 500).json({ error: err.message || 'Internal Server Error' });
});
exports.default = app;
//# sourceMappingURL=app.js.map