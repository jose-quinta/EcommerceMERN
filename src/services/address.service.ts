import Address from "../models/auth/address.model";

export default class AddressService {
  async getAddresses(): Promise<Address[]> {
    return await Address.findAll();
  }

  async getAddressById(id: number): Promise<Address | null> {
    return await Address.findByPk(id);
  }

  async getAddressesByCustomerId(customerId: number): Promise<Address[]> {
    return await Address.findAll({ where: { customerId } });
  }

  async createAddress(data: { customerId: number; street: string; city: string; state: string; zipCode: string; country: string }): Promise<Address> {
    return await Address.create(data);
  }

  async updateAddress(id: number, data: { customerId?: number; street?: string; city?: string; state?: string; zipCode?: string; country?: string }): Promise<Address | null> {
    const address = await Address.findByPk(id);
    if (!address) {
      return null;
    }
    await address.update(data);
    return address;
  }

  async deleteAddress(id: number): Promise<boolean> {
    const deletedCount = await Address.destroy({ where: { id } });
    return deletedCount > 0;
  }
}