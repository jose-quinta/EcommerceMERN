import CartItem from "../models/cartitem.model";

export default class CartItemService {
  async getCartItems(): Promise<CartItem[]> {
    return await CartItem.findAll();
  }

  async getCartItemById(id: number): Promise<CartItem | null> {
    return await CartItem.findByPk(id);
  }

  async getCartItemsByCartId(cartId: number): Promise<CartItem[]> {
    return await CartItem.findAll({ where: { cartId } });
  }

  async getCartItemByCartAndProduct(cartId: number, productId: number): Promise<CartItem | null> {
    return await CartItem.findOne({ where: { cartId, productId } });
  }

  async createCartItem(data: { cartId: number; productId: number; quantity: number }): Promise<CartItem> {
    return await CartItem.create(data);
  }

  async updateCartItem(id: number, data: { cartId?: number; productId?: number; quantity?: number }): Promise<CartItem | null> {
    const cartItem = await CartItem.findByPk(id);
    if (!cartItem) {
      return null;
    }
    await cartItem.update(data);
    return cartItem;
  }

  async updateQuantity(id: number, quantity: number): Promise<CartItem | null> {
    const cartItem = await CartItem.findByPk(id);
    if (!cartItem) {
      return null;
    }
    await cartItem.update({ quantity });
    return cartItem;
  }

  async deleteCartItem(id: number): Promise<boolean> {
    const deletedCount = await CartItem.destroy({ where: { id } });
    return deletedCount > 0;
  }

  async clearCartItems(cartId: number): Promise<boolean> {
    const deletedCount = await CartItem.destroy({ where: { cartId } });
    return deletedCount > 0;
  }
}