import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from '../user/dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  // ইউজার রেজিস্ট্রেশন
  async register(createUserDto: CreateUserDto) {
    const existingUser = await this.userService.findByEmail(createUserDto.email);
    if (existingUser) {
      throw new BadRequestException('User already exists with this email');
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);

    const user = await this.userService.create({
      ...createUserDto,
      password: hashedPassword,
    });

    return { message: 'User registered successfully', user };
  }

  // ইউজার লগইন
  async login(loginDto: any) {
    const { email, password } = loginDto;

    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // টোকেনের ভেতরে ইউজারের আইডি, ইমেইল এবং রোল (role) ঢুকানো হচ্ছে।
    const payload = { 
      sub: user.id, 
      email: user.email, 
      role: user.role // এখানে রোলটি সেট করা হচ্ছে যা পরবর্তীতে গার্ড ব্যবহার করবে।
    };
    
    const accessToken = await this.jwtService.signAsync(payload);

    return {
      message: 'Login successful',
      access_token: accessToken,
    };
  }
}

/*
BEHIND THE SCENES:
১. পেলোড (Payload) এ রোল যোগ করার ফলে ফ্রন্টএন্ড বা অন্য সার্ভিসগুলোও জানতে পারবে ইউজারের পাওয়ার কী।
২. এটি গার্ডকে ডাটাবেজ হিট না করেই ইউজারের পারমিশন চেক করতে সাহায্য করে (Stateless Auth)।
*/
