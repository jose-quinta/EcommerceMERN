import { Request, Response } from "express";
import CartItemService from "../services/cartitem.service";
import AppError from "../errors/app.error";

const cartItemService = new CartItemService();

export const getCartItems = async (req: Request, res: Response) => {
  try {
    const cartItems = await cartItemService.getCartItems();
    res.json(cartItems);
  } catch (error) {
    throw new AppError("Error fetching cart items", 500);
  }
};

export const getCartItemById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const cartItem = await cartItemService.getCartItemById(Number(id));

    if (!cartItem) {
      throw new AppError(`Cart item with ID ${id} not found`, 404);
    }

    res.json(cartItem);
  } catch (error) {
    throw new AppError("Error fetching cart item", 500);
  }
};

export const getCartItemsByCartId = async (req: Request, res: Response) => {
  try {
    const { cartId } = req.params;
    const cartItems = await cartItemService.getCartItemsByCartId(Number(cartId));
    res.json(cartItems);
  } catch (error) {
    throw new AppError("Error fetching cart items", 500);
  }
};

export const createCartItem = async (req: Request, res: Response) => {
  try {
    const { cartId, productId, quantity } = req.body;
    const newCartItem = await cartItemService.createCartItem({ cartId, productId, quantity });

    res.status(201).json(newCartItem);
  } catch (error) {
    throw new AppError("Error creating cart item", 500);
  }
};

export const updateCartItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    const updatedCartItem = await cartItemService.updateQuantity(Number(id), quantity);

    if (!updatedCartItem) {
      throw new AppError(`Cart item with ID ${id} not found`, 404);
    }

    res.json(updatedCartItem);
  } catch (error) {
    throw new AppError("Error updating cart item", 500);
  }
};

export const deleteCartItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await cartItemService.deleteCartItem(Number(id));

    if (!deleted) {
      throw new AppError(`Cart item with ID ${id} not found`, 404);
    }

    res.status(204).send();
  } catch (error) {
    throw new AppError("Error deleting cart item", 500);
  }
};