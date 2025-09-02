import { Injectable, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import { MESSAGES } from './constants';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User) private userRepository: Repository<User>,
        private jwtService: JwtService,
    ) {}

    async register(username: string, email: string, password: string) {
        try {
            const userExists = await this.userRepository.findOneBy({ email });
            if (userExists) {
                throw new BadRequestException(MESSAGES.USER_ALREADY_EXISTS);
            }

            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = this.userRepository.create({ username, email, password: hashedPassword });
            await this.userRepository.save(newUser);

            return { message: MESSAGES.USER_REGISTERED };
        } catch (error) {
          
            throw new InternalServerErrorException(error.message || 'Something went wrong');
        }
    }

    async login(email: string, password: string) {
        try {
            const user = await this.userRepository.findOneBy({ email });
            if (!user) {
                throw new BadRequestException(MESSAGES.INVALID_CREDENTIALS);
            }

            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                throw new BadRequestException(MESSAGES.INVALID_CREDENTIALS);
            }

            const token = this.jwtService.sign({ id: user.id, email: user.email });
            return { message: MESSAGES.LOGIN_SUCCESS, token };
        } catch (error) {
           
            throw new InternalServerErrorException(error.message || 'Something went wrong');
        }
    }
}
