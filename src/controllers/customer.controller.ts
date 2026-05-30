import { Request, Response } from "express";
import CustomerService from "../services/customer.service";
import AppError from "../errors/app.error";

const customerService = new CustomerService();

export const getCustomers = async (req: Request, res: Response) => {
  const customers = await customerService.getCustomers();
  res.json(customers);
};

export const getCustomerByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params;
  const customer = await customerService.getCustomerByUserId(Number(userId));

  if (!customer) {
    throw new AppError(`Customer for user ${userId} not found`, 404);
  }

  res.json(customer);
};

export const getCustomerById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const customer = await customerService.getCustomerById(Number(id));

  if (!customer) {
    throw new AppError(`Customer with ID ${id} not found`, 404);
  }

  res.json(customer);
};

export const createCustomer = async (req: Request, res: Response) => {
  const { userId, name, lastName, phone, dateBirth } = req.body;
  const newCustomer = await customerService.createCustomer({
    userId,
    name,
    lastName,
    phone: phone ?? undefined,
    dateBirth: dateBirth ? new Date(dateBirth) : undefined,
  });

  res.status(201).json(newCustomer);
};

export const updateCustomer = async (req: Request, res: Response) => {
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
};

export const deleteCustomer = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = await customerService.deleteCustomer(Number(id));

  if (!deleted) {
    throw new AppError(`Customer with ID ${id} not found`, 404);
  }

  res.status(204).send();
};