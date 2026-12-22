import { NextFunction, Request, Response } from 'express';
import { OrderService } from '../services/order-service';
import { ApiResponse } from '../types/api';
import { Order } from '../types/order';
import { parseCreateOrderInput } from '../validators/order-validator';

export class OrderController {
  private readonly orderService: OrderService;

  public constructor(orderService: OrderService) {
    this.orderService = orderService;
  }

  public getOrders = async (_request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const orders = await this.orderService.getOrders();
      const payload: ApiResponse<Order[]> = {
        isSuccess: true,
        data: orders
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public getOrderById = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const order = await this.orderService.getOrderById(request.params.orderId);
      const payload: ApiResponse<Order> = {
        isSuccess: true,
        data: order
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };

  public createOrder = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const orderInput = parseCreateOrderInput(request.body);
      const createdOrder = await this.orderService.createOrder(orderInput);
      const payload: ApiResponse<Order> = {
        isSuccess: true,
        data: createdOrder,
        message: 'Order created successfully.'
      };
      response.status(201).json(payload);
    } catch (error) {
      next(error);
    }
  };
}
