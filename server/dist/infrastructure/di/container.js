"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const inversify_1 = require("inversify");
const PostgresRouteRepository_1 = require("@adapters/outbound/postgres/PostgresRouteRepository");
const PostgresComplianceRepository_1 = require("@adapters/outbound/postgres/PostgresComplianceRepository");
const PostgresBankingRepository_1 = require("@adapters/outbound/postgres/PostgresBankingRepository");
const PostgresPoolRepository_1 = require("@adapters/outbound/postgres/PostgresPoolRepository");
const GetRoutesUseCase_1 = require("@core/application/GetRoutesUseCase");
const SetBaselineRouteUseCase_1 = require("@core/application/SetBaselineRouteUseCase");
const CompareRoutesUseCase_1 = require("@core/application/CompareRoutesUseCase");
const ComputeComplianceBalanceUseCase_1 = require("@core/application/ComputeComplianceBalanceUseCase");
const GetAdjustedCBUseCase_1 = require("@core/application/GetAdjustedCBUseCase");
const BankSurplusUseCase_1 = require("@core/application/BankSurplusUseCase");
const ApplyBankedUseCase_1 = require("@core/application/ApplyBankedUseCase");
const CreatePoolUseCase_1 = require("@core/application/CreatePoolUseCase");
const RouteController_1 = require("@adapters/inbound/http/controllers/RouteController");
const ComplianceController_1 = require("@adapters/inbound/http/controllers/ComplianceController");
const BankingController_1 = require("@adapters/inbound/http/controllers/BankingController");
const PoolingController_1 = require("@adapters/inbound/http/controllers/PoolingController");
const container = new inversify_1.Container();
// Repositories
container.bind(Symbol.for('IRouteRepository')).to(PostgresRouteRepository_1.PostgresRouteRepository);
container
    .bind(Symbol.for('IComplianceRepository'))
    .to(PostgresComplianceRepository_1.PostgresComplianceRepository);
container.bind(Symbol.for('IBankingRepository')).to(PostgresBankingRepository_1.PostgresBankingRepository);
container.bind(Symbol.for('IPoolRepository')).to(PostgresPoolRepository_1.PostgresPoolRepository);
// Use Cases
container.bind('GetRoutesUseCase').to(GetRoutesUseCase_1.GetRoutesUseCase);
container.bind('SetBaselineRouteUseCase').to(SetBaselineRouteUseCase_1.SetBaselineRouteUseCase);
container.bind('CompareRoutesUseCase').to(CompareRoutesUseCase_1.CompareRoutesUseCase);
container
    .bind('ComputeComplianceBalanceUseCase')
    .to(ComputeComplianceBalanceUseCase_1.ComputeComplianceBalanceUseCase);
container.bind('GetAdjustedCBUseCase').to(GetAdjustedCBUseCase_1.GetAdjustedCBUseCase);
container.bind('BankSurplusUseCase').to(BankSurplusUseCase_1.BankSurplusUseCase);
container.bind('ApplyBankedUseCase').to(ApplyBankedUseCase_1.ApplyBankedUseCase);
container.bind('CreatePoolUseCase').to(CreatePoolUseCase_1.CreatePoolUseCase);
// Controllers
container.bind(RouteController_1.RouteController).toSelf();
container.bind(ComplianceController_1.ComplianceController).toSelf();
container.bind(BankingController_1.BankingController).toSelf();
container.bind(PoolingController_1.PoolingController).toSelf();
exports.default = container;
//# sourceMappingURL=container.js.map