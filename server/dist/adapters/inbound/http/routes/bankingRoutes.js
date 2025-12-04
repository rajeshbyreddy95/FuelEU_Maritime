"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const container_1 = __importDefault(require("@infrastructure/di/container"));
const BankingController_1 = require("@adapters/inbound/http/controllers/BankingController");
const router = (0, express_1.Router)();
const controller = container_1.default.get(BankingController_1.BankingController);
router.post('/surplus', (req, res) => controller.bankSurplus(req, res));
router.post('/apply', (req, res) => controller.applyBanked(req, res));
exports.default = router;
//# sourceMappingURL=bankingRoutes.js.map