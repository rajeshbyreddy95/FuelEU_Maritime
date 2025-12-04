import { Router } from 'express';
import container from '@infrastructure/di/container';
import { PoolingController } from '@adapters/inbound/http/controllers/PoolingController';

const router = Router();
const controller = container.get<PoolingController>(PoolingController);

router.post('/', (req, res) => controller.createPool(req, res));

export default router;
