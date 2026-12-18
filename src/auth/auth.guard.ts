import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { SupabaseService } from '../supabase/supabase.service.js';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private logger: Logger,
    private prismaService: PrismaService,
    private supabaseService: SupabaseService,
  ) {}
  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const [scheme, token] = (request.headers.authorization ?? '')
      .trim()
      .split(/\s+/);
    if (scheme?.toLowerCase() !== 'bearer' || !token)
      throw new UnauthorizedException('Missing Token');
    const { data, error } =
      await this.supabaseService.client.auth.getUser(token);

    if (!data || error) {
      this.logger.info(error?.message);
      throw new Error();
    }

    const profile = await this.prismaService.profile.findUnique({
      where: { id: data.user?.id },
    });

    request.user = {
      ...profile,
      id: data.user.id,
      email: data.user.email ?? null,
    };
    return true;
  }
}
