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
exports.ComputeComplianceBalanceUseCase = void 0;
const inversify_1 = require("inversify");
const ShipCompliance_1 = require("@core/domain/ShipCompliance");
const utils_1 = require("@shared/utils");
const errors_1 = require("@shared/errors");
let ComputeComplianceBalanceUseCase = class ComputeComplianceBalanceUseCase {
    constructor(complianceRepository, routeRepository) {
        this.complianceRepository = complianceRepository;
        this.routeRepository = routeRepository;
    }
    async execute(shipId, year, routeId) {
        const route = await this.routeRepository.findByRouteId(routeId);
        if (!route) {
            throw new errors_1.NotFoundError(`Route ${routeId} not found`);
        }
        const cb = (0, utils_1.calculateComplianceBalance)(route.ghgIntensity, route.fuelConsumption);
        let compliance = await this.complianceRepository.findByShipAndYear(shipId, year);
        if (!compliance) {
            compliance = new ShipCompliance_1.ShipCompliance({ id: 0, shipId, year, cbGco2eq: cb });
            return this.complianceRepository.save(compliance);
        }
        compliance.cbGco2eq = cb;
        return this.complianceRepository.update(compliance);
    }
};
exports.ComputeComplianceBalanceUseCase = ComputeComplianceBalanceUseCase;
exports.ComputeComplianceBalanceUseCase = ComputeComplianceBalanceUseCase = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(Symbol.for('IComplianceRepository'))),
    __param(1, (0, inversify_1.inject)(Symbol.for('IRouteRepository'))),
    __metadata("design:paramtypes", [Object, Object])
], ComputeComplianceBalanceUseCase);
//# sourceMappingURL=ComputeComplianceBalanceUseCase.js.map