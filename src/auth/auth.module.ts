import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { RedisModule } from '../redis/redis.module';
import { SmsModule } from '../sms/sms.module';

@Module({
  imports: [RedisModule, SmsModule],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}