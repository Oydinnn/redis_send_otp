import { Injectable } from '@nestjs/common';
import { RedisService } from 'src/redis/redis.service';
import { SmsService } from 'src/services/sms.service';

@Injectable()
export class UsersService {
  constructor(private redisService: RedisService,
    private readonly smsService: SmsService
  ) {}



  // async sendTest() {
  //   const res = await this.smsService.sendSMS('Test message', '998901234567');
  //   console.log(res);
  // }


  async getOtp(key: any) {
    const session = await this.redisService.get(key.email);
    return {
      success: true,
      message: session,
    };
  }


  async createUser(payload: any) {
    let otpCode = Math.floor(Math.random() * 99999);
    await this.redisService.set(payload.email, otpCode.toString());

    return {
      success: true,
      message: 'otp code sended',
    };
  }



  async deleteOtp(key: any){
    await this.redisService.del(key.email)

    return{
      success: true,
      message: 'otp deleted'
    }
  }
}
