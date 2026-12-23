import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../schema/user.schema';

export interface OAuthProfile {
  provider: 'google' | 'github';
  providerId: string;
  email: string; // faqat provayder tasdiqlagan email
  name: string;
  avatar?: string;
}

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly users: Model<User>) {}

  findById(id: string) {
    return this.users.findById(id);
  }

  // Ro'yxatdan o'tish yoki kirish
  async findOrCreate(p: OAuthProfile) {
    const key = p.provider === 'google' ? 'googleId' : 'githubId';

    const existing = await this.users.findOne({ [key]: p.providerId });
    if (existing) return existing;

    // Shu email bilan hisob bo'lsa, yangi provayderni unga bog'laymiz
    const sameEmail = await this.users.findOne({ email: p.email.toLowerCase() });
    if (sameEmail) {
      sameEmail.set(key, p.providerId);
      return sameEmail.save();
    }

    return this.users.create({
      [key]: p.providerId,
      email: p.email,
      name: p.name,
      avatar: p.avatar,
    });
  }
}
