export type TodoStatus = "pending" | "in_progress" | "completed" | "archived";

export interface Todo {
  uuid: string;
  title: string;
  description?: string | null;
  status: TodoStatus;
  priority: number;
  dueDate?: string | null;
  completedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TodoFilter {
  status?: TodoStatus | "all";
  priority?: number | "all";
  search?: string;
}

export interface Pagination {
  currentPage: number;
  lastPage: number;
  perPage: number;
  total: number;
}

export interface PaginatedTodos {
  items: Todo[];
  pagination: Pagination;
}

export interface TodoFormValues {
  title: string;
  description: string;
  status: TodoStatus;
  priority: number;
  dueDate: string;
}
