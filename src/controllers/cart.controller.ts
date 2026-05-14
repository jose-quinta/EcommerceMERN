import { Request, Response } from "express";
import CartService from "../services/cart.service";
import AppError from "../errors/app.error";

const cartService = new CartService();

export const getCarts = async (req: Request, res: Response) => {
  try {
    const carts = await cartService.getCarts();
    res.json(carts);
  } catch (error) {
    throw new AppError("Error fetching carts", 500);
  }
};

export const getCartById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const cart = await cartService.getCartById(Number(id));

    if (!cart) {
      throw new AppError(`Cart with ID ${id} not found`, 404);
    }

    res.json(cart);
  } catch (error) {
    throw new AppError("Error fetching cart", 500);
  }
};

export const getCartByCustomerId = async (req: Request, res: Response) => {
  try {
    const { customerId } = req.params;
    const cart = await cartService.getCartByCustomerId(Number(customerId));

    if (!cart) {
      throw new AppError(`Cart for customer ${customerId} not found`, 404);
    }

    res.json(cart);
  } catch (error) {
    throw new AppError("Error fetching cart", 500);
  }
};

export const createCart = async (req: Request, res: Response) => {
  try {
    const { customerId } = req.body;
    const existing = await cartService.getCartByCustomerId(customerId);
    if (existing) {
      res.status(200).json(existing);
      return;
    }
    const newCart = await cartService.createCart({ customerId });

    res.status(201).json(newCart);
  } catch (error) {
    throw new AppError("Error creating cart", 500);
  }
};

export const updateCart = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { customerId } = req.body;

    const updatedCart = await cartService.updateCart(Number(id), { customerId });

    if (!updatedCart) {
      throw new AppError(`Cart with ID ${id} not found`, 404);
    }

    res.json(updatedCart);
  } catch (error) {
    throw new AppError("Error updating cart", 500);
  }
};

export const deleteCart = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await cartService.deleteCart(Number(id));

    if (!deleted) {
      throw new AppError(`Cart with ID ${id} not found`, 404);
    }

    res.status(204).send();
  } catch (error) {
    throw new AppError("Error deleting cart", 500);
  }
};