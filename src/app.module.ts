import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { RedisModule } from './redis/redis.module';
import { VerificationModule } from './verification/verification.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    UsersModule,
    RedisModule,
    VerificationModule,
  ],
  // controllers: [AppController],
  // providers: [AppService, RedisService],
})
export class AppModule {}
