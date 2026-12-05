require("dotenv").config();
const express = require("express");
const path = require("path");
const { Telegraf, Markup } = require("telegraf");

const app = express();
const PORT = process.env.PORT || 3000;
const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBAPP_URL = process.env.WEBAPP_URL;
const TMDB_API_KEY = process.env.TMDB_API_KEY;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => res.json({ ok: true, app: "ITKODERS KINO" }));

app.get("/api/movies", async (req, res) => {
  const query = String(req.query.q || "").trim();
  const category = String(req.query.category || "popular");
  if (!TMDB_API_KEY) return res.status(503).json({ error: "TMDB_API_KEY sozlanmagan." });
  try {
    const endpoint = query
      ? "search/movie"
      : category === "top_rated" ? "movie/top_rated" : category === "now_playing" ? "movie/now_playing" : "movie/popular";
    const url = new URL(`https://api.themoviedb.org/3/${endpoint}`);
    url.searchParams.set("api_key", TMDB_API_KEY);
    url.searchParams.set("language", "uz-UZ");
    url.searchParams.set("page", "1");
    if (query) url.searchParams.set("query", query);
    const response = await fetch(url);
    if (!response.ok) throw new Error("Film katalogi xizmatidan javob kelmadi.");
    const data = await response.json();
    res.json({ results: (data.results || []).map(m => ({
      id: m.id, title: m.title || m.name, overview: m.overview || "Tavsif mavjud emas.",
      poster: m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : null,
      year: (m.release_date || "").slice(0,4), rating: m.vote_average || 0
    })) });
  } catch (error) {
    res.status(502).json({ error: error.message || "Katalogni yuklab bo‘lmadi." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

if (BOT_TOKEN) {
  const bot = new Telegraf(BOT_TOKEN);
  bot.start(ctx => {
    const keyboard = WEBAPP_URL
      ? Markup.inlineKeyboard([[Markup.button.webApp("🎬 Kino katalogini ochish", WEBAPP_URL)]])
      : Markup.inlineKeyboard([[Markup.button.url("Web App manzilini sozlash", "https://render.com") ]]);
    return ctx.reply("🎬 ITKODERS KINO ga xush kelibsiz!\n\nFilmlarni qidiring, janrlarni ko‘ring va sevimlilaringizni saqlang.", keyboard);
  });
  bot.command("help", ctx => ctx.reply("Buyruqlar:\n/start — bosh menyu\n/help — yordam"));
  bot.launch().then(() => console.log("Telegram bot ishga tushdi")).catch(err => console.error("Bot xatosi:", err));
  process.once("SIGINT", () => bot.stop("SIGINT"));
  process.once("SIGTERM", () => bot.stop("SIGTERM"));
} else {
  console.log("BOT_TOKEN kiritilmagan — faqat Web App server ishlaydi.");
}

app.listen(PORT, () => console.log(`ITKODERS KINO server: ${PORT}`));
