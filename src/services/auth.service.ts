import jwt from "jsonwebtoken";
import { createAccessToken, createRefreshToken, parseExpiration } from "../helpers/create.token.helper";

import User from "../models/auth/user.model";
import Token from "../models/auth/token.model";

import { REFRESH_TOKEN_SECRET, REFRESH_TOKEN_EXPIRATION } from "../bootstrap";

export default class AuthService {
  async login(username: string, password: string): Promise<{ accessToken: string, refreshToken: string } | null> {
    const user = await User.findOne({ where: { username }, include: ['role'] });
    if (!user)
      return null;

    if (!await user.checkPassword(password))
      return null;

    const accessToken = createAccessToken({ id: user.id, username: user.username, role: user.role.name, tokenVersion: user.tokenVersion });
    const refreshToken = createRefreshToken({ id: user.id, username: user.username, role: user.role.name, tokenVersion: user.tokenVersion });

    await Token.create({
      userId: user.id,
      accessToken: accessToken,
      refreshToken: refreshToken,
      issuedAt: new Date(),
      expiresAt: new Date(Date.now() + parseExpiration(REFRESH_TOKEN_EXPIRATION) * 1000),
      isRevoked: false,
    });

    return { accessToken, refreshToken };
  }

  async refreshToken(token: string): Promise<{ accessToken: string } | null> {
    try {
      const payload = jwt.verify(token, REFRESH_TOKEN_SECRET as string) as any;
      const user = await User.findByPk(payload.id);
      if (!user)
        return null;

      if (user.tokenVersion !== payload.tokenVersion)
        return null;

      const storedToken = await Token.findOne({ where: { refreshToken: token, isRevoked: false } });
      if (!storedToken)
        return null;

      const accessToken = createAccessToken({ id: user.id, username: user.username, role: payload.role, tokenVersion: user.tokenVersion });
      return { accessToken };
    } catch (error) {
      return null;
    }
  }

  async logout(refreshToken: string): Promise<boolean> {
    const token = await Token.findOne({ where: { refreshToken } });
    if (!token) {
      return false;
    }
    await token.update({ isRevoked: true });
    return true;
  }

  async revokeAllUserTokens(userId: number): Promise<void> {
    await Token.update(
      { isRevoked: true },
      { where: { userId, isRevoked: false } }
    );
  }
};