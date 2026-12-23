import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Profile, Strategy } from 'passport-google-oauth20';
import { AuthService } from './auth.service';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(config: ConfigService, private readonly auth: AuthService) {
    super({
      clientID: config.getOrThrow<string>('GOOGLE_CLIENT_ID'),
      clientSecret: config.getOrThrow<string>('GOOGLE_CLIENT_SECRET'),
      callbackURL: `${config.getOrThrow('APP_URL')}/auth/google/callback`,
      scope: ['email', 'profile'],
      state: true, // CSRF himoyasi
    });
  }

  validate(_accessToken: string, _refreshToken: string, profile: Profile) {
    const email = profile.emails?.[0];
    if (!email || String(email.verified) !== 'true') {
      throw new UnauthorizedException('Google email tasdiqlanmagan');
    }
    return this.auth.register({
      provider: 'google',
      providerId: profile.id,
      email: email.value,
      name: profile.displayName || email.value,
      avatar: profile.photos?.[0]?.value,
    });
  }
}
