import { Bot, InlineKeyboard } from "grammy";

const bot = new Bot(process.env.BOT_TOKEN);

bot.command("start", async (ctx) => {
  const keyboard = new InlineKeyboard()
    .text("🚗 RAM 1500 / TRX", "ram")
    .row()
    .text("🔧 Avto ehtiyat hissələri", "parts")
    .row()
    .text("🛒 Temu / AliExpress", "shopping");

  await ctx.reply("🚘 AVTO BAKI-yə xoş gəlmisiniz!", {
    reply_markup: keyboard
  });
});

bot.callbackQuery("ram", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.reply("RAM 1500 / TRX ehtiyat hissələri");
});

bot.callbackQuery("parts", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.reply("Hansı ehtiyat hissəsi lazımdır?");
});

bot.callbackQuery("shopping", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.reply("Temu və AliExpress sifarişləri");
});

bot.start();
