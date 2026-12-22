import { Router } from 'express';
import { AuthController } from '../controllers/auth-controller';
import { BookController } from '../controllers/book-controller';
import { BookRequestController } from '../controllers/book-request-controller';
import { ExportController } from '../controllers/export-controller';
import { OfferController } from '../controllers/offer-controller';
import { OrderController } from '../controllers/order-controller';
import { createAdminAuthMiddleware } from '../middleware/admin-auth-middleware';
import { AuthService } from '../services/auth-service';
import { createAuthRouter } from './auth-routes';
import { createBookRequestRouter } from './book-request-routes';
import { createBookRouter } from './book-routes';
import { createExportRouter } from './export-routes';
import { createHealthRouter } from './health-routes';
import { createOfferRouter } from './offer-routes';
import { createOrderRouter } from './order-routes';

export interface ApiRouterDependencies {
  authService: AuthService;
  authController: AuthController;
  bookController: BookController;
  offerController: OfferController;
  bookRequestController: BookRequestController;
  orderController: OrderController;
  exportController: ExportController;
}

export function createApiRouter(dependencies: ApiRouterDependencies): Router {
  const apiRouter = Router();
  const requireAdminSession = createAdminAuthMiddleware(dependencies.authService);

  apiRouter.use('/health', createHealthRouter());
  apiRouter.use('/auth', createAuthRouter(dependencies.authController));
  apiRouter.use('/books', createBookRouter(dependencies.bookController, requireAdminSession));
  apiRouter.use('/offers', createOfferRouter(dependencies.offerController, requireAdminSession));
  apiRouter.use(
    '/book-requests',
    createBookRequestRouter(dependencies.bookRequestController, requireAdminSession)
  );
  apiRouter.use('/orders', createOrderRouter(dependencies.orderController, requireAdminSession));
  apiRouter.use('/exports', createExportRouter(dependencies.exportController, requireAdminSession));

  return apiRouter;
}
