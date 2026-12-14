import { createParamDecorator } from '@nestjs/common';
import { Role } from '../generated/prisma/enums.js';

export interface AuthUser {
  id: string;
  name: string | null;
  email: string | null;
  phone: number | null;
  role: Role;
  createdAt: Date;
}

export const CurrentUser = createParamDecorator<keyof AuthUser | undefined>(
  (data, context) => {
    const request = context.switchToHttp().getRequest<{
      user?: AuthUser;
    }>();
    return data ? request.user?.[data] : request.user;
  },
);
