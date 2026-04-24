import AppError from "../errors/app.error";

export const validateId = (name: string, id: number, other?: number): void => {
  if (!id || id <= 0) {
    throw AppError.badRequest(`${name} ID is required and must be a positive number`);
  }

  if (!Number.isInteger(id)) {
    throw AppError.badRequest(`${name} ID must be an integer`);
  }

  if (other !== undefined && id !== other) {
    throw AppError.badRequest(`${name} ID in the URL does not match the ID in the request body`);
  }
};

export const parseId = (id: string | undefined, name: string): number => {
  if (!id) {
    throw AppError.badRequest(`${name} ID is required`);
  }

  const parsed = parseInt(id, 10);

  if (isNaN(parsed) || parsed <= 0) {
    throw AppError.badRequest(`${name} ID must be a valid positive number`);
  }

  return parsed;
};