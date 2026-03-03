import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { RedisService } from 'src/redis/redis.service';
import { SmsService } from 'src/services/sms.service';

@Module({
  imports:[],
  controllers: [UsersController],
  providers: [UsersService, RedisService, SmsService]
})
export class UsersModule {}
