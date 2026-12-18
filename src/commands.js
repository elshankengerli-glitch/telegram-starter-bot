

import { InlineKeyboard } from "grammy"

const requests = new Map()

const menu = new InlineKeyboard()
  .text("🚘 Avtomobil hissələri", "auto").row()
  .text("🛻 RAM TRX / RAM 1500", "ram").row()
  .text("📦 Temu / AliExpress", "temu").row()
  .text("🏠 Ev və mətbəx", "home").row()
  .text("📱 Telefon və elektronika", "tech").row()
  .text("🔍 Məhsul axtar / sifariş", "search").row()
  .text("☎️ Əlaqə", "contact")

export function registerCommands(bot) {
  bot.command("start", async (ctx) => {
    await ctx.reply(
      "🛍 AVTO BAKI mağazasına xoş gəlmisiniz!\n\nAvtomobil hissələri və müxtəlif məhsulları bizdən sifariş edə bilərsiniz.\n\nHansı bölməni seçirsiniz?",
      { reply_markup: menu }
    )
  })

  bot.command("help", (ctx) =>
    ctx.reply("Məhsul seçmək üçün /start yazın.\nSifariş müraciəti üçün Məhsul axtar düyməsini seçin.")
  )

  bot.command("cancel", (ctx) => {
    requests.delete(ctx.chat.id)
    return ctx.reply("Müraciət ləğv edildi. /start yazaraq yenidən başlaya bilərsiniz.")
  })

  const categories = {
    auto: "🚘 Avtomobil ehtiyat hissələri\n\nMüxtəlif markalar üçün detallar, aksesuarlar və sifarişlər.",
    ram: "🛻 RAM TRX / RAM 1500\n\nKuzov, podkrilnik, disk, təkər, kamera və digər hissələr.",
    temu: "📦 Temu / AliExpress\n\nXırdavat, faydalı əşyalar, gündəlik məhsullar və aksesuarlar.",
    home: "🏠 Ev və mətbəx\n\nMətbəx alətləri, ev əşyaları və təşkilatçılar.",
    tech: "📱 Telefon və elektronika\n\nAdapterlər, kabellər, tutacaqlar və elektron aksesuarlar."
  }

  for (const [key, description] of Object.entries(categories)) {
    bot.callbackQuery(key, async (ctx) => {
      await ctx.answerCallbackQuery()
      await ctx.reply(description + "\n\nMəhsulun adını və ya şəklini göndərmək üçün aşağıdakı düyməni seçin.", {
        reply_markup: new InlineKeyboard().text("🔍 Məhsul axtar", "search")
      })
    })
  }

  bot.callbackQuery("search", async (ctx) => {
    requests.set(ctx.chat.id, true)
    await ctx.answerCallbackQuery()
    await ctx.reply("Məhsulun adını, şəklini və ya internet linkini göndərin.\n\nBiz sizin üçün qiymət və sifariş imkanını yoxlayaq.\n\nLəğv etmək üçün /cancel yazın.")
  })

  bot.callbackQuery("contact", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply("☎️ AVTO BAKI\n\nMəhsulun adını və əlaqə nömrənizi müraciətinizdə qeyd edin.")
  })

  bot.on("message:text", async (ctx) => {
    if (requests.has(ctx.chat.id)) {
      requests.delete(ctx.chat.id)
      await ctx.reply(
        "✅ Müraciətiniz qəbul edildi!\n\nMəhsul və qiymət yoxlanılmalıdır. Bu hələ sifariş və ya ödəniş təsdiqi deyil.\n\nHeç bir ödəniş etməyin. /start ilə mağazaya qayıda bilərsiniz.",
        { reply_markup: menu }
      )
      return
    }

    await ctx.reply("Mağazanın bölmələrinə baxmaq üçün /start yazın.")
  })
}
