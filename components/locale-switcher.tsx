"use client";

import { useI18n } from "@/components/i18n-provider";
import type { Locale } from "@/lib/i18n-config";
import { locales } from "@/lib/i18n-config";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function LocaleSwitcher() {
  const pathname = usePathname();
  const { locale, t } = useI18n();

  const rest = pathname.replace(/^\/[^/]+/, "");
  const suffix = rest && rest !== "/" ? rest : "";

  const labels: Record<Locale, string> = {
    en: t("locale.switchToEn"),
    es: t("locale.switchToEs"),
  };

  return (
    <div
      className="flex border border-ink bg-surface"
      role="group"
      aria-label={t("locale.switchLabel")}
    >
      {locales.map((loc, index) => {
        const active = locale === loc;
        const href = `/${loc}${suffix}`;
        return (
          <Link
            key={loc}
            href={href}
            hrefLang={loc}
            aria-current={active ? "page" : undefined}
            className={`px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${
              index > 0 ? "border-l border-ink" : ""
            } ${active ? "bg-accent text-ink" : "text-ink/60 hover:bg-line-subtle/40"}`}
          >
            {labels[loc]}
          </Link>
        );
      })}
    </div>
  );
}
