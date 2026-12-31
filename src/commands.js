
import { InlineKeyboard } from "grammy"

export function registerCommands(bot) {
  bot.command("start", async (ctx) => {
    const kb = new InlineKeyboard()
      .text("🚗 RAM 1500 / TRX", "ram").row()
      .text("🔧 Avto ehtiyat hissələri", "parts").row()
      .text("🛒 Temu / AliExpress", "shopping").row()
      .text("🏠 Ev və mətbəx", "home").row()
      .text("📱 Telefon və elektronika", "tech").row()
      .text("🔎 Məhsul axtar / sifariş", "order").row()
      .text("☎️ Əlaqə", "contact")

    await ctx.reply("AVTO BAKI mağazasına xoş gəlmisiniz!", {
      reply_markup: kb
    })
  })

  bot.callbackQuery("ram", async ctx => {
    await ctx.answerCallbackQuery()
    await ctx.reply("RAM 1500 və TRX məhsulları.")
  })

  bot.callbackQuery("parts", async ctx => {
    await ctx.answerCallbackQuery()
    await ctx.reply("Avto ehtiyat hissələri.")
  })

  bot.callbackQuery("shopping", async ctx => {
    await ctx.answerCallbackQuery()
    await ctx.reply("Temu / AliExpress sifarişləri.")
  })

  bot.callbackQuery("home", async ctx => {
    await ctx.answerCallbackQuery()
    await ctx.reply("Ev və mətbəx məhsulları.")
  })

  bot.callbackQuery("tech", async ctx => {
    await ctx.answerCallbackQuery()
    await ctx.reply("Telefon və elektronika.")
  })

  bot.callbackQuery("order", async ctx => {
    await ctx.answerCallbackQuery()
    await ctx.reply("Məhsulun şəklini və ya linkini göndərin.")
  })

  bot.callbackQuery("contact", async ctx => {
    await ctx.answerCallbackQuery()
    await ctx.reply("Əlaqə: @avtobaki2026bot")
  })
}
