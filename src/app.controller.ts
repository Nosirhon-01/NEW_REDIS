import { Controller, Get } from '@nestjs/common';
import { RedisService } from './redis/redis.service';

@Controller()
export class AppController {
  constructor(private readonly redis: RedisService) {}

  @Get('redis-test')
  async redisTest() {
    await this.redis.set('hello', 'redis works', 60);
    const value = await this.redis.get('hello');
    return { value };
  }
}