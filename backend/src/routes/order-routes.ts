import { RequestHandler, Router } from 'express';
import { OrderController } from '../controllers/order-controller';
import { publicSubmissionRateLimiter } from '../middleware/rate-limiters';

export function createOrderRouter(
  orderController: OrderController,
  requireAdminSession: RequestHandler
): Router {
  const router = Router();

  router.get('/', requireAdminSession, orderController.getOrders);
  router.get('/:orderId', requireAdminSession, orderController.getOrderById);
  router.post('/', publicSubmissionRateLimiter, orderController.createOrder);

  return router;
}
