import type { PaginatedResponse, TodoPayload, TodoResponse } from "@/api/todoApi";
import type { PaginatedTodos, Pagination, Todo, TodoFormValues } from "@/features/todos/types/todo";

export const mapTodo = (dto: TodoResponse): Todo => ({
  uuid: dto.uuid,
  title: dto.title,
  description: dto.description ?? "",
  status: dto.status,
  priority: dto.priority,
  dueDate: dto.due_date,
  completedAt: dto.completed_at,
  createdAt: dto.created_at,
  updatedAt: dto.updated_at,
});

export const mapPaginatedTodos = (
  response: PaginatedResponse<TodoResponse>,
): PaginatedTodos => {
  const meta = response.meta ?? {
    current_page: 1,
    last_page: 1,
    per_page: response.data.length,
    total: response.data.length,
  };

  const pagination: Pagination = {
    currentPage: meta.current_page ?? 1,
    lastPage: meta.last_page ?? 1,
    perPage: meta.per_page ?? response.data.length ?? 10,
    total: meta.total ?? response.data.length,
  };

  return {
    items: response.data.map(mapTodo),
    pagination,
  };
};

export const toTodoPayload = (values: TodoFormValues): TodoPayload => ({
  title: values.title,
  description: values.description || undefined,
  status: values.status,
  priority: values.priority,
  due_date: values.dueDate || undefined,
});

export const createInitialFormValues = (): TodoFormValues => ({
  title: "",
  description: "",
  status: "pending",
  priority: 3,
  dueDate: "",
});

export const mapTodoToFormValues = (todo: Todo): TodoFormValues => ({
  title: todo.title,
  description: todo.description ?? "",
  status: todo.status,
  priority: todo.priority,
  dueDate: todo.dueDate ?? "",
});
