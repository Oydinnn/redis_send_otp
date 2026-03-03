import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SmsService } from './services/sms.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const smsService = app.get(SmsService);

  // await smsService.sendSMS('Test message', '998901234567');
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
