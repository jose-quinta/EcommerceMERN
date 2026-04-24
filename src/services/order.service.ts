import Order from "../models/order.model";

export default class OrderService {
  async getOrders(): Promise<Order[]> {
    return await Order.findAll();
  }

  async getOrderById(id: number): Promise<Order | null> {
    return await Order.findByPk(id);
  }

  async getOrdersByCustomerId(customerId: number): Promise<Order[]> {
    return await Order.findAll({ where: { customerId } });
  }

  async createOrder(data: { customerId: number; orderDate: Date; status: string; totalAmount: number }): Promise<Order> {
    return await Order.create(data);
  }

  async updateOrder(id: number, data: { customerId?: number; orderDate?: Date; status?: string; totalAmount?: number }): Promise<Order | null> {
    const order = await Order.findByPk(id);
    if (!order) {
      return null;
    }
    await order.update(data);
    return order;
  }

  async updateStatus(id: number, status: string): Promise<Order | null> {
    const order = await Order.findByPk(id);
    if (!order) {
      return null;
    }
    await order.update({ status });
    return order;
  }

  async deleteOrder(id: number): Promise<boolean> {
    const deletedCount = await Order.destroy({ where: { id } });
    return deletedCount > 0;
  }
}