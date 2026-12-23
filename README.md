# Google va GitHub orqali ro'yxatdan o'tish (NestJS + Passport + MongoDB)

## Talablar
Node.js (LTS) va ishlab turgan MongoDB (kompyuterda yoki MongoDB Atlas).

## 1. Kalitlarni olish
**Google:** console.cloud.google.com → APIs & Services → OAuth consent screen ni sozlang →
Credentials → Create credentials → OAuth client ID → Web application.
Authorized redirect URI: `http://localhost:3000/auth/google/callback`

**GitHub:** Settings → Developer settings → OAuth Apps → New OAuth App.
Authorization callback URL: `http://localhost:3000/auth/github/callback`

## 2. `.env` faylini to'ldiring
Kalitlarni va ikkita uzun tasodifiy sirni yozing. Bu faylni GitHub'ga yuklamang.

## 3. Ishga tushirish
    npm install
    npm run start:dev
http://localhost:3000 ni oching.

## Eslatma
Productionda HTTPS, `NODE_ENV=production`, proxy ortida `trust proxy` va
sessiyalar uchun doimiy saqlagich (masalan, connect-mongo) kerak.
