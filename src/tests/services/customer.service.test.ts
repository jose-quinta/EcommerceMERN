import { describe, it, expect, vi, beforeEach } from "vitest";
import CustomerService from "../../services/customer.service";

vi.mock("../../models/auth/customer.model", () => ({
  default: {
    findAll: vi.fn(),
    findByPk: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    destroy: vi.fn(),
  },
}));

describe("CustomerService", () => {
  let customerService: CustomerService;
  const mockCustomer = { id: 1, userId: 1, name: "John", update: vi.fn(), destroy: vi.fn() };

  beforeEach(() => {
    customerService = new CustomerService();
    vi.clearAllMocks();
  });

  describe("getCustomers", () => {
    it("should return all customers", async () => {
      const Customer = await import("../../models/auth/customer.model");
      (Customer.default.findAll as ReturnType<typeof vi.fn>).mockResolvedValue([mockCustomer]);

      const result = await customerService.getCustomers();

      expect(result).toEqual([mockCustomer]);
    });
  });

  describe("getCustomerById", () => {
    it("should return customer by id", async () => {
      const Customer = await import("../../models/auth/customer.model");
      (Customer.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(mockCustomer);

      const result = await customerService.getCustomerById(1);

      expect(result).toEqual(mockCustomer);
    });

    it("should return null for non-existent customer", async () => {
      const Customer = await import("../../models/auth/customer.model");
      (Customer.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const result = await customerService.getCustomerById(999);

      expect(result).toBeNull();
    });
  });

  describe("getCustomerByUserId", () => {
    it("should return customer by user id", async () => {
      const Customer = await import("../../models/auth/customer.model");
      (Customer.default.findOne as ReturnType<typeof vi.fn>).mockResolvedValue(mockCustomer);

      const result = await customerService.getCustomerByUserId(1);

      expect(result).toEqual(mockCustomer);
    });
  });

  describe("createCustomer", () => {
    it("should create a customer", async () => {
      const Customer = await import("../../models/auth/customer.model");
      (Customer.default.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockCustomer);

      const result = await customerService.createCustomer({
        userId: 1,
        name: "John",
        lastName: "Doe",
        phone: "1234567890",
        dateBirth: new Date(),
      });

      expect(result).toEqual(mockCustomer);
    });
  });

  describe("updateCustomer", () => {
    it("should update customer", async () => {
      const Customer = await import("../../models/auth/customer.model");
      (Customer.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(mockCustomer);

      const result = await customerService.updateCustomer(1, { name: "Jane" });

      expect(mockCustomer.update).toHaveBeenCalledWith({ name: "Jane" });
    });

    it("should return null if customer not found", async () => {
      const Customer = await import("../../models/auth/customer.model");
      (Customer.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const result = await customerService.updateCustomer(999, { name: "Jane" });

      expect(result).toBeNull();
    });
  });

  describe("deleteCustomer", () => {
    it("should delete customer", async () => {
      const Customer = await import("../../models/auth/customer.model");
      (Customer.default.destroy as ReturnType<typeof vi.fn>).mockResolvedValue(1);

      const result = await customerService.deleteCustomer(1);

      expect(result).toBe(true);
    });

    it("should return false if customer not deleted", async () => {
      const Customer = await import("../../models/auth/customer.model");
      (Customer.default.destroy as ReturnType<typeof vi.fn>).mockResolvedValue(0);

      const result = await customerService.deleteCustomer(999);

      expect(result).toBe(false);
    });
  });
});