import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('send-otp')
  sendOtp(@Body('phone') phone: string) {
    return this.auth.sendOtp(phone);
  }
}