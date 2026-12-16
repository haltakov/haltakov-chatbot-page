// Invoked before database access. Diagnostics never contain credentials.
const required = [
  "TELEGRAM_WEBHOOK_URL",
  "TELEGRAM_WEBHOOK_SECRET",
  "TELEGRAM_ADMIN_USER_ID",
  "OPENAI_API_KEY",
  "OPENAI_ORGANIZATION_ID",
  "OPENAI_PROJECT_ID",
  "OPENAI_VECTOR_STORE_ID",
  "TELEGRAM_BOT_TOKEN",
  "TELEGRAM_CHAT_ID"
];
function validateStartup(env = process.env) {
  if (env.APP_ENV !== "prod" && env.APP_ENV !== "dev") throw new Error("Invalid APP_ENV");
  for (const key of required) {
    if (!env[key]?.trim()) throw new Error("Missing " + key);
  }
  if (required.includes("DATABASE_URL") &&
      (!URL.canParse(env.DATABASE_URL) || !/^postgres(ql)?:\/\//.test(env.DATABASE_URL)))
    throw new Error("Invalid DATABASE_URL");
  if (required.includes("BETTER_AUTH_SECRET") && env.BETTER_AUTH_SECRET.length < 32)
    throw new Error("Invalid BETTER_AUTH_SECRET");
}
module.exports = { validateStartup };
