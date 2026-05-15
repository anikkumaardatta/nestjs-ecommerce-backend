import { Injectable, NotFoundException } from '@nestjs/common'; // নেস্টজেএস এর প্রোভাইডার এবং এরর হ্যান্ডলিং টুলস ইম্পোর্ট।
import { InjectRepository } from '@nestjs/typeorm'; // রিপোজিটরি ইনজেক্ট করার জন্য ডেকোরেটর।
import { Repository } from 'typeorm'; // টাইপওআরএম রিপোজিটরি টাইপ।
import { User } from './entities/user.entity'; // ইউজার এনটিটি ইম্পোর্ট।
import { CreateUserDto } from './dto/create-user.dto'; // ইউজার তৈরির ডাটা ফরম্যাট।
import { UpdateUserDto } from './dto/update-user.dto'; // ইউজার আপডেটের ডাটা ফরম্যাট।

@Injectable() // এই ডেকোরেটরটি ক্লাসটিকে একটি 'Provider' হিসেবে চিহ্নিত করে, যা অন্য কোথাও ইনজেক্ট করা যাবে।
export class UserService { // বিজনেস লজিক হ্যান্ডেল করার জন্য সার্ভিস ক্লাস।
  constructor(
    @InjectRepository(User) // 'users' টেবিলের সাথে সরাসরি যোগাযোগ করার জন্য রিপোজিটরি ইনজেক্ট করা হচ্ছে।
    private readonly userRepository: Repository<User>, // প্রাইভেট ভেরিয়েবল যা দিয়ে ডাটাবেজ অপারেশন চালানো যাবে।
  ) {}

  // নতুন ইউজার ডাটাবেজে সেভ করার মেথড।
  async create(createUserDto: CreateUserDto): Promise<User> {
    const newUser = this.userRepository.create(createUserDto); // ডিটিও থেকে এনটিটি অবজেক্ট তৈরি করা হচ্ছে।
    return await this.userRepository.save(newUser); // ডাটাবেজে পার্মানেন্টলি সেভ করা হচ্ছে।
  }

  // সব ইউজারের লিস্ট পাওয়ার মেথড।
  async findAll(): Promise<User[]> {
    return await this.userRepository.find(); // ডাটাবেজ থেকে সব ইউজার খুঁজে নিয়ে আসছে।
  }

  // আইডি দিয়ে নির্দিষ্ট কোনো ইউজার খুঁজার মেথড।
  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOneBy({ id: id as any }); // আইডি দিয়ে সার্চ করা হচ্ছে।
    if (!user) { // যদি ইউজার না পাওয়া যায়।
      throw new NotFoundException(`User with ID ${id} not found`); // ৪০৪ এরর থ্রো করা হচ্ছে।
    }
    return user; // ইউজার পাওয়া গেলে তা রিটার্ন করা হচ্ছে।
  }

  // ইমেইল দিয়ে ইউজার খোঁজার মেথড (লগইনের সময় কাজে লাগে)।
  async findByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOneBy({ email: email as any }); // ইমেইল ফিল্ড দিয়ে সার্চ।
  }

  // ইউজারের তথ্য আপডেট করার মেথড।
  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    await this.findOne(id); // আপডেট করার আগে চেক করা হচ্ছে ইউজার আসলে আছে কিনা।
    await this.userRepository.update(id, updateUserDto); // ডাটাবেজে আপডেট কমান্ড পাঠানো হচ্ছে।
    return this.findOne(id); // আপডেট হওয়া নতুন ডাটাটি রিটার্ন করা হচ্ছে।
  }

  // ইউজার ডিলিট করার মেথড।
  async remove(id: number): Promise<void> {
    const user = await this.findOne(id); // ডিলিট করার আগে ইউজার আছে কিনা নিশ্চিত হওয়া হচ্ছে।
    await this.userRepository.delete(id); // ডাটাবেজ থেকে মুছে ফেলা হচ্ছে।
  }
}
