"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const container_1 = __importDefault(require("@infrastructure/di/container"));
const RouteController_1 = require("@adapters/inbound/http/controllers/RouteController");
const router = (0, express_1.Router)();
const controller = container_1.default.get(RouteController_1.RouteController);
router.get('/', (req, res) => controller.getAllRoutes(req, res));
router.post('/:routeId/baseline', (req, res) => controller.setBaseline(req, res));
router.get('/comparison', (req, res) => controller.compareRoutes(req, res));
exports.default = router;
//# sourceMappingURL=routeRoutes.js.map