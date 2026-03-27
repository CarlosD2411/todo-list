import { TodoApp } from "@/components/todo/todo-app";

export default function Home() {
  return (
    <div className="page-frame flex min-h-full flex-1 flex-col items-center p-4 py-10 md:p-8 md:py-14">
      <TodoApp />
    </div>
  );
}
