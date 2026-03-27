"use client";

import { useI18n } from "@/components/i18n-provider";
import { Panel } from "@/components/ui/panel";
import { useTodos } from "@/hooks/use-todos";
import type { TodoFilter } from "@/lib/todo-types";
import { TodoComposer } from "./todo-composer";
import { TodoFilters } from "./todo-filters";
import { TodoFooter } from "./todo-footer";
import { TodoHeader } from "./todo-header";
import { TodoList } from "./todo-list";

const FILTER_KEYS: Record<TodoFilter, string> = {
  all: "list.filterLabels.all",
  active: "list.filterLabels.active",
  completed: "list.filterLabels.completed",
};

export function TodoApp() {
  const { t } = useI18n();
  const {
    todos,
    allTodos,
    filter,
    hydrated,
    activeCount,
    completedCount,
    addTodo,
    toggleTodo,
    removeTodo,
    renameTodo,
    setFilter,
    clearCompleted,
  } = useTodos();

  const filterLabel = t(FILTER_KEYS[filter]);

  return (
    <Panel className="w-full max-w-2xl">
      <TodoHeader activeCount={activeCount} totalCount={allTodos.length} />
      <TodoComposer onAdd={addTodo} disabled={!hydrated} />
      <TodoFilters value={filter} onChange={setFilter} />
      <TodoList
        todos={todos}
        filterLabel={filterLabel}
        onToggle={toggleTodo}
        onRemove={removeTodo}
        onRename={renameTodo}
      />
      <TodoFooter
        completedCount={completedCount}
        onClearCompleted={clearCompleted}
      />
    </Panel>
  );
}
