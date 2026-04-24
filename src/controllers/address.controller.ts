import { Request, Response } from "express";
import AddressService from "../services/address.service";
import AppError from "../errors/app.error";

const addressService = new AddressService();

export const getAddresses = async (req: Request, res: Response) => {
  try {
    const addresses = await addressService.getAddresses();
    res.json(addresses);
  } catch (error) {
    throw new AppError("Error fetching addresses", 500);
  }
};

export const getAddressById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const address = await addressService.getAddressById(Number(id));

    if (!address) {
      throw new AppError(`Address with ID ${id} not found`, 404);
    }

    res.json(address);
  } catch (error) {
    throw new AppError("Error fetching address", 500);
  }
};

export const getAddressesByCustomerId = async (req: Request, res: Response) => {
  try {
    const { customerId } = req.params;
    const addresses = await addressService.getAddressesByCustomerId(Number(customerId));
    res.json(addresses);
  } catch (error) {
    throw new AppError("Error fetching addresses", 500);
  }
};

export const createAddress = async (req: Request, res: Response) => {
  try {
    const { customerId, street, city, state, zipCode, country } = req.body;
    const newAddress = await addressService.createAddress({ customerId, street, city, state, zipCode, country });

    res.status(201).json(newAddress);
  } catch (error) {
    throw new AppError("Error creating address", 500);
  }
};

export const updateAddress = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { street, city, state, zipCode, country } = req.body;

    const updatedAddress = await addressService.updateAddress(Number(id), { street, city, state, zipCode, country });

    if (!updatedAddress) {
      throw new AppError(`Address with ID ${id} not found`, 404);
    }

    res.json(updatedAddress);
  } catch (error) {
    throw new AppError("Error updating address", 500);
  }
};

export const deleteAddress = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await addressService.deleteAddress(Number(id));

    if (!deleted) {
      throw new AppError(`Address with ID ${id} not found`, 404);
    }

    res.status(204).send();
  } catch (error) {
    throw new AppError("Error deleting address", 500);
  }
};