import { Request, Response } from "express";
import OrderItemService from "../services/orderitem.service";
import AppError from "../errors/app.error";

const orderItemService = new OrderItemService();

export const getOrderItems = async (req: Request, res: Response) => {
  try {
    const orderItems = await orderItemService.getOrderItems();
    res.json(orderItems);
  } catch (error) {
    throw new AppError("Error fetching order items", 500);
  }
};

export const getOrderItemById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const orderItem = await orderItemService.getOrderItemById(Number(id));

    if (!orderItem) {
      throw new AppError(`Order item with ID ${id} not found`, 404);
    }

    res.json(orderItem);
  } catch (error) {
    throw new AppError("Error fetching order item", 500);
  }
};

export const getOrderItemsByOrderId = async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;
    const orderItems = await orderItemService.getOrderItemsByOrderId(Number(orderId));
    res.json(orderItems);
  } catch (error) {
    throw new AppError("Error fetching order items", 500);
  }
};

export const createOrderItem = async (req: Request, res: Response) => {
  try {
    const { orderId, productId, quantity, price } = req.body;
    const newOrderItem = await orderItemService.createOrderItem({ orderId, productId, quantity, price });

    res.status(201).json(newOrderItem);
  } catch (error) {
    throw new AppError("Error creating order item", 500);
  }
};

export const updateOrderItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { quantity, price } = req.body;

    const updatedOrderItem = await orderItemService.updateOrderItem(Number(id), { quantity, price });

    if (!updatedOrderItem) {
      throw new AppError(`Order item with ID ${id} not found`, 404);
    }

    res.json(updatedOrderItem);
  } catch (error) {
    throw new AppError("Error updating order item", 500);
  }
};

export const deleteOrderItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await orderItemService.deleteOrderItem(Number(id));

    if (!deleted) {
      throw new AppError(`Order item with ID ${id} not found`, 404);
    }

    res.status(204).send();
  } catch (error) {
    throw new AppError("Error deleting order item", 500);
  }
};