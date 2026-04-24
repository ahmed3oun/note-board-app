import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { FirebaseModule } from '@modules/firebase/firebase.module';

@Module({
  controllers: [AuthController],
  providers: [AuthService],
  imports: [
    FirebaseModule
  ],
  exports: [AuthModule]
})
export class AuthModule {}
