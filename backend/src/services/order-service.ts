import { OrderRepository } from '../repositories/interfaces/order-repository';
import { ApplicationError } from '../types/api';
import { CreateOrderInput, Order } from '../types/order';
import { assertValidUuid } from '../validators/uuid-validator';

export class OrderService {
  private readonly orderRepository: OrderRepository;

  public constructor(orderRepository: OrderRepository) {
    this.orderRepository = orderRepository;
  }

  public async getOrders(): Promise<Order[]> {
    return this.orderRepository.findAllOrders();
  }

  public async getOrderById(orderId: string): Promise<Order> {
    assertValidUuid(orderId, 'order');

    const order = await this.orderRepository.findOrderById(orderId);
    if (!order) {
      throw new ApplicationError('Order not found.', 404);
    }

    return order;
  }

  public async createOrder(input: CreateOrderInput): Promise<Order> {
    return this.orderRepository.createOrder(input);
  }
}
