import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserDocument } from '../schema/user.schema';
import { OAuthProfile, UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(private readonly users: UsersService, private readonly jwt: JwtService) {}

  register(profile: OAuthProfile) {
    return this.users.findOrCreate(profile);
  }

  createToken(user: UserDocument) {
    return this.jwt.signAsync({ sub: user.id });
  }
}
