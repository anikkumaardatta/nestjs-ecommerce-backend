import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm'; // TypeORM টুলস।

// ইউজারের রোলগুলো ডিফাইন করার জন্য একটি এনাম (Enum)। এটি ভুল রোল এন্ট্রি প্রতিরোধ করে।
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

@Entity({ name: 'users' }) // ডাটাবেজ টেবিল নাম।
export class User {
  @PrimaryGeneratedColumn() // অটো-আইডি।
  id!: number;

  @Column() // নাম।
  name!: string;

  @Column({ unique: true }) // ইমেইল।
  email!: string;

  @Column() // পাসওয়ার্ড।
  password!: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER, // নতুন ইউজার তৈরি হলে সে ডিফল্টভাবে 'user' হবে।
  })
  role!: UserRole; // ইউজারের রোল (admin অথবা user)।

  @Column({ default: true }) // একাউন্ট একটিভ স্ট্যাটাস।
  isActive!: boolean;
}

/*
BEHIND THE SCENES (Role Management):
১. Enum কেন? সরাসরি স্ট্রিং 'admin' লিখলে বানানে ভুল হতে পারে (যেমন: 'admn')। এনাম ব্যবহার করলে টাইপস্ক্রিপ্ট সেই ভুল ধরিয়ে দিবে।
২. ডাটাবেজে এটি ENUM কলাম হিসেবে সেভ হবে, যা পারফরম্যান্সের জন্য ভালো।
*/
