import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

function addNumbers(a: number, b: number): number {
  return a + b;
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const sum = addNumbers(2, 3);
  console.log(`Simple function result: ${sum}`);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();




