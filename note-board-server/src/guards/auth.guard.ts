import { CanActivate, ExecutionContext, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import type { FastifyRequest } from 'fastify';
import * as admin from 'firebase-admin';


@Injectable()
export class AuthGuard implements CanActivate {
    private readonly logger = new Logger(AuthGuard.name);

    constructor() { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request: FastifyRequest = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);
        if (!token) {
            throw new UnauthorizedException('Authorization token is required');
        }

        try {
            const decoded = await admin.auth().verifyIdToken(token);
            request.user = {
                id: decoded.uid,
                email: decoded.email!,
                fullname: decoded.name || decoded.email!.split('@')[0]
            };
        } catch (err: unknown | any) {
            throw new UnauthorizedException(err.message);
        }
        return true;
    }

    private extractTokenFromHeader = (request: FastifyRequest): string | undefined => {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    };
}
