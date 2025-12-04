"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const container_1 = __importDefault(require("@infrastructure/di/container"));
const ComplianceController_1 = require("@adapters/inbound/http/controllers/ComplianceController");
const router = (0, express_1.Router)();
const controller = container_1.default.get(ComplianceController_1.ComplianceController);
router.post('/cb', (req, res) => controller.computeComplianceBalance(req, res));
router.get('/adjusted-cb', (req, res) => controller.getAdjustedCB(req, res));
exports.default = router;
//# sourceMappingURL=complianceRoutes.js.map