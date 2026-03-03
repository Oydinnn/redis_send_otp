import { Body, Controller, Delete, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { SmsService } from '../services/sms.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly userService: UsersService,
    private readonly smsService: SmsService,
  ) {}

  @Get()
  getOtp(@Body() key: string) {
    return this.userService.getOtp(key);
  }

  @Post()
  createUser(@Body() payload: any) {
    return this.userService.createUser(payload);
  }

  @Delete()
  deleteOtp(@Body() key: any) {
    return this.userService.deleteOtp(key);
  }

  // @Post('send-sms')
  // async sendTestSMS() {
  //   const result = await this.smsService.sendSMS(
  //     'Test message',
  //     '998901234567',
  //   );
  //   return { success: result };
  // }
}
