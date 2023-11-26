import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const token = req.headers['authorization']?.replace(/^Bearer /, '');
    // TODO: share this with services/api somehow
    return !!process.env.ADMIN_TOKEN && token === process.env.ADMIN_TOKEN;
  }
}
