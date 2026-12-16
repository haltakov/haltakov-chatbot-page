// Only public settings belong in the hosted profile. Keep local CLI overrides local.
const production: Readonly<Record<string, string>> = {
  "OPENAI_MODEL": "gpt-5.4-mini"
};

export const runtimeConfig: Readonly<Record<string, string | undefined>> =
  new Proxy({}, {
    get(_, key) {
      if (typeof key !== "string") return undefined;
      if (process.env.APP_ENV === "prod" && Object.hasOwn(production, key))
        return production[key];
      return process.env[key];
    },
  });
