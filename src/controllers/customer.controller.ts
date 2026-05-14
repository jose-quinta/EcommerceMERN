import { Request, Response } from "express";
import CustomerService from "../services/customer.service";
import AppError from "../errors/app.error";

const customerService = new CustomerService();

export const getCustomers = async (req: Request, res: Response) => {
  try {
    const customers = await customerService.getCustomers();
    res.json(customers);
  } catch (error) {
    throw new AppError("Error fetching customers", 500);
  }
};

export const getCustomerById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const customer = await customerService.getCustomerById(Number(id));

    if (!customer) {
      throw new AppError(`Customer with ID ${id} not found`, 404);
    }

    res.json(customer);
  } catch (error) {
    throw new AppError("Error fetching customer", 500);
  }
};

export const createCustomer = async (req: Request, res: Response) => {
  try {
    const { userId, name, lastName, phone, dateBirth } = req.body;
    const newCustomer = await customerService.createCustomer({
      userId,
      name,
      lastName,
      phone: phone ?? undefined,
      dateBirth: dateBirth ? new Date(dateBirth) : undefined,
    });

    res.status(201).json(newCustomer);
  } catch (error) {
    throw new AppError("Error creating customer", 500);
  }
};

export const updateCustomer = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, lastName, phone, dateBirth } = req.body;

    const updateData: { name?: string; lastName?: string; phone?: string; dateBirth?: Date } = {};
    if (name !== undefined) updateData.name = name;
    if (lastName !== undefined) updateData.lastName = lastName;
    if (phone !== undefined) updateData.phone = phone;
    if (dateBirth !== undefined) updateData.dateBirth = new Date(dateBirth);

    const updatedCustomer = await customerService.updateCustomer(Number(id), updateData);

    if (!updatedCustomer) {
      throw new AppError(`Customer with ID ${id} not found`, 404);
    }

    res.json(updatedCustomer);
  } catch (error) {
    throw new AppError("Error updating customer", 500);
  }
};

export const deleteCustomer = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await customerService.deleteCustomer(Number(id));

    if (!deleted) {
      throw new AppError(`Customer with ID ${id} not found`, 404);
    }

    res.status(204).send();
  } catch (error) {
    throw new AppError("Error deleting customer", 500);
  }
};