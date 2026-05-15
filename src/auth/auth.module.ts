import { Module } from '@nestjs/common'; // নেস্টজেএস মডিউল ডেকোরেটর।
import { AuthService } from './auth.service'; // অথ সার্ভিস ইম্পোর্ট।
import { AuthController } from './auth.controller'; // অথ কন্ট্রোলার ইম্পোর্ট।
import { UserModule } from '../user/user.module'; // ইউজার সার্ভিস ব্যবহারের জন্য ইউজার মডিউল ইম্পোর্ট।
import { PassportModule } from '@nestjs/passport'; // অথেনটিকেশন স্ট্র্যাটেজি ব্যবহারের জন্য পাসপোর্ট মডিউল।
import { JwtModule } from '@nestjs/jwt'; // জে-ডব্লিউ-টি টোকেন জেনারেট এবং ভেরিফাই করার মডিউল।
import { JwtStrategy } from './strategies/jwt.strategy'; // জে-ডব্লিউ-টি ভ্যালিডেশন লজিক ইম্পোর্ট।
import { ConfigModule, ConfigService } from '@nestjs/config'; // কনফিগারেশন হ্যান্ডেল করার জন্য।

@Module({
  imports: [
    UserModule, // ইউজার সার্ভিসের এক্সেস পাওয়ার জন্য এটি ইম্পোর্ট করা জরুরি।
    PassportModule.register({ defaultStrategy: 'jwt' }), // পাসপোর্টকে ডিফল্টভাবে 'jwt' ব্যবহার করতে বলা হচ্ছে।
    JwtModule.registerAsync({ // এসিনক্রোনাসভাবে জে-ডব্লিউ-টি কনফিগার করা হচ্ছে (এনভায়রনমেন্ট ফাইল থেকে ভ্যালু নেওয়ার জন্য)।
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET') || 'secretKey', // টোকেন এনক্রিপ্ট করার সিক্রেট কি।
        signOptions: { expiresIn: '1h' }, // টোকেনটির মেয়াদ ১ ঘণ্টা সেট করা হচ্ছে।
      }),
    }),
  ],
  controllers: [AuthController], // এই মডিউলের কন্ট্রোলার।
  providers: [AuthService, JwtStrategy], // সার্ভিস এবং স্ট্র্যাটেজি প্রোভাইডার হিসেবে রেজিস্টার করা হচ্ছে।
  exports: [AuthService], // প্রয়োজন হলে অন্য মডিউল যাতে এটি ব্যবহার করতে পারে।
})
export class AuthModule {}

/*
BEHIND THE SCENES:
১. PassportModule.register(): এটি নেস্টজেএস-কে জানায় যে আমরা পাসপোর্ট লাইব্রেরি ব্যবহার করবো।
২. JwtModule.registerAsync(): এটি রানটাইমে কনফিগারেশন লোড করে। সরাসরি 'secret' না দিয়ে এনভায়রনমেন্ট ভেরিয়েবল ব্যবহার করা সিকিউর।
৩. JwtStrategy: এটি এখানে প্রোভাইডার হিসেবে থাকা জরুরি, অন্যথায় গার্ড (Guard) কাজ করবে না।
*/
