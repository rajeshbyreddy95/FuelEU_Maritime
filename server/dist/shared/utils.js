"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateComplianceBalance = calculateComplianceBalance;
exports.calculatePercentDifference = calculatePercentDifference;
exports.isCompliant = isCompliant;
exports.roundTo = roundTo;
const constants_1 = require("./constants");
function calculateComplianceBalance(actualIntensity, fuelConsumption) {
    const energy = fuelConsumption * constants_1.FUEL_ENERGY_CONVERSION;
    return (constants_1.TARGET_INTENSITY_GCO2E_PER_MJ - actualIntensity) * energy;
}
function calculatePercentDifference(comparison, baseline) {
    if (baseline === 0)
        return 0;
    return ((comparison / baseline) - 1) * 100;
}
function isCompliant(intensity) {
    return intensity < constants_1.TARGET_INTENSITY_GCO2E_PER_MJ;
}
function roundTo(value, decimals = 2) {
    return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}
//# sourceMappingURL=utils.js.map