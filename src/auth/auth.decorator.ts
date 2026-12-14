import { Reflector } from '@nestjs/core';
import { createParamDecorator } from '@nestjs/common';

export interface AuthUser {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  role: 'user' | 'admin';
}

export const CurrentUser = createParamDecorator(
  (data: keyof AuthUser | undefined , context) => {
    return context.switchToHttp().getRequest().user;
  }
)
