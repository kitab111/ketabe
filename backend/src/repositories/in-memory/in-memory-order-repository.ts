import { v4 as generateUuid } from 'uuid';
import { CreateOrderInput, Order, OrderItem } from '../../types/order';
import { OrderRepository } from '../interfaces/order-repository';

function calculateOrderTotalUsd(orderItems: OrderItem[]): number {
  return orderItems.reduce((totalUsd, orderItem) => totalUsd + orderItem.priceUsd, 0);
}

export class InMemoryOrderRepository implements OrderRepository {
  private orders: Order[];

  public constructor() {
    this.orders = [];
  }

  public async findAllOrders(): Promise<Order[]> {
    return this.orders.map((order) => ({
      ...order,
      items: order.items.map((orderItem) => ({ ...orderItem }))
    }));
  }

  public async findOrderById(orderId: string): Promise<Order | null> {
    const matchedOrder = this.orders.find((order) => order.id === orderId);
    if (!matchedOrder) {
      return null;
    }

    return {
      ...matchedOrder,
      items: matchedOrder.items.map((orderItem) => ({ ...orderItem }))
    };
  }

  public async createOrder(input: CreateOrderInput): Promise<Order> {
    const orderItems: OrderItem[] = input.items.map((orderItemInput) => ({
      id: generateUuid(),
      bookId: orderItemInput.bookId,
      title: orderItemInput.title,
      type: orderItemInput.type,
      priceUsd: orderItemInput.priceUsd
    }));

    const newOrder: Order = {
      id: generateUuid(),
      items: orderItems,
      totalUsd: calculateOrderTotalUsd(orderItems),
      createdAt: new Date().toISOString()
    };

    this.orders.unshift(newOrder);
    return {
      ...newOrder,
      items: newOrder.items.map((orderItem) => ({ ...orderItem }))
    };
  }
}
