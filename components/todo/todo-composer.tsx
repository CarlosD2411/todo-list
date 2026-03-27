"use client";

import { useI18n } from "@/components/i18n-provider";
import { useState, type FormEvent, type KeyboardEvent } from "react";

type TodoComposerProps = {
  onAdd: (title: string) => void;
  disabled?: boolean;
};

export function TodoComposer({ onAdd, disabled }: TodoComposerProps) {
  const { t } = useI18n();
  const [value, setValue] = useState("");

  function commit() {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onAdd(trimmed);
    setValue("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    commit();
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      commit();
    }
  }

  return (
    <section className="border-b border-ink px-6 py-5">
      <form onSubmit={onSubmit} className="flex flex-col gap-2">
        <label
          htmlFor="todo-composer"
          className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink/60"
        >
          {t("composer.label")}
        </label>
        <div className="flex border border-ink bg-surface">
          <input
            id="todo-composer"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            disabled={disabled}
            placeholder={t("composer.placeholder")}
            autoComplete="off"
            className="min-h-12 flex-1 border-0 bg-transparent px-4 py-3 text-base text-ink placeholder:text-ink/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={disabled || !value.trim()}
            className="border-l border-ink bg-accent px-5 text-sm font-medium text-ink transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-accent"
          >
            {t("composer.add")}
          </button>
        </div>
      </form>
    </section>
  );
}
