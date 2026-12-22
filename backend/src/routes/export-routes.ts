import { RequestHandler, Router } from 'express';
import { ExportController } from '../controllers/export-controller';
import { writeRateLimiter } from '../middleware/rate-limiters';

export function createExportRouter(
  exportController: ExportController,
  requireAdminSession: RequestHandler
): Router {
  const router = Router();

  router.get('/catalog', requireAdminSession, writeRateLimiter, exportController.getCatalogExport);

  return router;
}
