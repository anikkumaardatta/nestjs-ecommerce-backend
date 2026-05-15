import { ExtractJwt, Strategy } from 'passport-jwt'; // পাসপোর্ট-জেডব্লিউটি টুলস।
import { PassportStrategy } from '@nestjs/passport'; // বেস ক্লাস।
import { Injectable } from '@nestjs/common'; // ডেকোরেটর।

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // হেডার থেকে টোকেন নেওয়া।
      ignoreExpiration: false, // মেয়াদ শেষ হলে রিজেক্ট করা।
      secretOrKey: process.env.JWT_SECRET || 'secretKey', // সিক্রেট কি।
    });
  }

  // টোকেনটি ডিকোড হওয়ার পর এই পেলোডটি পাওয়া যায়।
  async validate(payload: any) {
    // এখানে আমরা ইউজার আইডি, ইমেইল এবং রোল রিটার্ন করছি যা 'req.user' এ সেভ হবে।
    return { 
      id: payload.sub, 
      email: payload.email, 
      role: payload.role // টোকেন থেকে রোলটি নেওয়া হচ্ছে।
    };
  }
}

/*
BEHIND THE SCENES:
১. যখন টোকেন তৈরি করা হয়, তখন আমরা তাতে 'role' ঢুকিয়ে দিয়েছিলাম।
২. এখন ভ্যালিডেশনের সময় সেই রোলটি বের করে আনা হচ্ছে যাতে গার্ড (Guard) এটি চেক করতে পারে।
*/
