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
exports.ComplianceController = void 0;
const inversify_1 = require("inversify");
const ComputeComplianceBalanceUseCase_1 = require("@core/application/ComputeComplianceBalanceUseCase");
const GetAdjustedCBUseCase_1 = require("@core/application/GetAdjustedCBUseCase");
let ComplianceController = class ComplianceController {
    constructor(computeComplianceBalanceUseCase, getAdjustedCBUseCase) {
        this.computeComplianceBalanceUseCase = computeComplianceBalanceUseCase;
        this.getAdjustedCBUseCase = getAdjustedCBUseCase;
    }
    async computeComplianceBalance(req, res) {
        try {
            const { shipId, year, routeId } = req.body;
            if (!shipId || !year || !routeId) {
                res.status(400).json({ error: 'shipId, year, and routeId required' });
                return;
            }
            const compliance = await this.computeComplianceBalanceUseCase.execute(shipId, year, routeId);
            res.json({ data: compliance.toPrimitive(), success: true });
        }
        catch (error) {
            const status = error.statusCode || 500;
            res.status(status).json({ error: error.message });
        }
    }
    async getAdjustedCB(req, res) {
        try {
            const { shipId, year } = req.query;
            if (!shipId || !year) {
                res.status(400).json({ error: 'shipId and year required' });
                return;
            }
            const adjusted = await this.getAdjustedCBUseCase.execute(shipId, parseInt(year));
            res.json({ data: { adjustedCB: adjusted }, success: true });
        }
        catch (error) {
            const status = error.statusCode || 500;
            res.status(status).json({ error: error.message });
        }
    }
};
exports.ComplianceController = ComplianceController;
exports.ComplianceController = ComplianceController = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)('ComputeComplianceBalanceUseCase')),
    __param(1, (0, inversify_1.inject)('GetAdjustedCBUseCase')),
    __metadata("design:paramtypes", [ComputeComplianceBalanceUseCase_1.ComputeComplianceBalanceUseCase,
        GetAdjustedCBUseCase_1.GetAdjustedCBUseCase])
], ComplianceController);
//# sourceMappingURL=ComplianceController.js.map