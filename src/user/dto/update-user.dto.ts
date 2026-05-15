import { PartialType } from '@nestjs/swagger'; // PartialType বিদ্যমান DTO এর সব ফিল্ডকে ঐচ্ছিক (Optional) করতে সাহায্য করে।
import { CreateUserDto } from './create-user.dto'; // মেইন ক্রিয়েট ইউজার ডিটিও ইম্পোর্ট করা হচ্ছে।

export class UpdateUserDto extends PartialType(CreateUserDto) {} // ক্রিয়েট ডিটিও-কে এক্সটেন্ড করা হচ্ছে যাতে একই ভ্যালিডেশন রুলস থাকে।

/*
BEHIND THE SCENES:
১. PartialType ব্যবহার করলে CreateUserDto-র সব ফিল্ড (name, email, password) অটোমেটিক ঐচ্ছিক হয়ে যায়।
২. এর ফলে আপডেট করার সময় ইউজার চাইলে শুধু নাম বা শুধু পাসওয়ার্ড পাঠাতে পারে, সব ডাটা পাঠানোর প্রয়োজন হয় না।
৩. এটি কোড রিইউজেবল করতে সাহায্য করে।
*/
