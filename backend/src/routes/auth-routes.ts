import { Router } from 'express';
import { AuthController } from '../controllers/auth-controller';
import { authRateLimiter } from '../middleware/rate-limiters';

export function createAuthRouter(authController: AuthController): Router {
  const router = Router();

  router.post('/login', authRateLimiter, authController.loginAdmin);
  router.post('/logout', authController.logoutAdmin);
  router.get('/status', authController.getAuthStatus);

  return router;
}
