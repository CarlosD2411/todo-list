"use client";

import { useI18n } from "@/components/i18n-provider";
import type { TodoFilter } from "@/lib/todo-types";

type TodoFiltersProps = {
  value: TodoFilter;
  onChange: (filter: TodoFilter) => void;
};

export function TodoFilters({ value, onChange }: TodoFiltersProps) {
  const { t } = useI18n();

  const filters: { id: TodoFilter; labelKey: string }[] = [
    { id: "all", labelKey: "filters.all" },
    { id: "active", labelKey: "filters.active" },
    { id: "completed", labelKey: "filters.done" },
  ];

  return (
    <nav
      className="flex border-b border-ink"
      role="tablist"
      aria-label={t("filters.ariaLabel")}
    >
      {filters.map((f, i) => {
        const selected = value === f.id;
        return (
          <button
            key={f.id}
            type="button"
            role="tab"
            id={`tab-${f.id}`}
            aria-selected={selected}
            aria-controls="panel-todo-list"
            tabIndex={0}
            onClick={() => onChange(f.id)}
            className={`relative flex-1 border-ink py-3 text-center text-sm font-medium transition-colors focus:z-10 ${
              i > 0 ? "border-l" : ""
            } ${selected ? "bg-accent text-ink" : "bg-surface text-ink/70 hover:bg-line-subtle/30"}`}
          >
            {t(f.labelKey)}
          </button>
        );
      })}
    </nav>
  );
}
