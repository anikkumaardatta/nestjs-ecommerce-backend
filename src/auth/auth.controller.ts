import { Controller, Post, Body } from '@nestjs/common'; // রিকোয়েস্ট হ্যান্ডলিং ডেকোরেটরস।
import { AuthService } from './auth.service'; // অথ সার্ভিস ইম্পোর্ট।
import { CreateUserDto } from '../user/dto/create-user.dto'; // ইউজার রেজিস্ট্রেশন ডিটিও।
import { ApiTags, ApiOperation, ApiProperty } from '@nestjs/swagger'; // সোয়াগার টুলস।
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator'; // ভ্যালিডেশন ডেকোরেটরস।

// লগইন করার সময় ইনপুট ডাটা কেমন হবে তা বুঝানোর জন্য একটি ক্লাস।
class LoginDto {
  @ApiProperty({ example: 'amit@example.com' }) // সোয়াগারে উদাহরন।
  @IsEmail({}, { message: 'সঠিক ইমেইল এড্রেস দিন' }) // ইমেইল ভ্যালিডেশন।
  email: string;

  @ApiProperty({ example: 'password123' }) // সোয়াগারে উদাহরন।
  @IsNotEmpty({ message: 'পাসওয়ার্ড খালি রাখা যাবে না' }) // খালি থাকা যাবে না।
  @MinLength(6, { message: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে' }) // মিনিমাম লেংথ চেক।
  password: string;
}

@ApiTags('Auth') // সোয়াগার পেজে এই কন্ট্রোলারকে 'Auth' হিসেবে দেখাবে।
@Controller('auth') // এই ক্লাসের সব রুটের আগে 'auth/' থাকবে।
export class AuthController {
  constructor(private readonly authService: AuthService) {} // সার্ভিস ইনজেক্ট করা হচ্ছে।

  @Post('register') // POST /auth/register
  @ApiOperation({ summary: 'নতুন ইউজার রেজিস্ট্রেশন করুন (পাবলিক)' })
  register(@Body() createUserDto: CreateUserDto) {
    return this.authService.register(createUserDto); // রেজিস্ট্রেশন লজিক কল করা।
  }

  @Post('login') // POST /auth/login
  @ApiOperation({ summary: 'লগইন করে টোকেন সংগ্রহ করুন (পাবলিক)' })
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto); // লগইন লজিক কল করা।
  }
}

/*
BEHIND THE SCENES:
১. এই কন্ট্রোলারটি পাবলিক (Public), অর্থাৎ এর জন্য কোনো টোকেন লাগে না।
২. LoginDto-তে @IsEmail() বা @IsNotEmpty() ব্যবহার করা হয়েছে কারণ main.ts-এ whitelist: true দেওয়া আছে।
৩. যদি ভ্যালিডেশন ডেকোরেটর না থাকে, তবে NestJS ওই ডাটাগুলোকে "Non-whitelisted" মনে করে আটকে দেয়।
*/
