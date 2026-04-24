import {
  ACCESS_TOKEN_SECRET,
  ACCESS_TOKEN_EXPIRATION,
  REFRESH_TOKEN_SECRET,
  REFRESH_TOKEN_EXPIRATION
} from "../bootstrap";

interface AuthConfig {
  accessTokenSecret: string;
  accessTokenExpiration: string;
  refreshTokenSecret: string;
  refreshTokenExpiration: string;
}

const auth: AuthConfig = {
  accessTokenSecret: ACCESS_TOKEN_SECRET ?? "default-secret-change-me",
  accessTokenExpiration: ACCESS_TOKEN_EXPIRATION ?? "15m",
  refreshTokenSecret: REFRESH_TOKEN_SECRET ?? "default-refresh-secret-change-me",
  refreshTokenExpiration: REFRESH_TOKEN_EXPIRATION ?? "7d",
} as const;

export default auth;