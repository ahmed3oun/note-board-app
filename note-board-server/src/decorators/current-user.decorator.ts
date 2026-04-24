import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from '@src/types';
import type { FastifyRequest } from "fastify";

declare module 'fastify' {
    interface FastifyRequest {
        user?: User;
    }
}

export const CurrentUser = createParamDecorator((data: string | undefined, context: ExecutionContext) => {
    const request: FastifyRequest = context.switchToHttp().getRequest();
    return (data && request.user) ? request.user[data] : request.user;
});
