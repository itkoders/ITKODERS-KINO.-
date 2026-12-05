# ITKODERS KINO

Telegram bot + Telegram Web App uchun boshlang‘ich loyiha.

## Katalog qanday ishlaydi

- Film ma’lumotlari `server.js` ichidagi `MOVIES` ro‘yxatida saqlanadi.
- TMDB yoki boshqa tashqi film API kaliti kerak emas.
- Yangi film qo‘shish uchun `MOVIES` massiviga yangi obyekt qo‘shing.
- Hozirgi filmlar namuna yozuvlaridir; posterlar o‘rnida sarlavhali dizayn ko‘rsatiladi.

## Render sozlamalari

- Build command: `npm install`
- Start command: `npm start`
- Environment variables:
  - `BOT_TOKEN` — @BotFather bergan bot tokeni
  - `WEBAPP_URL` — Render'dagi xizmat manzili (masalan, https://itkoders-kino.onrender.com)

`TMDB_API_KEY` kerak emas. Loyiha filmni noqonuniy tarqatmaydi; katalog faqat ma’lumot ko‘rsatadi.

## Ishga tushirish

```bash
npm install
npm start
```

Telegram'da @BotFather orqali bot yarating, tokenni Render Environment Variables bo‘limiga kiriting. Web App tugmasi uchun `WEBAPP_URL` ni Render domeniga tenglang.
