import { Request, Response } from "express";
import PaymentService from "../services/payment.service";
import AppError from "../errors/app.error";

const paymentService = new PaymentService();

export const getPayments = async (req: Request, res: Response) => {
  const payments = await paymentService.getPayments();
  res.json(payments);
};

export const getPaymentById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const payment = await paymentService.getPaymentById(Number(id));

  if (!payment) {
    throw new AppError(`Payment with ID ${id} not found`, 404);
  }

  res.json(payment);
};

export const getPaymentsByOrderId = async (req: Request, res: Response) => {
  const { orderId } = req.params;
  const payments = await paymentService.getPaymentsByOrderId(Number(orderId));
  res.json(payments);
};

export const createPayment = async (req: Request, res: Response) => {
  const { orderId, paymentDate, paymentMethod, amount, status } = req.body;
  const newPayment = await paymentService.createPayment({ 
    orderId, 
    paymentDate: paymentDate ? new Date(paymentDate) : new Date(), 
    paymentMethod, 
    amount, 
    status: status || "pending" 
  });

  res.status(201).json(newPayment);
};

export const updatePayment = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { paymentDate, paymentMethod, amount, status } = req.body;

  const updateData: { paymentDate?: Date; paymentMethod?: string; amount?: number; status?: string } = {};
  if (paymentDate) updateData.paymentDate = new Date(paymentDate);
  if (paymentMethod) updateData.paymentMethod = paymentMethod;
  if (amount !== undefined) updateData.amount = amount;
  if (status) updateData.status = status;

  const updatedPayment = await paymentService.updatePayment(Number(id), updateData);

  if (!updatedPayment) {
    throw new AppError(`Payment with ID ${id} not found`, 404);
  }

  res.json(updatedPayment);
};

export const updatePaymentStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  const updatedPayment = await paymentService.updateStatus(Number(id), status);

  if (!updatedPayment) {
    throw new AppError(`Payment with ID ${id} not found`, 404);
  }

  res.json(updatedPayment);
};

export const deletePayment = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = await paymentService.deletePayment(Number(id));

  if (!deleted) {
    throw new AppError(`Payment with ID ${id} not found`, 404);
  }

  res.status(204).send();
};