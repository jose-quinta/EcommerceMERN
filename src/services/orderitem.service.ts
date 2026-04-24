import OrderItem from "../models/orderitem.model";

export default class OrderItemService {
  async getOrderItems(): Promise<OrderItem[]> {
    return await OrderItem.findAll();
  }

  async getOrderItemById(id: number): Promise<OrderItem | null> {
    return await OrderItem.findByPk(id);
  }

  async getOrderItemsByOrderId(orderId: number): Promise<OrderItem[]> {
    return await OrderItem.findAll({ where: { orderId } });
  }

  async createOrderItem(data: { orderId: number; productId: number; quantity: number; price: number }): Promise<OrderItem> {
    return await OrderItem.create(data);
  }

  async updateOrderItem(id: number, data: { orderId?: number; productId?: number; quantity?: number; price?: number }): Promise<OrderItem | null> {
    const orderItem = await OrderItem.findByPk(id);
    if (!orderItem) {
      return null;
    }
    await orderItem.update(data);
    return orderItem;
  }

  async deleteOrderItem(id: number): Promise<boolean> {
    const deletedCount = await OrderItem.destroy({ where: { id } });
    return deletedCount > 0;
  }

  async deleteOrderItemsByOrderId(orderId: number): Promise<boolean> {
    const deletedCount = await OrderItem.destroy({ where: { orderId } });
    return deletedCount > 0;
  }
}