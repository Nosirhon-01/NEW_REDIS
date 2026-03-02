import { Injectable } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';
import { SmsService } from '../sms/sms.service';
import { generateOtp } from './otp.util';

@Injectable()
export class AuthService {
  constructor(
    private readonly redis: RedisService,
    private readonly sms: SmsService,
  ) {}

  async sendOtp(phone: string) {
    const otp = generateOtp();

    await this.redis.set(`otp:${phone}`, otp, 120);

    await this.sms.sendSms(
      phone,
      `Tasdiqlash kodi: ${otp}`,
    );

    return { message: 'SMS yuborildi' };
  }
}