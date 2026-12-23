import { Telegraf } from "telegraf";

const WEB_APP_URL = "https://re-zero-kara.vercel.app";
const bot = new Telegraf(process.env.BOT_TOKEN);

bot.command("ver", (ctx) =>
  ctx.reply("¡Bienvenido al portal de Re:Zero!", {
    reply_markup: { inline_keyboard: [[{ text: "Abrir Biblioteca Re:Zero", web_app: { url: WEB_APP_URL } }]] },
  }),
);

export default async (req, res) => {
  try {
    await bot.handleUpdate(req.body);
    res.status(200).send("OK");
  } catch {
    res.status(500).send("Error");
  }
};
