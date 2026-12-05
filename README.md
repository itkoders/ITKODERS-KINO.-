# ITKODERS KINO

Telegram bot + Telegram Web App uchun boshlang‘ich loyiha.

## Render sozlamalari

- Build command: `npm install`
- Start command: `npm start`
- Environment variables:
  - `BOT_TOKEN` — @BotFather bergan bot tokeni
  - `WEBAPP_URL` — Render'dagi xizmat manzili (masalan, https://your-service.onrender.com)
  - `TMDB_API_KEY` — TMDB API kaliti

`TMDB_API_KEY` bo‘lmasa, katalog ma’lumotlari chiqmaydi. Film posterlari va tavsiflari TMDB API orqali olinadi. Loyiha noqonuniy film nusxalarini tarqatmaydi; tomosha qilish uchun rasmiy manbalarni ulash mumkin.

## Ishga tushirish

```bash
npm install
npm start
```

Telegram'da @BotFather orqali bot yarating, tokenni Render Environment Variables bo‘limiga kiriting. Web App tugmasi uchun `WEBAPP_URL` ni Render domeniga tenglang.
