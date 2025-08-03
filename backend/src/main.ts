import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    
    // Enable CORS for frontend
    app.enableCors({
      origin: process.env.FRONTEND_URL || 'http://localhost:3000',
      credentials: true,
    });
    
    // Global validation pipe
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      transform: true,
    }));
    
    // Global prefix for API routes
    app.setGlobalPrefix('api');
    
    const port = process.env.PORT || 3001;
    await app.listen(port);
    console.log(`🚀 Application is running on: http://localhost:${port}`);
    console.log(`📊 MongoDB URI: ${process.env.MONGODB_URI ? 'Configured' : 'NOT CONFIGURED'}`);
  } catch (error) {
    console.error('❌ Failed to start application:', error.message);
    if (error.message.includes('MongoDB')) {
      console.error('🔧 MongoDB Connection Issues:');
      console.error('1. Check your MONGODB_URI in backend/.env');
      console.error('2. Ensure your Atlas cluster is running');
      console.error('3. Verify your IP address is whitelisted in Atlas');
      console.error('4. Check your username and password');
    }
    process.exit(1);
  }
}
bootstrap(); 