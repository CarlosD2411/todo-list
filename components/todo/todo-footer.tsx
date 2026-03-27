"use client";

import { useI18n } from "@/components/i18n-provider";

type TodoFooterProps = {
  completedCount: number;
  onClearCompleted: () => void;
};

export function TodoFooter({
  completedCount,
  onClearCompleted,
}: TodoFooterProps) {
  const { t } = useI18n();
  const canClear = completedCount > 0;

  return (
    <footer className="flex flex-col gap-3 border-t border-ink px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink/45">
        {t("footer.storageNote")}
      </p>
      <button
        type="button"
        disabled={!canClear}
        onClick={onClearCompleted}
        className="self-start border border-ink bg-surface px-4 py-2 text-xs font-medium uppercase tracking-wider text-ink transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-surface sm:self-auto"
      >
        {t("footer.clearCompleted", { count: completedCount })}
      </button>
    </footer>
  );
}
