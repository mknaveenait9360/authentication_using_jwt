import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from './entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]), // 👈 registers User repository
    JwtModule.register({
  secret: process.env.JWT_SECRET || "15210722843e8a7d754c1f918c482e97025c05083605b2ae06e245dbfe2fb1be673e989822456e75d022cf53c0b1c9d8c7c7404eed33b27e8e69e814c2a6dce3",
  signOptions: { expiresIn: '1d' },
}),
  ],
  providers: [AuthService],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
