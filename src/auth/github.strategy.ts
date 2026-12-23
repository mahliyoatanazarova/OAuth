import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Profile, Strategy } from 'passport-github2';
import { AuthService } from './auth.service';

type GithubEmail = { value: string; primary?: boolean; verified?: boolean };

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  constructor(config: ConfigService, private readonly auth: AuthService) {
    super({
      clientID: config.getOrThrow<string>('GITHUB_CLIENT_ID'),
      clientSecret: config.getOrThrow<string>('GITHUB_CLIENT_SECRET'),
      callbackURL: `${config.getOrThrow('APP_URL')}/auth/github/callback`,
      scope: ['user:email'],
      allRawEmails: true, // "verified" belgisini olish uchun
      state: true,
    } as any);
  }

  validate(_accessToken: string, _refreshToken: string, profile: Profile) {
    const emails = (profile.emails ?? []) as GithubEmail[];
    const email = emails.find((e) => e.primary && e.verified);
    if (!email) throw new UnauthorizedException('GitHub email tasdiqlanmagan');
    return this.auth.register({
      provider: 'github',
      providerId: profile.id,
      email: email.value,
      name: profile.displayName || profile.username || email.value,
      avatar: profile.photos?.[0]?.value,
    });
  }
}
