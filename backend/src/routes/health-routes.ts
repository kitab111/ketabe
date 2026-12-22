import { Router } from 'express';
import { getHealthStatus } from '../controllers/health-controller';

export function createHealthRouter(): Router {
  const router = Router();
  router.get('/', getHealthStatus);
  return router;
}
