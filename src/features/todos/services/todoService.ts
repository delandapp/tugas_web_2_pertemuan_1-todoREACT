import { todoApi, type TodoPayload, type TodoQuery } from "@/api/todoApi";
import { mapPaginatedTodos, mapTodo } from "@/features/todos/utils/mappers";
import type { PaginatedTodos, Todo } from "@/features/todos/types/todo";

export const todoService = {
  async getTodos(query?: TodoQuery): Promise<PaginatedTodos> {
    const response = await todoApi.fetchTodos(query);
    return mapPaginatedTodos(response);
  },

  async getTodo(uuid: string): Promise<Todo> {
    const response = await todoApi.fetchTodo(uuid);
    return mapTodo(response);
  },

  async createTodo(payload: TodoPayload): Promise<Todo> {
    const response = await todoApi.createTodo(payload);
    return mapTodo(response);
  },

  async updateTodo(uuid: string, payload: TodoPayload): Promise<Todo> {
    const response = await todoApi.updateTodo(uuid, payload);
    return mapTodo(response);
  },

  async deleteTodo(uuid: string): Promise<void> {
    await todoApi.deleteTodo(uuid);
  },
};
