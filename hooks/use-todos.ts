"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from "react";
import { loadTodos, saveTodos } from "@/lib/todo-storage";
import type { Todo, TodoFilter } from "@/lib/todo-types";

type State = {
  todos: Todo[];
  filter: TodoFilter;
  hydrated: boolean;
};

type Action =
  | { type: "hydrate"; todos: Todo[] }
  | { type: "add"; title: string }
  | { type: "toggle"; id: string }
  | { type: "remove"; id: string }
  | { type: "rename"; id: string; title: string }
  | { type: "setFilter"; filter: TodoFilter }
  | { type: "clearCompleted" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      return { ...state, todos: action.todos, hydrated: true };
    case "add": {
      const title = action.title.trim();
      if (!title) return state;
      const todo: Todo = {
        id: crypto.randomUUID(),
        title,
        completed: false,
        createdAt: Date.now(),
      };
      return { ...state, todos: [todo, ...state.todos] };
    }
    case "toggle":
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.id ? { ...t, completed: !t.completed } : t
        ),
      };
    case "remove":
      return {
        ...state,
        todos: state.todos.filter((t) => t.id !== action.id),
      };
    case "rename": {
      const title = action.title.trim();
      if (!title) return state;
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.id ? { ...t, title } : t
        ),
      };
    }
    case "setFilter":
      return { ...state, filter: action.filter };
    case "clearCompleted":
      return {
        ...state,
        todos: state.todos.filter((t) => !t.completed),
      };
    default:
      return state;
  }
}

const initialState: State = {
  todos: [],
  filter: "all",
  hydrated: false,
};

export function useTodos() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const skipNextPersist = useRef(true);

  useEffect(() => {
    const stored = loadTodos();
    dispatch({ type: "hydrate", todos: stored ?? [] });
    skipNextPersist.current = true;
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    if (skipNextPersist.current) {
      skipNextPersist.current = false;
      return;
    }
    saveTodos(state.todos);
  }, [state.todos, state.hydrated]);

  const filteredTodos = useMemo(() => {
    switch (state.filter) {
      case "active":
        return state.todos.filter((t) => !t.completed);
      case "completed":
        return state.todos.filter((t) => t.completed);
      default:
        return state.todos;
    }
  }, [state.todos, state.filter]);

  const activeCount = useMemo(
    () => state.todos.filter((t) => !t.completed).length,
    [state.todos]
  );

  const completedCount = useMemo(
    () => state.todos.filter((t) => t.completed).length,
    [state.todos]
  );

  const addTodo = useCallback((title: string) => {
    dispatch({ type: "add", title });
  }, []);

  const toggleTodo = useCallback((id: string) => {
    dispatch({ type: "toggle", id });
  }, []);

  const removeTodo = useCallback((id: string) => {
    dispatch({ type: "remove", id });
  }, []);

  const renameTodo = useCallback((id: string, title: string) => {
    dispatch({ type: "rename", id, title });
  }, []);

  const setFilter = useCallback((filter: TodoFilter) => {
    dispatch({ type: "setFilter", filter });
  }, []);

  const clearCompleted = useCallback(() => {
    dispatch({ type: "clearCompleted" });
  }, []);

  return {
    todos: filteredTodos,
    allTodos: state.todos,
    filter: state.filter,
    hydrated: state.hydrated,
    activeCount,
    completedCount,
    addTodo,
    toggleTodo,
    removeTodo,
    renameTodo,
    setFilter,
    clearCompleted,
  };
}
