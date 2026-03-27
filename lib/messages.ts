import type { Locale } from "./i18n-config";
import type { Messages } from "./messages-types";

export async function getMessages(locale: Locale): Promise<Messages> {
  switch (locale) {
    case "es":
      return (await import("@/locales/es.json")).default;
    default:
      return (await import("@/locales/en.json")).default;
  }
}
