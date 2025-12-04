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
exports.BankingController = void 0;
const inversify_1 = require("inversify");
const BankSurplusUseCase_1 = require("@core/application/BankSurplusUseCase");
const ApplyBankedUseCase_1 = require("@core/application/ApplyBankedUseCase");
let BankingController = class BankingController {
    constructor(bankSurplusUseCase, applyBankedUseCase) {
        this.bankSurplusUseCase = bankSurplusUseCase;
        this.applyBankedUseCase = applyBankedUseCase;
    }
    async bankSurplus(req, res) {
        try {
            const { shipId, year, amount } = req.body;
            if (!shipId || !year || amount === undefined) {
                res.status(400).json({ error: 'shipId, year, and amount required' });
                return;
            }
            const banked = await this.bankSurplusUseCase.execute(shipId, year, amount);
            res.json({ data: banked.toPrimitive(), success: true });
        }
        catch (error) {
            const status = error.statusCode || 400;
            res.status(status).json({ error: error.message });
        }
    }
    async applyBanked(req, res) {
        try {
            const { shipId, year, amount } = req.body;
            if (!shipId || !year || amount === undefined) {
                res.status(400).json({ error: 'shipId, year, and amount required' });
                return;
            }
            const result = await this.applyBankedUseCase.execute(shipId, year, amount);
            res.json({ data: result, success: true });
        }
        catch (error) {
            const status = error.statusCode || 400;
            res.status(status).json({ error: error.message });
        }
    }
};
exports.BankingController = BankingController;
exports.BankingController = BankingController = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)('BankSurplusUseCase')),
    __param(1, (0, inversify_1.inject)('ApplyBankedUseCase')),
    __metadata("design:paramtypes", [BankSurplusUseCase_1.BankSurplusUseCase,
        ApplyBankedUseCase_1.ApplyBankedUseCase])
], BankingController);
//# sourceMappingURL=BankingController.js.map