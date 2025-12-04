import 'reflect-metadata';
import { Container } from 'inversify';
import { IRouteRepository } from '@core/ports/IRouteRepository';
import { IComplianceRepository } from '@core/ports/IComplianceRepository';
import { IBankingRepository } from '@core/ports/IBankingRepository';
import { IPoolRepository } from '@core/ports/IPoolRepository';
import { PostgresRouteRepository } from '@adapters/outbound/postgres/PostgresRouteRepository';
import { PostgresComplianceRepository } from '@adapters/outbound/postgres/PostgresComplianceRepository';
import { PostgresBankingRepository } from '@adapters/outbound/postgres/PostgresBankingRepository';
import { PostgresPoolRepository } from '@adapters/outbound/postgres/PostgresPoolRepository';
import { GetRoutesUseCase } from '@core/application/GetRoutesUseCase';
import { SetBaselineRouteUseCase } from '@core/application/SetBaselineRouteUseCase';
import { CompareRoutesUseCase } from '@core/application/CompareRoutesUseCase';
import { ComputeComplianceBalanceUseCase } from '@core/application/ComputeComplianceBalanceUseCase';
import { GetAdjustedCBUseCase } from '@core/application/GetAdjustedCBUseCase';
import { BankSurplusUseCase } from '@core/application/BankSurplusUseCase';
import { ApplyBankedUseCase } from '@core/application/ApplyBankedUseCase';
import { CreatePoolUseCase } from '@core/application/CreatePoolUseCase';
import { RouteController } from '@adapters/inbound/http/controllers/RouteController';
import { ComplianceController } from '@adapters/inbound/http/controllers/ComplianceController';
import { BankingController } from '@adapters/inbound/http/controllers/BankingController';
import { PoolingController } from '@adapters/inbound/http/controllers/PoolingController';

const container = new Container();

// Repositories
container.bind<IRouteRepository>(Symbol.for('IRouteRepository')).to(PostgresRouteRepository);
container
  .bind<IComplianceRepository>(Symbol.for('IComplianceRepository'))
  .to(PostgresComplianceRepository);
container.bind<IBankingRepository>(Symbol.for('IBankingRepository')).to(PostgresBankingRepository);
container.bind<IPoolRepository>(Symbol.for('IPoolRepository')).to(PostgresPoolRepository);

// Use Cases
container.bind<GetRoutesUseCase>('GetRoutesUseCase').to(GetRoutesUseCase);
container.bind<SetBaselineRouteUseCase>('SetBaselineRouteUseCase').to(SetBaselineRouteUseCase);
container.bind<CompareRoutesUseCase>('CompareRoutesUseCase').to(CompareRoutesUseCase);
container
  .bind<ComputeComplianceBalanceUseCase>('ComputeComplianceBalanceUseCase')
  .to(ComputeComplianceBalanceUseCase);
container.bind<GetAdjustedCBUseCase>('GetAdjustedCBUseCase').to(GetAdjustedCBUseCase);
container.bind<BankSurplusUseCase>('BankSurplusUseCase').to(BankSurplusUseCase);
container.bind<ApplyBankedUseCase>('ApplyBankedUseCase').to(ApplyBankedUseCase);
container.bind<CreatePoolUseCase>('CreatePoolUseCase').to(CreatePoolUseCase);

// Controllers
container.bind<RouteController>(RouteController).toSelf();
container.bind<ComplianceController>(ComplianceController).toSelf();
container.bind<BankingController>(BankingController).toSelf();
container.bind<PoolingController>(PoolingController).toSelf();

export default container;
