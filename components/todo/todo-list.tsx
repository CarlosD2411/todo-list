"use client";

import { useI18n } from "@/components/i18n-provider";
import type { Todo } from "@/lib/todo-types";
import { TodoRow } from "./todo-row";

type TodoListProps = {
  todos: Todo[];
  filterLabel: string;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onRename: (id: string, title: string) => void;
};

export function TodoList({
  todos,
  filterLabel,
  onToggle,
  onRemove,
  onRename,
}: TodoListProps) {
  const { t } = useI18n();

  return (
    <div
      id="panel-todo-list"
      role="tabpanel"
      aria-label={t("list.panelAriaLabel", { label: filterLabel })}
    >
      {todos.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
          <div className="h-px w-16 bg-muted" aria-hidden />
          <p className="max-w-xs text-sm leading-relaxed text-ink/50">
            {t("list.empty")}
          </p>
          <div className="h-px w-full max-w-[200px] bg-ink/10" aria-hidden />
        </div>
      ) : (
        <ul className="divide-y divide-ink/15">
          {todos.map((todo) => (
            <TodoRow
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onRemove={onRemove}
              onRename={onRename}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
