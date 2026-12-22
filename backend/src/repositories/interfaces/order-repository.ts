import { CreateOrderInput, Order } from '../../types/order';

export interface OrderRepository {
  findAllOrders(): Promise<Order[]>;
  findOrderById(orderId: string): Promise<Order | null>;
  createOrder(input: CreateOrderInput): Promise<Order>;
}
