"use client";

import { useI18n } from "@/components/i18n-provider";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { t } = useI18n();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Defer theme label until client so it matches resolvedTheme (next-themes).
    queueMicrotask(() => setMounted(true));
  }, []);

  if (!mounted) {
    return (
      <div
        className="h-8 min-w-[3.25rem] border border-ink bg-surface"
        aria-hidden
      />
    );
  }

  const isDark = resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const label = isDark ? t("theme.toLight") : t("theme.toDark");

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      className="border border-ink bg-surface px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ink/60 transition-colors hover:bg-line-subtle/40 hover:text-ink"
      aria-label={label}
      title={label}
    >
      {label}
    </button>
  );
}
