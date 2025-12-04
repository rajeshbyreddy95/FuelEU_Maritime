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
exports.CompareRoutesUseCase = void 0;
const inversify_1 = require("inversify");
const utils_1 = require("@shared/utils");
const errors_1 = require("@shared/errors");
let CompareRoutesUseCase = class CompareRoutesUseCase {
    constructor(routeRepository) {
        this.routeRepository = routeRepository;
    }
    async execute() {
        const baseline = await this.routeRepository.findBaseline();
        if (!baseline) {
            throw new errors_1.NotFoundError('No baseline route set');
        }
        const allRoutes = await this.routeRepository.findAll();
        const otherRoutes = allRoutes.filter((r) => r.id !== baseline.id);
        return otherRoutes.map((route) => ({
            routeId: route.routeId,
            vesselType: route.vesselType,
            fuelType: route.fuelType,
            baselineIntensity: baseline.ghgIntensity,
            comparisonIntensity: route.ghgIntensity,
            percentDiff: (0, utils_1.calculatePercentDifference)(route.ghgIntensity, baseline.ghgIntensity),
            compliant: (0, utils_1.isCompliant)(route.ghgIntensity),
        }));
    }
};
exports.CompareRoutesUseCase = CompareRoutesUseCase;
exports.CompareRoutesUseCase = CompareRoutesUseCase = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(Symbol.for('IRouteRepository'))),
    __metadata("design:paramtypes", [Object])
], CompareRoutesUseCase);
//# sourceMappingURL=CompareRoutesUseCase.js.map