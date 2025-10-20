import { useCallback, useEffect, useReducer } from "react";

import { ApiError } from "@/api/errors";
import type { TodoPayload, TodoQuery } from "@/api/todoApi";
import { todoService } from "@/features/todos/services/todoService";
import type {
  PaginatedTodos,
  Pagination,
  Todo,
  TodoFilter,
  TodoStatus,
} from "@/features/todos/types/todo";

interface State {
  todos: Todo[];
  pagination: Pagination;
  filters: Required<TodoFilter>;
  loading: boolean;
  error?: string;
}

type Action =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: PaginatedTodos }
  | { type: "FETCH_FAILURE"; payload: { message: string } }
  | { type: "APPLY_FILTERS"; payload: Partial<TodoFilter> }
  | { type: "SET_PAGE"; payload: number }
  | { type: "UPSERT_TODO"; payload: Todo }
  | { type: "REMOVE_TODO"; payload: string };

const initialState: State = {
  todos: [],
  pagination: {
    currentPage: 1,
    lastPage: 1,
    perPage: 10,
    total: 0,
  },
  filters: {
    status: "all",
    priority: "all",
    search: "",
  },
  loading: false,
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: undefined };
    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        todos: action.payload.items,
        pagination: action.payload.pagination,
      };
    case "FETCH_FAILURE":
      return { ...state, loading: false, error: action.payload.message };
    case "APPLY_FILTERS":
      return {
        ...state,
        filters: {
          ...state.filters,
          ...action.payload,
        },
        pagination: {
          ...state.pagination,
          currentPage: 1,
        },
      };
    case "SET_PAGE":
      return {
        ...state,
        pagination: {
          ...state.pagination,
          currentPage: action.payload,
        },
      };
    case "UPSERT_TODO": {
      const exists = state.todos.some((todo) => todo.uuid === action.payload.uuid);
      const todos = exists
        ? state.todos.map((todo) =>
            todo.uuid === action.payload.uuid ? action.payload : todo,
          )
        : [action.payload, ...state.todos];
      return {
        ...state,
        todos,
      };
    }
    case "REMOVE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.uuid !== action.payload),
        pagination: {
          ...state.pagination,
          total: Math.max(state.pagination.total - 1, 0),
        },
      };
    default:
      return state;
  }
};

export const useTodos = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const { status, priority, search } = state.filters;
  const { currentPage, perPage } = state.pagination;

  const fetchTodos = useCallback(async () => {
    const query: TodoQuery = {
      page: currentPage,
      per_page: perPage,
    };

    if (status !== "all") {
      query.status = status as TodoStatus;
    }

    if (priority !== "all") {
      query.priority = Number(priority);
    }

    if (search) {
      query.search = search;
    }

    dispatch({ type: "FETCH_START" });
    try {
      const result = await todoService.getTodos(query);
      dispatch({ type: "FETCH_SUCCESS", payload: result });
    } catch (error) {
      let message = "Gagal memuat data todo.";
      if (error instanceof ApiError) {
        message = error.message;
      }
      dispatch({ type: "FETCH_FAILURE", payload: { message } });
    }
  }, [currentPage, perPage, priority, search, status]);

  useEffect(() => {
    void fetchTodos();
  }, [fetchTodos]);

  const applyFilters = useCallback((filters: Partial<TodoFilter>) => {
    dispatch({ type: "APPLY_FILTERS", payload: filters });
  }, []);

  const setPage = useCallback((page: number) => {
    dispatch({ type: "SET_PAGE", payload: page });
  }, []);

  const createTodo = useCallback(async (payload: TodoPayload) => {
    const todo = await todoService.createTodo(payload);
    dispatch({ type: "UPSERT_TODO", payload: todo });
    void fetchTodos();
  }, [fetchTodos]);

  const updateTodo = useCallback(async (uuid: string, payload: TodoPayload) => {
    const todo = await todoService.updateTodo(uuid, payload);
    dispatch({ type: "UPSERT_TODO", payload: todo });
    void fetchTodos();
  }, [fetchTodos]);

  const deleteTodo = useCallback(async (uuid: string) => {
    await todoService.deleteTodo(uuid);
    dispatch({ type: "REMOVE_TODO", payload: uuid });
    void fetchTodos();
  }, [fetchTodos]);

  return {
    state,
    fetchTodos,
    applyFilters,
    setPage,
    createTodo,
    updateTodo,
    deleteTodo,
  };
};
