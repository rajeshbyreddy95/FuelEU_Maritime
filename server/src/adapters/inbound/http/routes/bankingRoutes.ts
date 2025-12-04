import { Router } from 'express';
import container from '@infrastructure/di/container';
import { BankingController } from '@adapters/inbound/http/controllers/BankingController';

const router = Router();
const controller = container.get<BankingController>(BankingController);

router.post('/surplus', (req, res) => controller.bankSurplus(req, res));
router.post('/apply', (req, res) => controller.applyBanked(req, res));

export default router;
