import { RequestHandler, Router } from 'express';
import { BookController } from '../controllers/book-controller';
import { writeRateLimiter } from '../middleware/rate-limiters';

export function createBookRouter(
  bookController: BookController,
  requireAdminSession: RequestHandler
): Router {
  const router = Router();

  router.get('/', bookController.getBooks);
  router.get('/:bookId', bookController.getBookById);
  router.post('/', requireAdminSession, writeRateLimiter, bookController.createBook);
  router.put('/:bookId', requireAdminSession, writeRateLimiter, bookController.updateBook);
  router.delete('/:bookId', requireAdminSession, writeRateLimiter, bookController.deleteBook);

  return router;
}
