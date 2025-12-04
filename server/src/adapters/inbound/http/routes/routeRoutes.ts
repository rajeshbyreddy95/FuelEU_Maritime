import { Router } from 'express';
import container from '@infrastructure/di/container';
import { RouteController } from '@adapters/inbound/http/controllers/RouteController';

const router = Router();
const controller = container.get<RouteController>(RouteController);

router.get('/', (req, res) => controller.getAllRoutes(req, res));
router.post('/:routeId/baseline', (req, res) => controller.setBaseline(req, res));
router.get('/comparison', (req, res) => controller.compareRoutes(req, res));

export default router;
