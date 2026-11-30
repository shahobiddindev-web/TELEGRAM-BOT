require("dotenv").config();

const { Telegraf } = require("telegraf");

const bot = new Telegraf(process.env.BOT_TOKEN);

// Yangi a'zo kirganda xabarni o'chirish
bot.on("new_chat_members", async (ctx) => {
try {
await ctx.deleteMessage();
console.log("Kirish xabari o'chirildi");
} catch (error) {
console.log("O'chirish xatosi:", error.message);
}
});

// A'zo chiqib ketganda xabarni o'chirish
bot.on("left_chat_member", async (ctx) => {
try {
await ctx.deleteMessage();
console.log("Chiqish xabari o'chirildi");
} catch (error) {
console.log("O'chirish xatosi:", error.message);
}
});

// BARCHA qo'shilish so'rovlarini avtomatik qabul qilish
bot.on("chat_join_request", async (ctx) => {
try {
await ctx.approveChatJoinRequest(ctx.from.id);

console.log(
  "SO'ROV QABUL QILINDI:",
  ctx.from.first_name,
  ctx.from.id
);
} catch (error) {
console.log("TASDIQLASH XATOSI:", error.message);
}
});

// Botni ishga tushirish
bot.launch({
allowedUpdates: ["message", "chat_join_request"]
});

console.log("BOT ISHGA TUSHDI!");

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));