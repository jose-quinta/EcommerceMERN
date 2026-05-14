import Customer from "../models/auth/customer.model";

export default class CustomerService {
  async getCustomers(): Promise<Customer[]> {
    return await Customer.findAll();
  }

  async getCustomerById(id: number): Promise<Customer | null> {
    return await Customer.findByPk(id);
  }

  async getCustomerByUserId(userId: number): Promise<Customer | null> {
    return await Customer.findOne({ where: { userId } });
  }

  async createCustomer(data: { userId: number; name: string; lastName: string; phone?: string; dateBirth?: Date }): Promise<Customer> {
    const { phone, dateBirth, ...required } = data;
    const createData: Record<string, unknown> = { ...required };
    if (phone !== undefined) createData.phone = phone;
    if (dateBirth !== undefined) createData.dateBirth = dateBirth;
    return await Customer.create(createData as any);
  }

  async updateCustomer(id: number, data: { userId?: number; name?: string; lastName?: string; phone?: string; dateBirth?: Date }): Promise<Customer | null> {
    const customer = await Customer.findByPk(id);
    if (!customer) {
      return null;
    }
    await customer.update(data);
    return customer;
  }

  async deleteCustomer(id: number): Promise<boolean> {
    const deletedCount = await Customer.destroy({ where: { id } });
    return deletedCount > 0;
  }
}