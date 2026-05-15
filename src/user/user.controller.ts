import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common'; // নেস্টজেএস টুলস।
import { UserService } from './user.service'; // ইউজার সার্ভিস।
import { CreateUserDto } from './dto/create-user.dto'; // তৈরি করার ডিটিও।
import { UpdateUserDto } from './dto/update-user.dto'; // আপডেট করার ডিটিও।
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger'; // সোয়াগার টুলস।
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'; // টোকেন গার্ড।
import { RolesGuard } from '../auth/guards/roles.guard'; // রোল গার্ড।
import { Roles } from '../common/decorators/roles.decorator'; // রোল ডেকোরেটর।
import { UserRole } from './entities/user.entity'; // রোল এনাম।

@ApiTags('User Management') // সোয়াগারে সেকশন নাম।
@Controller('user') // রুট পাথ /user
export class UserController {
  constructor(private readonly userService: UserService) {}

  // --- প্রোফাইল ফিচার (সাধারণ ইউজারের জন্য) ---

  @Get('profile') // GET /user/profile
  @UseGuards(JwtAuthGuard) // শুধুমাত্র লগইন করা ইউজার এক্সেস পাবে।
  @ApiBearerAuth() // সোয়াগারে টোকেন সাপোর্ট।
  @ApiOperation({ summary: 'নিজের প্রোফাইল দেখুন (লগইন করা ইউজার)' })
  getProfile(@Req() req: any) { // রিকোয়েস্ট অবজেক্ট থেকে লগইন করা ইউজারের ডাটা নেওয়া হচ্ছে।
    // JwtStrategy এর validate() মেথড 'req.user' এ ডাটা সেট করে দিয়েছিল।
    return this.userService.findOne(req.user.id); 
  }

  @Patch('profile') // PATCH /user/profile
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'নিজের প্রোফাইল আপডেট করুন' })
  updateProfile(@Req() req: any, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(req.user.id, updateUserDto); // নিজের আইডি দিয়ে আপডেট।
  }

  // --- অ্যাডমিন ফিচার (শুধুমাত্র অ্যাডমিনের জন্য) ---

  @Get() // GET /user
  @Roles(UserRole.ADMIN) // শুধুমাত্র অ্যাডমিন এক্সেস পাবে।
  @UseGuards(JwtAuthGuard, RolesGuard) // টোকেন এবং রোল দুটোই চেক করবে।
  @ApiBearerAuth()
  @ApiOperation({ summary: 'সব ইউজারের লিস্ট দেখুন (শুধুমাত্র অ্যাডমিন)' })
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id') // GET /user/1
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'আইডি দিয়ে ইউজার খুঁজুন (শুধুমাত্র অ্যাডমিন)' })
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Delete(':id') // DELETE /user/1
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'ইউজার ডিলিট করুন (শুধুমাত্র অ্যাডমিন)' })
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }

  @Post() // POST /user
  @ApiOperation({ summary: 'নতুন ইউজার তৈরি (পাবলিক)' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }
}

/*
BEHIND THE SCENES (Profile vs Admin):
১. /profile এ কোনো @Roles দেওয়া হয়নি, কারণ যেকোনো লগইন করা ইউজার তার প্রোফাইল দেখতে পারে।
২. /user (findAll) এ @Roles(UserRole.ADMIN) দেওয়া হয়েছে। যদি কোনো সাধারণ ইউজার টোকেন দিয়ে এখানে হিট করে, তবে RolesGuard তাকে ৪-০-৩ এরর দিবে।
৩. @Req() req: any এর মাধ্যমে আমরা পাসপোর্ট থেকে আসা 'user' অবজেক্টটি পাচ্ছি।
*/
