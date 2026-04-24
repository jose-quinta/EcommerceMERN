import Cart from "../models/cart.model";

export default class CartService {
  async getCarts(): Promise<Cart[]> {
    return await Cart.findAll();
  }

  async getCartById(id: number): Promise<Cart | null> {
    return await Cart.findByPk(id);
  }

  async getCartByCustomerId(customerId: number): Promise<Cart | null> {
    return await Cart.findOne({ where: { customerId } });
  }

  async createCart(data: { customerId: number }): Promise<Cart> {
    return await Cart.create(data);
  }

  async updateCart(id: number, data: { customerId?: number }): Promise<Cart | null> {
    const cart = await Cart.findByPk(id);
    if (!cart) {
      return null;
    }
    await cart.update(data);
    return cart;
  }

  async deleteCart(id: number): Promise<boolean> {
    const deletedCount = await Cart.destroy({ where: { id } });
    return deletedCount > 0;
  }
}