import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RedisModule } from './redis/redis.module';
import { SmsModule } from './sms/sms.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [RedisModule, SmsModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}