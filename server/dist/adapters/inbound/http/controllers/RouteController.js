"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RouteController = void 0;
const inversify_1 = require("inversify");
const GetRoutesUseCase_1 = require("@core/application/GetRoutesUseCase");
const SetBaselineRouteUseCase_1 = require("@core/application/SetBaselineRouteUseCase");
const CompareRoutesUseCase_1 = require("@core/application/CompareRoutesUseCase");
let RouteController = class RouteController {
    constructor(getRoutesUseCase, setBaselineRouteUseCase, compareRoutesUseCase) {
        this.getRoutesUseCase = getRoutesUseCase;
        this.setBaselineRouteUseCase = setBaselineRouteUseCase;
        this.compareRoutesUseCase = compareRoutesUseCase;
    }
    async getAllRoutes(_req, res) {
        try {
            const routes = await this.getRoutesUseCase.execute();
            res.json({ data: routes.map((r) => r.toPrimitive()), success: true });
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async setBaseline(req, res) {
        try {
            const { routeId } = req.params;
            const result = await this.setBaselineRouteUseCase.execute(routeId);
            res.json({ data: result.toPrimitive(), success: true });
        }
        catch (error) {
            const status = error.statusCode || 400;
            res.status(status).json({ error: error.message });
        }
    }
    async compareRoutes(_req, res) {
        try {
            const comparison = await this.compareRoutesUseCase.execute();
            res.json({
                data: comparison.map((c) => ({
                    routeId: c.routeId,
                    vesselType: c.vesselType,
                    fuelType: c.fuelType,
                    baselineIntensity: c.baselineIntensity,
                    comparisonIntensity: c.comparisonIntensity,
                    percentDiff: c.percentDiff,
                    compliant: c.compliant,
                })),
                success: true,
            });
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};
exports.RouteController = RouteController;
exports.RouteController = RouteController = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)('GetRoutesUseCase')),
    __param(1, (0, inversify_1.inject)('SetBaselineRouteUseCase')),
    __param(2, (0, inversify_1.inject)('CompareRoutesUseCase')),
    __metadata("design:paramtypes", [GetRoutesUseCase_1.GetRoutesUseCase,
        SetBaselineRouteUseCase_1.SetBaselineRouteUseCase,
        CompareRoutesUseCase_1.CompareRoutesUseCase])
], RouteController);
//# sourceMappingURL=RouteController.js.map