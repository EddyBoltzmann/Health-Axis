import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  private readonly logger = new Logger(AuditLogInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<{ method: string; url: string; user?: { sub: string } }>();
    const started = Date.now();
    return next.handle().pipe(
      tap(() => {
        this.logger.log(`${request.method} ${request.url} user=${request.user?.sub ?? 'anonymous'} ${Date.now() - started}ms`);
      }),
    );
  }
}
