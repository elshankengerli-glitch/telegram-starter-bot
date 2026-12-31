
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

  bot.callbackQuery("ram", ctx => ctx.reply("RAM 1500 və TRX məhsulları."))
  bot.callbackQuery("parts", ctx => ctx.reply("Avto ehtiyat hissələri."))
  bot.callbackQuery("shopping", ctx => ctx.reply("Temu / AliExpress sifarişləri."))
  bot.callbackQuery("home", ctx => ctx.reply("Ev və mətbəx məhsulları."))
  bot.callbackQuery("tech", ctx => ctx.reply("Telefon və elektronika."))
  bot.callbackQuery("order", ctx => ctx.reply("Məhsulun şəklini və ya linkini göndərin."))
  bot.callbackQuery("contact", ctx => ctx.reply("Əlaqə: @avtobaki2026bot"))
}

