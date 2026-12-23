import { Controller, Get, Header, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request, Response } from 'express';
import { UserDocument } from '../schema/user.schema';
import { AuthService } from './auth.service';

@Controller()
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Get()
  @Header('Content-Type', 'text/html; charset=utf-8')
  home() {
    return `<h1>Ro‘yxatdan o‘tish</h1>
      <p><a href="/auth/google">Google orqali</a></p>
      <p><a href="/auth/github">GitHub orqali</a></p>
      <p><a href="/auth/me">Mening profilim</a></p>
      <form method="post" action="/auth/logout"><button>Chiqish</button></form>`;
  }

  @Get('auth/google')
  @UseGuards(AuthGuard('google'))
  google() {}

  @Get('auth/google/callback')
  @UseGuards(AuthGuard('google'))
  googleCallback(@Req() req: Request, @Res() res: Response) {
    return this.login(req, res);
  }

  @Get('auth/github')
  @UseGuards(AuthGuard('github'))
  github() {}

  @Get('auth/github/callback')
  @UseGuards(AuthGuard('github'))
  githubCallback(@Req() req: Request, @Res() res: Response) {
    return this.login(req, res);
  }

  @Get('auth/me')
  @UseGuards(AuthGuard('jwt'))
  me(@Req() req: Request) {
    const user = req.user as UserDocument;
    return { id: user.id, email: user.email, name: user.name, avatar: user.avatar };
  }

  @Post('auth/logout')
  logout(@Res() res: Response) {
    res.clearCookie('token');
    res.redirect('/');
  }

  private async login(req: Request, res: Response) {
    const token = await this.auth.createToken(req.user as UserDocument);
    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.redirect('/auth/me');
  }
}
