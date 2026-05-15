import { Module } from '@nestjs/common'; // নেস্টজেএস মডিউল ডেকোরেটর যা অ্যাপ্লিকেশনের বিভিন্ন অংশকে একসাথে যুক্ত করে।
import { ConfigModule } from '@nestjs/config'; // .env ফাইল থেকে এনভায়রনমেন্ট ভেরিয়েবল পড়ার জন্য মডিউল।
import { TypeOrmModule } from '@nestjs/typeorm'; // ডাটাবেজ (MySQL) এর সাথে কানেকশন এবং অপারেশন চালানোর জন্য মডিউল।
import { UserModule } from './user/user.module'; // ইউজার ফিচার সম্পর্কিত সব কোড এই মডিউলে আছে।
import { AuthModule } from './auth/auth.module'; // অথেনটিকেশন (লগইন/রেজিস্ট্রেশন) ফিচার এই মডিউলে আছে।
import { User } from './user/entities/user.entity'; // ডাটাবেজ টেবিল ম্যাপ করার জন্য ইউজার এনটিটি।

@Module({ // এটি হলো রুট মডিউল যা পুরো অ্যাপের ফাউন্ডেশন।
  imports: [
    // ১. এনভায়রনমেন্ট ভেরিয়েবল সেটআপ
    ConfigModule.forRoot({
      isGlobal: true, // এটি সত্য হলে পুরো অ্যাপ্লিকেশনে সব জায়গায় কনফিগারেশন এক্সেস করা যাবে।
    }),

    // ২. ডাটাবেজ কানেকশন সেটআপ (TypeORM)
    TypeOrmModule.forRoot({
      type: 'mysql', // ডাটাবেজ টাইপ।
      host: process.env.DB_HOST || 'localhost', // হোস্ট এড্রেস।
      port: Number(process.env.DB_PORT) || 3306, // পোর্ট নাম্বার।
      username: process.env.DB_USER || 'root', // ইউজারনেম।
      password: process.env.DB_PASS || '', // পাসওয়ার্ড।
      database: process.env.DB_NAME || 'test', // ডাটাবেজের নাম।
      entities: [User], // এখানে সব এনটিটি লিস্ট করতে হয় যা দিয়ে টেবিল তৈরি হবে।
      synchronize: true, // ডেভেলপমেন্টের সময় অটোমেটিক টেবিল আপডেট করার জন্য (প্রোডাকশনে এটি false রাখতে হয়)।
    }),

    // ৩. ফিচার মডিউলগুলো ইম্পোর্ট করা
    UserModule, // ইউজার ফিচারের সব লজিক এখানে যুক্ত হলো।
    AuthModule, // অথ ফিচারের সব লজিক এখানে যুক্ত হলো।
  ],
})
export class AppModule {}

/*
BEHIND THE SCENES:
১. NestJS যখন রান হয়, সে AppModule থেকে যাত্রা শুরু করে।
২. TypeOrmModule.forRoot() কানেকশন পুল (Connection Pool) তৈরি করে যাতে ডাটাবেজের সাথে যোগাযোগ করা যায়।
৩. imports এ মডিউলগুলো দেওয়ার মানে হলো তারা এখন একে অপরের সাথে কথা বলতে পারবে (যদি এক্সপোর্ট করা থাকে)।
*/
