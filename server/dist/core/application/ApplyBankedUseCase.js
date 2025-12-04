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
exports.ApplyBankedUseCase = void 0;
const inversify_1 = require("inversify");
const errors_1 = require("@shared/errors");
let ApplyBankedUseCase = class ApplyBankedUseCase {
    constructor(bankingRepository) {
        this.bankingRepository = bankingRepository;
    }
    async execute(shipId, year, amount) {
        const available = await this.bankingRepository.findAvailableByShip(shipId);
        if (amount > available) {
            throw new errors_1.ValidationError(`Cannot apply more than available banked amount of ${available}`);
        }
        const bankEntry = await this.bankingRepository.findByShipAndYear(shipId, year);
        if (!bankEntry) {
            throw new errors_1.NotFoundError(`No banked entries for ${shipId}`);
        }
        bankEntry.amountGco2eq -= amount;
        await this.bankingRepository.update(bankEntry);
        return {
            remaining: bankEntry.amountGco2eq,
        };
    }
};
exports.ApplyBankedUseCase = ApplyBankedUseCase;
exports.ApplyBankedUseCase = ApplyBankedUseCase = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(Symbol.for('IBankingRepository'))),
    __metadata("design:paramtypes", [Object])
], ApplyBankedUseCase);
//# sourceMappingURL=ApplyBankedUseCase.js.map