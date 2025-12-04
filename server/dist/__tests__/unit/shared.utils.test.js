"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@shared/utils");
describe('Shared Utils', () => {
    describe('calculateComplianceBalance', () => {
        it('should calculate positive CB when intensity is below target', () => {
            const cb = (0, utils_1.calculateComplianceBalance)(80, 15000);
            expect(cb).toBeGreaterThan(0);
        });
        it('should calculate negative CB when intensity is above target', () => {
            const cb = (0, utils_1.calculateComplianceBalance)(95, 15000);
            expect(cb).toBeLessThan(0);
        });
        it('should return 0 when intensity equals target', () => {
            const cb = (0, utils_1.calculateComplianceBalance)(89.3368, 15000);
            expect(Math.abs(cb)).toBeLessThan(0.01);
        });
    });
    describe('calculatePercentDifference', () => {
        it('should calculate positive percentage when comparison is higher', () => {
            const diff = (0, utils_1.calculatePercentDifference)(100, 90);
            expect(diff).toBeGreaterThan(0);
        });
        it('should calculate negative percentage when comparison is lower', () => {
            const diff = (0, utils_1.calculatePercentDifference)(80, 90);
            expect(diff).toBeLessThan(0);
        });
        it('should return 0 when values are equal', () => {
            const diff = (0, utils_1.calculatePercentDifference)(90, 90);
            expect(diff).toBe(0);
        });
    });
    describe('isCompliant', () => {
        it('should return true when intensity is at or below target', () => {
            expect((0, utils_1.isCompliant)(89.3368)).toBe(true);
            expect((0, utils_1.isCompliant)(85)).toBe(true);
        });
        it('should return false when intensity is above target', () => {
            expect((0, utils_1.isCompliant)(95)).toBe(false);
        });
    });
    describe('roundTo', () => {
        it('should round to specified decimal places', () => {
            expect((0, utils_1.roundTo)(3.14159, 2)).toBe(3.14);
            expect((0, utils_1.roundTo)(3.14159, 4)).toBe(3.1416);
        });
        it('should handle edge cases', () => {
            expect((0, utils_1.roundTo)(100, 2)).toBe(100);
            expect((0, utils_1.roundTo)(0.00001, 4)).toBe(0);
        });
    });
});
//# sourceMappingURL=shared.utils.test.js.map