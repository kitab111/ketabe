import { RequestHandler, Router } from 'express';
import { OfferController } from '../controllers/offer-controller';
import { writeRateLimiter } from '../middleware/rate-limiters';

export function createOfferRouter(
  offerController: OfferController,
  requireAdminSession: RequestHandler
): Router {
  const router = Router();

  router.get('/', offerController.getOffers);
  router.get('/active', offerController.getActiveOffers);
  router.get('/visibility', offerController.getOfferVisibility);
  router.patch('/visibility', requireAdminSession, writeRateLimiter, offerController.updateOfferVisibility);
  router.post('/', requireAdminSession, writeRateLimiter, offerController.createOffer);
  router.delete('/:offerId', requireAdminSession, writeRateLimiter, offerController.deleteOffer);

  return router;
}
