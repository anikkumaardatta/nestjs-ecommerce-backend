import { ApiProperty } from '@nestjs/swagger'; // সোয়াগার ডকুমেন্টেশনে প্রপার্টিগুলো দেখানোর জন্য ইম্পোর্ট।
import { IsEmail, IsNotEmpty, MinLength, IsString } from 'class-validator'; // ডাটা ভ্যালিডেশন করার জন্য ডেকোরেটর ইম্পোর্ট।

export class CreateUserDto { // ডিটিও (Data Transfer Object) যা ইনকামিং ডাটার ফরম্যাট এবং ভ্যালিডেশন নিশ্চিত করে।
  @ApiProperty({ example: 'Amit Datta' }) // সোয়াগার এপিআই টেস্ট করার সময় এটি ডিফল্ট উদাহরণ হিসেবে দেখাবে।
  @IsNotEmpty({ message: 'নাম খালি রাখা যাবে না' }) // এটি নিশ্চিত করে যে 'name' ফিল্ডটি খালি নেই।
  @IsString({ message: 'নাম অবশ্যই স্ট্রিং হতে হবে' }) // এটি চেক করে ডাটাটি টেক্সট কিনা।
  name: string;

  @ApiProperty({ example: 'amit@example.com' }) // সোয়াগারে ইমেইল ফিল্ডের উদাহরণ।
  @IsEmail({}, { message: 'সঠিক ইমেইল এড্রেস দিন' }) // এটি চেক করে ডাটাটি একটি ভ্যালিড ইমেইল ফরম্যাটে আছে কিনা।
  email: string;

  @ApiProperty({ example: 'password123' }) // সোয়াগারে পাসওয়ার্ড ফিল্ডের উদাহরণ।
  @IsNotEmpty({ message: 'পাসওয়ার্ড অবশ্যই দিতে হবে' }) // পাসওয়ার্ড ফিল্ডটি খালি রাখা যাবে না।
  @MinLength(6, { message: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে' }) // পাসওয়ার্ডের মিনিমাম লেংথ চেক করে।
  password: string;
}

/*
BEHIND THE SCENES (DTO & Validation):
১. DTO কেন দরকার? এটি একটি কন্ট্রাক্ট বা প্রোটোকল। এটি বলে দেয় বাইরে থেকে কোন কোন ডাটা আসবে।
২. ValidationPipe (main.ts এ সেট করা) এই DTO দেখে ইনকামিং রিকোয়েস্ট বডি চেক করে।
৩. যদি কোনো ফিল্ড ভুল থাকে, NestJS অটোমেটিক ৪০০ (Bad Request) এরর রিটার্ন করে কন্ট্রোলারে যাওয়ার আগেই।
*/
