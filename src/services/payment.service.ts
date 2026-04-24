import Payment from "../models/payment.model";

export default class PaymentService {
  async getPayments(): Promise<Payment[]> {
    return await Payment.findAll();
  }

  async getPaymentById(id: number): Promise<Payment | null> {
    return await Payment.findByPk(id);
  }

  async getPaymentsByOrderId(orderId: number): Promise<Payment[]> {
    return await Payment.findAll({ where: { orderId } });
  }

  async createPayment(data: { orderId: number; paymentDate: Date; paymentMethod: string; amount: number; status: string }): Promise<Payment> {
    return await Payment.create(data);
  }

  async updatePayment(id: number, data: { orderId?: number; paymentDate?: Date; paymentMethod?: string; amount?: number; status?: string }): Promise<Payment | null> {
    const payment = await Payment.findByPk(id);
    if (!payment) {
      return null;
    }
    await payment.update(data);
    return payment;
  }

  async updateStatus(id: number, status: string): Promise<Payment | null> {
    const payment = await Payment.findByPk(id);
    if (!payment) {
      return null;
    }
    await payment.update({ status });
    return payment;
  }

  async deletePayment(id: number): Promise<boolean> {
    const deletedCount = await Payment.destroy({ where: { id } });
    return deletedCount > 0;
  }
}