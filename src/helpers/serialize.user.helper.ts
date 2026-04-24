import { TokenPayload } from "./create.token.helper";

interface UserWithRole {
  id: number;
  username: string;
  role: {
    name: string;
  };
}

export const serializeUser = (user: UserWithRole): TokenPayload => {
  return {
    id: user.id,
    username: user.username,
    role: user.role.name,
  };
};