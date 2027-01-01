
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

    await ctx.reply(
      "AVTO BAKI mağazasına xoş gəlmisiniz!",
      { reply_markup: kb }
    )
  })

  bot.callbackQuery(/^(ram|parts|shopping|home|tech|order|contact)$/, async (ctx) => {
    await ctx.answerCallbackQuery()

    const messages = {
      ram: "RAM 1500 və TRX məhsulları.",
      parts: "Hansı avtomobil üçün ehtiyat hissəsi lazımdır?",
      shopping: "Temu / AliExpress məhsulunun linkini göndərin.",
      home: "Ev və mətbəx məhsulları.",
      tech: "Telefon və elektronika məhsulları.",
      order: "Məhsulun şəklini və ya linkini göndərin.",
      contact: "Əlaqə: @avtobaki2026bot"
    }

    await ctx.reply(messages[ctx.callbackQuery.data])
  })
}
