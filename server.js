require("dotenv").config();
const express = require("express");
const path = require("path");
const { Telegraf, Markup } = require("telegraf");

const app = express();
const PORT = process.env.PORT || 3000;
const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBAPP_URL = process.env.WEBAPP_URL;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// API talab qilinmaydi: katalog shu faylda qo'lda boshqariladi.
// Bular namuna yozuvlar; keyinchalik admin panel orqali kengaytirish mumkin.
const MOVIES = [
  { id: 1, title: "Interstellar", year: 2014, genre: "Fantastika", rating: 8.7, category: "top_rated", description: "Insoniyat kelajagini saqlab qolish uchun koinotga yo'l olgan jamoa haqidagi ilmiy-fantastik film." },
  { id: 2, title: "Inception", year: 2010, genre: "Fantastika", rating: 8.8, category: "top_rated", description: "Tushlar olamida g'oyalarni o'g'irlash va ongga fikr joylash haqida hikoya." },
  { id: 3, title: "The Dark Knight", year: 2008, genre: "Jangari", rating: 9.0, category: "top_rated", description: "Gotham shahrida adolat va tartib uchun kurash haqida superqahramon filmi." },
  { id: 4, title: "The Martian", year: 2015, genre: "Fantastika", rating: 8.0, category: "popular", description: "Marsda yolg'iz qolgan astronavtning omon qolish va Yerga qaytish uchun kurashi." },
  { id: 5, title: "Coco", year: 2017, genre: "Animatsiya", rating: 8.4, category: "popular", description: "Musiqani sevuvchi bola oilasi tarixini kashf etadigan rang-barang animatsion sarguzasht." },
  { id: 6, title: "The Grand Budapest Hotel", year: 2014, genre: "Komediya", rating: 8.1, category: "popular", description: "Mehmonxona xodimi va uning shogirdi boshidan kechirgan noodatiy voqealar." },
  { id: 7, title: "Spirited Away", year: 2001, genre: "Animatsiya", rating: 8.6, category: "top_rated", description: "Sehrli olamga tushib qolgan qizning oilasini qutqarish yo'lidagi sarguzashtlari." },
  { id: 8, title: "Knives Out", year: 2019, genre: "Detektiv", rating: 7.9, category: "new", description: "Mashhur yozuvchining o'limi ortidagi sirni tergovchi ochishga urinadi." }
];

app.get("/api/health", (_req, res) => res.json({ ok: true, app: "ITKODERS KINO", catalog: "local", apiRequired: false }));

app.get("/api/movies", (req, res) => {
  const query = String(req.query.q || "").trim().toLocaleLowerCase();
  const category = String(req.query.category || "popular");
  let results = MOVIES;
  if (query) {
    results = MOVIES.filter(movie =>
      movie.title.toLocaleLowerCase().includes(query) ||
      movie.genre.toLocaleLowerCase().includes(query) ||
      String(movie.year).includes(query)
    );
  } else if (category === "top_rated") {
    results = MOVIES.filter(movie => movie.category === "top_rated").sort((a, b) => b.rating - a.rating);
  } else if (category === "new") {
    results = MOVIES.filter(movie => movie.category === "new").sort((a, b) => b.year - a.year);
  } else {
    results = MOVIES.filter(movie => movie.category === "popular");
  }
  res.json({ results });
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

if (BOT_TOKEN) {
  const bot = new Telegraf(BOT_TOKEN);
  bot.start(ctx => {
    const keyboard = WEBAPP_URL
      ? Markup.inlineKeyboard([[Markup.button.webApp("🎬 Kino katalogini ochish", WEBAPP_URL)]])
      : Markup.inlineKeyboard([[Markup.button.url("Web App manzilini sozlash", "https://render.com")]]);
    return ctx.reply("🎬 ITKODERS KINO ga xush kelibsiz!\n\nKino katalogini oching va filmlarni qidiring.", keyboard);
  });
  bot.command("help", ctx => ctx.reply("Buyruqlar:\n/start — bosh menyu\n/help — yordam"));
  bot.launch().then(() => console.log("Telegram bot ishga tushdi")).catch(err => console.error("Bot xatosi:", err));
  process.once("SIGINT", () => bot.stop("SIGINT"));
  process.once("SIGTERM", () => bot.stop("SIGTERM"));
} else {
  console.log("BOT_TOKEN kiritilmagan — faqat Web App server ishlaydi.");
}

app.listen(PORT, () => console.log(`ITKODERS KINO server: ${PORT}`));
