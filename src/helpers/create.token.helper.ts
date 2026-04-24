import jwt from "jsonwebtoken";
import auth from "../config/auth.config";

export interface TokenPayload {
  id: number;
  username: string;
  role: string;
  tokenVersion?: number;
}

export const parseExpiration = (expiration: string): number => {
  const regex = /^(\d+)([smhd])$/;
  const match = regex.exec(expiration);

  if (!match) {
    return parseInt(expiration, 10) || 900;
  }

  const value = parseInt(match[1]!, 10);
  const unit = match[2]!;

  const multipliers: Record<string, number> = {
    s: 1,
    m: 60,
    h: 3600,
    d: 86400,
  };

  return value * (multipliers[unit] ?? 60);
};

export const createAccessToken = (payload: TokenPayload): string => {
  const secret = auth.accessTokenSecret;

  const options: jwt.SignOptions = { expiresIn: parseExpiration(auth.accessTokenExpiration) };
  return jwt.sign(payload, secret, options);
};

export const createRefreshToken = (payload: TokenPayload): string => {
  const secret = auth.refreshTokenSecret;

  const options: jwt.SignOptions = { expiresIn: parseExpiration(auth.refreshTokenExpiration) };
  return jwt.sign(payload, secret, options);
};