JavaScript

import { InlineKeyboard } from "grammy"

export function registerCommands(bot) {
  bot.command("start", async (ctx) => {
    const keyboard = new InlineKeyboard()
      .text("🚗 RAM 1500 / TRX", "ram")
      .row()
      .text("🔧 Avto ehtiyat hissələri", "parts")
      .row()
      .text("🛒 Temu / AliExpress", "shopping")
      .row()
      .text("🏠 Ev və mətbəx", "home")
      .row()
      .text("📱 Telefon və elektronika", "electronics")
      .row()
      .text("🔎 Məhsul axtar / sifariş", "order")
      .row()
      .text("☎️ Əlaqə", "contact")

    await ctx.reply("🚘 AVTO BAKI mağazasına xoş gəlmisiniz!\n\nNə axtarırsınız? Aşağıdan seçin:", {
      reply_markup: keyboard
    })
  })

  bot.command("help", (ctx) => ctx.reply("Məhsul axtarmaq üçün /start yazın."))

  bot.callbackQuery("ram", (ctx) => ctx.reply("RAM 1500 / TRX bölməsi"))
  bot.callbackQuery("parts", (ctx) => ctx.reply("Avto ehtiyat hissələri"))
  bot.callbackQuery("shopping", (ctx) => ctx.reply("Temu / AliExpress məhsulları"))
  bot.callbackQuery("home", (ctx) => ctx.reply("Ev və mətbəx məhsulları"))
  bot.callbackQuery("electronics", (ctx) => ctx.reply("Telefon və elektronika"))
  bot.callbackQuery("order", (ctx) => ctx.reply("Axtardığınız məhsulun adını göndərin."))
  bot.callbackQuery("contact", (ctx) => ctx.reply("Əlaqə: @avtobaki2026bot"))

  bot.on("message:text", (ctx) => {
    if (!ctx.message.text.startsWith("/")) {
      return ctx.reply("Məhsul sorğunuz qəbul edildi.")
    }
  })
}

