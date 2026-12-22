import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { Express } from 'express';
import helmet from 'helmet';
import { environment } from './config/environment';
import { AuthController } from './controllers/auth-controller';
import { BookController } from './controllers/book-controller';
import { BookRequestController } from './controllers/book-request-controller';
import { ExportController } from './controllers/export-controller';
import { OfferController } from './controllers/offer-controller';
import { OrderController } from './controllers/order-controller';
import { createInitialBooks, createInitialOffers } from './data/initial-seed-data';
import { handleApplicationError } from './middleware/error-handler-middleware';
import { handleNotFoundRoute } from './middleware/not-found-middleware';
import { generalApiRateLimiter } from './middleware/rate-limiters';
import { InMemoryBookRepository } from './repositories/in-memory/in-memory-book-repository';
import { InMemoryBookRequestRepository } from './repositories/in-memory/in-memory-book-request-repository';
import { InMemoryOfferRepository } from './repositories/in-memory/in-memory-offer-repository';
import { InMemoryOrderRepository } from './repositories/in-memory/in-memory-order-repository';
import { BookRepository } from './repositories/interfaces/book-repository';
import { BookRequestRepository } from './repositories/interfaces/book-request-repository';
import { OfferRepository } from './repositories/interfaces/offer-repository';
import { OrderRepository } from './repositories/interfaces/order-repository';
import { createApiRouter } from './routes/api-router';
import { AuthService } from './services/auth-service';
import { BookRequestService } from './services/book-request-service';
import { BookService } from './services/book-service';
import { ExportService } from './services/export-service';
import { OfferService } from './services/offer-service';
import { OrderService } from './services/order-service';

function createRepositories(): {
  bookRepository: BookRepository;
  offerRepository: OfferRepository;
  bookRequestRepository: BookRequestRepository;
  orderRepository: OrderRepository;
} {
  // Replace these in-memory implementations with PostgreSQL repositories once DATABASE_URL is integrated.
  return {
    bookRepository: new InMemoryBookRepository(createInitialBooks()),
    offerRepository: new InMemoryOfferRepository(createInitialOffers()),
    bookRequestRepository: new InMemoryBookRequestRepository(),
    orderRepository: new InMemoryOrderRepository()
  };
}

export function createApplication(): Express {
  const application = express();
  const repositories = createRepositories();

  const authService = new AuthService();
  const bookService = new BookService(repositories.bookRepository);
  const offerService = new OfferService(repositories.offerRepository);
  const bookRequestService = new BookRequestService(repositories.bookRequestRepository);
  const orderService = new OrderService(repositories.orderRepository);
  const exportService = new ExportService(repositories.bookRepository, repositories.offerRepository);

  const authController = new AuthController(authService);
  const bookController = new BookController(bookService);
  const offerController = new OfferController(offerService);
  const bookRequestController = new BookRequestController(bookRequestService);
  const orderController = new OrderController(orderService);
  const exportController = new ExportController(exportService);

  application.use(helmet());
  application.use(
    cors({
      origin: environment.allowedOrigins,
      credentials: true
    })
  );
  application.use(cookieParser());
  application.use(express.json({ limit: '5mb' }));

  application.use('/api', generalApiRateLimiter);
  application.use(
    '/api',
    createApiRouter({
      authService,
      authController,
      bookController,
      offerController,
      bookRequestController,
      orderController,
      exportController
    })
  );

  application.use(handleNotFoundRoute);
  application.use(handleApplicationError);

  return application;
}
