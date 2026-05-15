import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common'; // নেস্টজেএস ইন্টারফেস।
import { Reflector } from '@nestjs/core'; // মেটাডাটা রিড করার জন্য রিফ্লেক্টর।
import { UserRole } from '../../user/entities/user.entity'; // রোল এনাম ইম্পোর্ট।
import { ROLES_KEY } from '../../common/decorators/roles.decorator'; // ডেকোরেটর কী ইম্পোর্ট।

@Injectable() // ইনজেক্টেবল প্রোভাইডার।
export class RolesGuard implements CanActivate { // এটি নেস্টজেএস এর CanActivate ইন্টারফেস ইমপ্লিমেন্ট করে।
  constructor(private reflector: Reflector) {} // রিফ্লেক্টর ইনজেক্ট করা হচ্ছে যাতে মেটাডাটা রিড করা যায়।

  canActivate(context: ExecutionContext): boolean { // এই ফাংশনটি ঠিক করে রিকোয়েস্টটি সামনে বাড়বে কিনা।
    // ১. রাউট থেকে প্রয়োজনীয় রোলগুলো খুঁজে বের করা (যা @Roles ডেকোরেটর দিয়ে দেওয়া হয়েছে)।
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(), // মেথড লেভেল মেটাডাটা।
      context.getClass(), // ক্লাস লেভেল মেটাডাটা।
    ]);

    // ২. যদি কোনো রোল রিকোয়ার্ড না থাকে (পাবলিক রাউট), তবে এক্সেস দেওয়া হবে।
    if (!requiredRoles) {
      return true;
    }

    // ৩. রিকোয়েস্ট অবজেক্ট থেকে ইউজারকে খুঁজে বের করা (যা JwtAuthGuard আগেই সেট করেছে)।
    const { user } = context.switchToHttp().getRequest();

    // ৪. চেক করা হচ্ছে ইউজারের রোল রিকোয়ার্ড রোলের সাথে মিলে কিনা।
    return requiredRoles.some((role) => user.role === role); // যদি মিলে যায় তবেই true রিটার্ন করবে।
  }
}

/*
BEHIND THE SCENES (Authorization Flow):
১. রিকোয়েস্ট প্রথমে JwtAuthGuard পার করে, যা টোকেন ভেরিফাই করে 'req.user' এ ইউজারের ডাটা সেট করে দেয়।
২. এরপর RolesGuard কল হয়। এটি দেখে ওই রাউটে কোনো নির্দিষ্ট রোল চাওয়া হয়েছে কিনা।
৩. যদি চাওয়া হয়, তবে ইউজারের রোল এবং রিকোয়ার্ড রোল ম্যাচ করে দেখে। না মিললে সে অটোমেটিক ৪-০-৩ (Forbidden) এরর দেয়।
*/
