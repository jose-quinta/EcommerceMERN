import { Request, Response } from "express";
import OrderService from "../services/order.service";
import AppError from "../errors/app.error";

const orderService = new OrderService();

export const getOrders = async (req: Request, res: Response) => {
  try {
    const orders = await orderService.getOrders();
    res.json(orders);
  } catch (error) {
    throw new AppError("Error fetching orders", 500);
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = await orderService.getOrderById(Number(id));

    if (!order) {
      throw new AppError(`Order with ID ${id} not found`, 404);
    }

    res.json(order);
  } catch (error) {
    throw new AppError("Error fetching order", 500);
  }
};

export const getOrdersByCustomerId = async (req: Request, res: Response) => {
  try {
    const { customerId } = req.params;
    const orders = await orderService.getOrdersByCustomerId(Number(customerId));
    res.json(orders);
  } catch (error) {
    throw new AppError("Error fetching orders", 500);
  }
};

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { customerId, orderDate, status, totalAmount } = req.body;
    const newOrder = await orderService.createOrder({ 
      customerId, 
      orderDate: orderDate ? new Date(orderDate) : new Date(), 
      status: status || "pending", 
      totalAmount 
    });

    res.status(201).json(newOrder);
  } catch (error) {
    throw new AppError("Error creating order", 500);
  }
};

export const updateOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { orderDate, status, totalAmount } = req.body;

    const updateData: { orderDate?: Date; status?: string; totalAmount?: number } = {};
    if (orderDate) updateData.orderDate = new Date(orderDate);
    if (status) updateData.status = status;
    if (totalAmount !== undefined) updateData.totalAmount = totalAmount;

    const updatedOrder = await orderService.updateOrder(Number(id), updateData);

    if (!updatedOrder) {
      throw new AppError(`Order with ID ${id} not found`, 404);
    }

    res.json(updatedOrder);
  } catch (error) {
    throw new AppError("Error updating order", 500);
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedOrder = await orderService.updateStatus(Number(id), status);

    if (!updatedOrder) {
      throw new AppError(`Order with ID ${id} not found`, 404);
    }

    res.json(updatedOrder);
  } catch (error) {
    throw new AppError("Error updating order status", 500);
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await orderService.deleteOrder(Number(id));

    if (!deleted) {
      throw new AppError(`Order with ID ${id} not found`, 404);
    }

    res.status(204).send();
  } catch (error) {
    throw new AppError("Error deleting order", 500);
  }
};