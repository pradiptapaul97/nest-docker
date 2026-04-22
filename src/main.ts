import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import mongoose from "mongoose";

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    await mongoose.connect("mongodb://mongoadmin:password@localhost:27017");
    console.log("Database connected");
    await app.listen(process.env.PORT ?? 3000);
    console.log("Application is running on: ", process.env.PORT ?? 3000);
  } catch (error) {
    console.log("Database connection failed", error);
  }
}
bootstrap();
