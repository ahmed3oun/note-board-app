import { Controller, Get, InternalServerErrorException, Logger, Res } from '@nestjs/common';
import type { FastifyReply } from 'fastify';

@Controller()
export class AppController {
  private readonly logger = new Logger(AppController.name);

  constructor() { }

  @Get('health')
  health(@Res() response: FastifyReply) {
    try {
      this.logger.log(`Health check requested`);

      return response
        .code(200)
        .send({
          status: 'ok'
        })
    } catch (error: unknown | any) {
      this.logger.error(`Error occurred while checking health: ${error.message}`);
      throw new InternalServerErrorException('An error occured while checking health')
    }
  }
}
