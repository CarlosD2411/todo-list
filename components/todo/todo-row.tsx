"use client";

import { useI18n } from "@/components/i18n-provider";
import type { Todo } from "@/lib/todo-types";
import { useLayoutEffect, useRef, useState } from "react";

type TodoRowProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onRename: (id: string, title: string) => void;
};

export function TodoRow({ todo, onToggle, onRemove, onRename }: TodoRowProps) {
  const { t } = useI18n();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    if (!editing) return;
    const el = inputRef.current;
    if (!el) return;
    el.focus();
    el.select();
  }, [editing]);

  function startEditing() {
    setDraft(todo.title);
    setEditing(true);
  }

  function save() {
    const trimmed = draft.trim();
    if (trimmed) onRename(todo.id, trimmed);
    else setDraft(todo.title);
    setEditing(false);
  }

  function cancel() {
    setDraft(todo.title);
    setEditing(false);
  }

  const toggleLabel = todo.completed
    ? t("row.markActive", { title: todo.title })
    : t("row.markCompleted", { title: todo.title });

  return (
    <li className="flex min-h-14 items-stretch">
      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 px-4 py-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="size-4 shrink-0 border border-ink accent-accent"
          aria-label={toggleLabel}
        />
        {editing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                save();
              }
              if (e.key === "Escape") {
                e.preventDefault();
                cancel();
              }
            }}
            className="min-w-0 flex-1 border border-ink bg-surface px-2 py-1 text-base text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={t("row.editAriaLabel")}
          />
        ) : (
          <span
            role="button"
            tabIndex={0}
            onDoubleClick={startEditing}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                startEditing();
              }
            }}
            className={`min-w-0 flex-1 text-left text-base ${
              todo.completed
                ? "text-ink/40 line-through"
                : "text-ink"
            }`}
          >
            {todo.title}
          </span>
        )}
      </label>
      <button
        type="button"
        onClick={() => onRemove(todo.id)}
        className="shrink-0 border-l border-ink/20 px-4 text-xs font-medium uppercase tracking-wider text-ink/50 transition-colors hover:bg-line-subtle/40 hover:text-ink"
        aria-label={t("row.removeAriaLabel", { title: todo.title })}
      >
        {t("row.remove")}
      </button>
    </li>
  );
}
