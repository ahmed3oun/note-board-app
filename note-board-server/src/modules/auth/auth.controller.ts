import { Controller, Post, Body, Res, Req, BadRequestException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDTO } from './dto';
import { SkipThrottle } from '@nestjs/throttler';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('auth')
@SkipThrottle({ skip: false })
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }


  @Post('/signin')
  async singIn(
    @Req() req: FastifyRequest,
    @Res() res: FastifyReply,
  ): Promise<FastifyReply> {
    const token = req.headers.authorization?.split(' ')[1];
    !token && (() => { throw new BadRequestException("Authorization token is required") })();
    const data = await this.authService.signIn(token!);
    return res.code(200).send({
      message: 'Logged In successfully',
      token: data.token,
      user: data.user
    });
  }

  @Post('/signup')
  async singUp(
    @Body() body: SignupDTO,
    @Res() res: FastifyReply,
  ): Promise<FastifyReply> {
    const user = await this.authService.signUp(body);
    return res.code(201).send({
      message: 'User created successfully',
      user,
    });
  }
}
