"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const container_1 = __importDefault(require("@infrastructure/di/container"));
const PoolingController_1 = require("@adapters/inbound/http/controllers/PoolingController");
const router = (0, express_1.Router)();
const controller = container_1.default.get(PoolingController_1.PoolingController);
router.post('/', (req, res) => controller.createPool(req, res));
exports.default = router;
//# sourceMappingURL=poolingRoutes.js.map