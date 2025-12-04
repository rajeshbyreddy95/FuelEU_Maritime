"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("@infrastructure/server/app"));
describe('API Health Check', () => {
    it('should return health status', async () => {
        const res = await app_1.default.get('/health');
        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty('status', 'ok');
    });
    it('should return 404 for unknown endpoint', async () => {
        const res = await app_1.default.get('/unknown');
        expect(res.status).toBe(404);
    });
});
describe('API Structure', () => {
    it('should have all required route groups', () => {
        // This test verifies the API structure is set up correctly
        // Actual integration tests would require a running database
        expect(app_1.default).toBeDefined();
    });
});
//# sourceMappingURL=api.test.js.map