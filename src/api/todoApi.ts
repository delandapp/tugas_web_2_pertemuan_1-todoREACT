import { apiClient } from "@/api/client";

export interface TodoResponse {
  uuid: string;
  title: string;
  description: string | null;
  status: "pending" | "in_progress" | "completed" | "archived";
  priority: number;
  due_date: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta?: {
    current_page?: number;
    last_page?: number;
    per_page?: number;
    total?: number;
  };
  links?: Record<string, string | null>;
  filters?: Record<string, unknown>;
}

export interface TodoQuery {
  status?: string;
  priority?: number;
  due_before?: string;
  due_after?: string;
  search?: string;
  page?: number;
  per_page?: number;
}

export type TodoPayload = Partial<
  Pick<
    TodoResponse,
    "title" | "description" | "status" | "priority" | "due_date" | "completed_at"
  >
>;

export const todoApi = {
  async fetchTodos(params?: TodoQuery): Promise<PaginatedResponse<TodoResponse>> {
    const response = await apiClient.get<PaginatedResponse<TodoResponse>>("/todos", {
      params,
    });
    return response.data;
  },

  async fetchTodo(uuid: string): Promise<TodoResponse> {
    const response = await apiClient.get<TodoResponse>(`/todos/${uuid}`);
    return response.data;
  },

  async createTodo(payload: TodoPayload): Promise<TodoResponse> {
    const response = await apiClient.post<TodoResponse>("/todos", payload);
    return response.data;
  },

  async updateTodo(uuid: string, payload: TodoPayload): Promise<TodoResponse> {
    const response = await apiClient.put<TodoResponse>(`/todos/${uuid}`, payload);
    return response.data;
  },

  async deleteTodo(uuid: string): Promise<void> {
    await apiClient.delete(`/todos/${uuid}`);
  },
};
