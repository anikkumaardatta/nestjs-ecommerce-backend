import { Module } from '@nestjs/common'; // নেস্টজেএস মডিউল ডেকোরেটর ইম্পোর্ট।
import { TypeOrmModule } from '@nestjs/typeorm'; // এনটিটি রেজিস্টার করার জন্য টাইপওআরএম মডিউল।
import { UserService } from './user.service'; // ইউজার সার্ভিস ইম্পোর্ট।
import { UserController } from './user.controller'; // ইউজার কন্ট্রোলার ইম্পোর্ট।
import { User } from './entities/user.entity'; // ইউজার এনটিটি ইম্পোর্ট।

@Module({ // মডিউল হলো একটি কন্টেইনার যা সম্পর্কিত কোডগুলোকে একসাথে রাখে।
  imports: [
    TypeOrmModule.forFeature([User]), // এই মডিউলে 'User' এনটিটি ব্যবহার করার অনুমতি দেওয়া হচ্ছে।
  ],
  controllers: [UserController], // এই মডিউলের কন্ট্রোলার লিস্ট।
  providers: [UserService], // এই মডিউলের সার্ভিস বা প্রোভাইডার লিস্ট।
  exports: [UserService], // অন্য মডিউল (যেমন: AuthModule) যাতে এই সার্ভিস ব্যবহার করতে পারে, তাই এক্সপোর্ট করা হচ্ছে।
})
export class UserModule {} // মডিউল ক্লাস।

/*
BEHIND THE SCENES (Module Resolution):
১. NestJS অ্যাপ শুরু হওয়ার সময় সব মডিউল স্ক্যান করে।
২. TypeOrmModule.forFeature([User]) ইন্টারনালি UserRepository তৈরি করে যা আমরা সার্ভিসে ইনজেক্ট করছি।
৩. 'exports' ব্যবহার না করলে অন্য মডিউল এই সার্ভিসকে খুঁজে পাবে না।
*/
