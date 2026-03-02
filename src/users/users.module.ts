import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { RedisService } from 'src/redis/redis.service';

@Module({
  imports:[],
  controllers: [UsersController],
  providers: [UsersService, RedisService]
})
export class UsersModule {}
