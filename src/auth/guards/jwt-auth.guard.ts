import { Injectable } from '@nestjs/common'; // প্রোভাইডার হিসেবে কাজ করার জন্য।
import { AuthGuard } from '@nestjs/passport'; // পাসপোর্ট লাইব্রেরির ডিফল্ট গার্ড।

@Injectable() // ক্লাসটিকে ইনজেক্টেবল করা হচ্ছে।
export class JwtAuthGuard extends AuthGuard('jwt') { // এটি পাসপোর্ট-জেডব্লিউটি স্ট্র্যাটেজি ব্যবহার করে রিকোয়েস্ট চেক করবে।
}

/*
BEHIND THE SCENES:
১. যখন @UseGuards(JwtAuthGuard) কোনো রুটে ব্যবহার করা হয়, NestJS এই ক্লাসের canActivate() মেথড কল করে।
২. AuthGuard('jwt') ইন্টারনালি 'jwt' নামে রেজিস্টার করা স্ট্র্যাটেজি খুঁজে বের করে এবং টোকেন ভ্যালিডেশন চালায়।
৩. যদি টোকেন সঠিক থাকে, এটি রিকোয়েস্ট অবজেক্টে (req.user) ইউজার ডাটা সেট করে দেয়।
৪. টোকেন ভুল হলে এটি অটোমেটিক ৪০১ (Unauthorized) এরর রিটার্ন করে।
*/
