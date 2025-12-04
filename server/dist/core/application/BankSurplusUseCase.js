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
exports.BankSurplusUseCase = void 0;
const inversify_1 = require("inversify");
const BankEntry_1 = require("@core/domain/BankEntry");
const errors_1 = require("@shared/errors");
const constants_1 = require("@shared/constants");
let BankSurplusUseCase = class BankSurplusUseCase {
    constructor(bankingRepository, complianceRepository) {
        this.bankingRepository = bankingRepository;
        this.complianceRepository = complianceRepository;
    }
    async execute(shipId, year, amount) {
        const compliance = await this.complianceRepository.findByShipAndYear(shipId, year);
        if (!compliance) {
            throw new errors_1.NotFoundError(`No compliance record for ${shipId} in ${year}`);
        }
        if (amount <= constants_1.MIN_BANKABLE_CB) {
            throw new errors_1.ValidationError(`Amount must be greater than ${constants_1.MIN_BANKABLE_CB}`);
        }
        if (amount > compliance.cbGco2eq) {
            throw new errors_1.ValidationError(`Cannot bank more than available CB of ${compliance.cbGco2eq}`);
        }
        const existing = await this.bankingRepository.findByShipAndYear(shipId, year);
        if (existing) {
            existing.amountGco2eq += amount;
            return this.bankingRepository.update(existing);
        }
        const entry = new BankEntry_1.BankEntry({
            id: 0,
            shipId,
            year,
            amountGco2eq: amount,
        });
        return this.bankingRepository.save(entry);
    }
};
exports.BankSurplusUseCase = BankSurplusUseCase;
exports.BankSurplusUseCase = BankSurplusUseCase = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(Symbol.for('IBankingRepository'))),
    __param(1, (0, inversify_1.inject)(Symbol.for('IComplianceRepository'))),
    __metadata("design:paramtypes", [Object, Object])
], BankSurplusUseCase);
//# sourceMappingURL=BankSurplusUseCase.js.map