// import { Injectable, OnModuleInit } from '@nestjs/common';
// import Redis from "ioredis"

// @Injectable()
// export class RedisService implements OnModuleInit{
//   private client: Redis
//   onModuleInit() {
//     this.client = new Redis({
//       host: process.env.HOST || 'localhost'
//     })
//   }
//   async set(key:string, value:number){
//     await this.client.set(key, value, "EX", 120)
//   }
//   async get(key:string){
//     return this.client.get(key)
//   }
//   async del(key: string){
//     this.client.del(key)
//   }
// }


import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit {
  private client: Redis;

  constructor(private configService: ConfigService) {}

  onModuleInit() {
    this.client = new Redis({
      host: this.configService.get<string>('REDIS_HOST') || 'localhost',
      port: this.configService.get<number>('REDIS_PORT') || 6379,
    });
  }

  async set(key: string, value: string) {
    await this.client.set(key, value, 'EX', 120);
  }

  async get(key: string) {
    return await this.client.get(key);
  }

  async del(key: string) {
    await this.client.del(key);
  }
}