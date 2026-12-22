import { RequestHandler, Router } from 'express';
import { BookRequestController } from '../controllers/book-request-controller';
import { publicSubmissionRateLimiter } from '../middleware/rate-limiters';

export function createBookRequestRouter(
  bookRequestController: BookRequestController,
  requireAdminSession: RequestHandler
): Router {
  const router = Router();

  router.get('/', requireAdminSession, bookRequestController.getBookRequests);
  router.post('/', publicSubmissionRateLimiter, bookRequestController.createBookRequest);

  return router;
}
