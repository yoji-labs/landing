import type { ReactNode } from "react";

/** Visible owner-facing placeholder. Search the codebase for `<TodoMark` to find every open item. */
export function TodoMark({ children }: { children: ReactNode }) {
  return (
    <span className="todo-mark" data-todo="owner">
      <span aria-hidden="true">TODO</span>
      <span>{children}</span>
    </span>
  );
}
