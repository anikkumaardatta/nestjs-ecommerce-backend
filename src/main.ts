import 'reflect-metadata'; // এটি মেটাডাটা রিফ্লেকশন সাপোর্ট করার জন্য সবার উপরে থাকতে হবে।
import { NestFactory } from '@nestjs/core'; // NestJS এর কোর ফ্যাক্টরি।
import { AppModule } from './app.module'; // মেইন রুট মডিউল।
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'; // সোয়াগার টুলস।
import { ValidationPipe } from '@nestjs/common'; // ভ্যালিডেশন পাইপ।

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ১. গ্লোবাল ভ্যালিডেশন পাইপ সেটআপ
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // ২. সোয়াগার (Swagger) কনফিগারেশন
  const config = new DocumentBuilder()
    .setTitle('NestJS Clean API')
    .setDescription('Detailed Bangla Explanation of NestJS internals.')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Application is running on: http://localhost:${port}/api`);
}
bootstrap();
