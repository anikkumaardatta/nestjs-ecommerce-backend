import { SetMetadata } from '@nestjs/common'; // মেটাডাটা সেট করার জন্য নেস্টজেএস টুল।
import { UserRole } from '../../user/entities/user.entity'; // ইউজার রোল এনাম ইম্পোর্ট।

// এটি একটি কাস্টম ডেকোরেটর যা রুটের উপরে @Roles('admin') এভাবে ব্যবহার করা হবে।
export const ROLES_KEY = 'roles'; // এই কী (Key) দিয়ে আমরা পরবর্তীতে গার্ডে চেক করবো।
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles); // এটি রোলের একটি লিস্ট মেটাডাটা হিসেবে সেভ করে।

/*
BEHIND THE SCENES:
১. ডেকোরেটর আসলে একটি ফাংশন যা মেটাডাটা (Metadata) স্টোর করে।
২. @Roles('admin') লিখলে NestJS ইন্টারনালি ওই রাউট হ্যান্ডলারে ['admin'] ভ্যালুটি 'roles' কী-এর আন্ডারে সেভ করে রাখে।
৩. পরে গার্ড (Guard) এই মেটাডাটা রিড করে ডিসিশন নিতে পারে।
*/
