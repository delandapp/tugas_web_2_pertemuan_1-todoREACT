import { useCallback, useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { TodoFilters } from "@/features/todos/components/TodoFilters";
import { TodoFormDialog } from "@/features/todos/components/TodoFormDialog";
import { TodoTable } from "@/features/todos/components/TodoTable";
import { TodoPagination } from "@/features/todos/components/TodoPagination";
import { useTodos } from "@/features/todos/hooks/useTodos";
import type { Todo } from "@/features/todos/types/todo";
import { mapTodoToFormValues } from "@/features/todos/utils/mappers";
import type { TodoPayload } from "@/api/todoApi";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export const TodosPage: React.FC = () => {
  const { addToast } = useToast();
  const { state, applyFilters, setPage, createTodo, updateTodo, deleteTodo } =
    useTodos();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "update">("create");
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [todoToDelete, setTodoToDelete] = useState<Todo | null>(null);

  const initialFormValues = useMemo(
    () => (selectedTodo ? mapTodoToFormValues(selectedTodo) : undefined),
    [selectedTodo],
  );

  const openCreateForm = useCallback(() => {
    setFormMode("create");
    setSelectedTodo(null);
    setIsFormOpen(true);
  }, []);

  const openEditForm = useCallback((todo: Todo) => {
    setFormMode("update");
    setSelectedTodo(todo);
    setIsFormOpen(true);
  }, []);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setSelectedTodo(null);
  }, []);

  const handleSubmit = useCallback(
    async (payload: TodoPayload) => {
      const title = payload.title ?? selectedTodo?.title ?? "Todo";
      if (formMode === "create") {
        await createTodo(payload);
        addToast({
          title: "Todo berhasil dibuat",
          description: `Todo "${title}" telah ditambahkan.`,
          variant: "success",
        });
      } else if (selectedTodo) {
        await updateTodo(selectedTodo.uuid, payload);
        addToast({
          title: "Todo berhasil diperbarui",
          description: `Todo "${title}" telah diperbarui.`,
          variant: "success",
        });
      }
      closeForm();
    },
    [addToast, closeForm, createTodo, formMode, selectedTodo, updateTodo],
  );

  const confirmDelete = useCallback((todo: Todo) => {
    setTodoToDelete(todo);
  }, []);

  const handleDelete = useCallback(async () => {
    if (!todoToDelete) return;
    await deleteTodo(todoToDelete.uuid);
    addToast({
      title: "Todo dihapus",
      description: `Todo "${todoToDelete.title}" telah dihapus.`,
      variant: "destructive",
    });
    setTodoToDelete(null);
  }, [addToast, deleteTodo, todoToDelete]);

  const resetFilters = useCallback(() => {
    applyFilters({ status: "all", priority: "all", search: "" });
  }, [applyFilters]);

  return (
    <div className="container py-10">
      <Card className="mb-6 border-none bg-transparent shadow-none">
        <CardHeader className="p-0 pb-4">
          <CardTitle className="text-3xl font-semibold">
            Todo Service Dashboard
          </CardTitle>
          <CardDescription>
            Kelola daftar todo Anda dengan validasi yang kuat, arsitektur bersih, dan UI konsisten.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3 p-0">
          <Button onClick={openCreateForm}>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Todo
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <TodoFilters
          filters={state.filters}
          onChange={applyFilters}
          onReset={resetFilters}
        />

        <section className="space-y-4">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Daftar Todo
              </h2>
              <p className="text-sm text-muted-foreground">
                {state.pagination.total} todo ditemukan
              </p>
            </div>
          </header>
          <Separator />
          {state.error ? (
            <Alert variant="destructive">
              <AlertTitle>Gagal memuat data</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          ) : null}
          <TodoTable
            todos={state.todos}
            loading={state.loading}
            onEdit={openEditForm}
            onDelete={confirmDelete}
          />
          {state.pagination.lastPage > 1 ? (
            <TodoPagination
              pagination={state.pagination}
              onPageChange={setPage}
            />
          ) : null}
        </section>
      </div>

      <TodoFormDialog
        open={isFormOpen}
        mode={formMode}
        initialValues={initialFormValues}
        onClose={closeForm}
        onSubmit={handleSubmit}
      />

      <AlertDialog open={Boolean(todoToDelete)} onOpenChange={(open) => !open && setTodoToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus todo?</AlertDialogTitle>
            <AlertDialogDescription>
              Tindakan ini tidak dapat dibatalkan. Todo akan dihapus secara permanen.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setTodoToDelete(null)}>
              Batal
            </AlertDialogCancel>
            <AlertDialogAction onClick={() => { void handleDelete(); }}>
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
