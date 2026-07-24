export type Priority = "low" | "medium" | "high";
export type Category = "work" | "personal" | "study" | "sport" | "shopping" | "other";

export type Task = {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  category: Category;
  completed: boolean;
  favorite: boolean;
  createdAt: string;
  dueDate?: string;
};

export type TaskDraft = Pick<Task, "title" | "description" | "priority" | "category" | "dueDate">;
export type TaskFilter = "all" | "today" | "overdue" | "active" | "completed";
