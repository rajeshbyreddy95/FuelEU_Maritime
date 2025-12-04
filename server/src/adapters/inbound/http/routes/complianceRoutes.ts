import { Router } from 'express';
import container from '@infrastructure/di/container';
import { ComplianceController } from '@adapters/inbound/http/controllers/ComplianceController';

const router = Router();
const controller = container.get<ComplianceController>(ComplianceController);

router.post('/cb', (req, res) => controller.computeComplianceBalance(req, res));
router.get('/adjusted-cb', (req, res) => controller.getAdjustedCB(req, res));

export default router;
