"use client";

import { useI18n } from "@/components/i18n-provider";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ThemeToggle } from "@/components/theme-toggle";

type TodoHeaderProps = {
  activeCount: number;
  totalCount: number;
};

export function TodoHeader({ activeCount, totalCount }: TodoHeaderProps) {
  const { t } = useI18n();

  return (
    <header className="border-b border-ink px-6 py-8">
      <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink/60">
            {t("header.kicker")}
          </span>
          <h1 className="text-3xl font-medium tracking-tight text-ink md:text-4xl">
            {t("header.title")}
          </h1>
        </div>
        <div
          className="hidden h-px flex-1 self-center bg-muted md:mx-4 md:block"
          aria-hidden
        />
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
          <p className="whitespace-nowrap text-sm tabular-nums text-ink/70 sm:text-right">
            {activeCount} {t("header.active")}
            <span className="mx-2 text-muted">{t("header.countsSeparator")}</span>
            {totalCount} {t("header.total")}
          </p>
          <div
            className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
            role="group"
            aria-label={t("header.appearanceLabel")}
          >
            <ThemeToggle />
            <LocaleSwitcher />
          </div>
        </div>
      </div>
      <div className="h-px w-full bg-ink" />
    </header>
  );
}
