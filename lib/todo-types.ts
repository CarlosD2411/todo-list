export type TodoFilter = "all" | "active" | "completed";

export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
};

export const STORAGE_KEY = "polestar-todos-v1";
