import { Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TodoStatusBadge } from "@/features/todos/components/TodoStatusBadge";
import type { Todo } from "@/features/todos/types/todo";
import { cn } from "@/lib/utils";

export interface TodoTableProps {
  todos: Todo[];
  loading?: boolean;
  onEdit: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
}

const TableSkeleton: React.FC = () => (
  <div className="space-y-2">
    {Array.from({ length: 4 }).map((_, index) => (
      <div
        key={index}
        className="h-12 animate-pulse rounded-md bg-muted"
      />
    ))}
  </div>
);

export const TodoTable: React.FC<TodoTableProps> = ({
  todos,
  loading,
  onEdit,
  onDelete,
}) => {
  return (
    <Card>
      <CardContent className="p-0">
        {loading ? (
          <div className="p-6">
            <TableSkeleton />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[30%]">Judul</TableHead>
                <TableHead className="w-[20%]">Status</TableHead>
                <TableHead className="w-[10%] text-center">Prioritas</TableHead>
                <TableHead className="w-[15%]">Jatuh Tempo</TableHead>
                <TableHead className="w-[15%]">Dibuat</TableHead>
                <TableHead className="w-[10%]" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {todos.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6}>
                    <div className="py-6 text-center text-sm text-muted-foreground">
                      Belum ada todo. Tambahkan todo baru untuk memulai.
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                todos.map((todo) => (
                  <TableRow key={todo.uuid}>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-foreground">
                          {todo.title}
                        </span>
                        {todo.description ? (
                          <span className="text-xs text-muted-foreground">
                            {todo.description}
                          </span>
                        ) : null}
                      </div>
                    </TableCell>
                    <TableCell>
                      <TodoStatusBadge status={todo.status} />
                    </TableCell>
                    <TableCell className="text-center">
                      <span
                        className={cn(
                          "inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-semibold",
                          todo.priority <= 2
                            ? "bg-destructive/10 text-destructive"
                            : todo.priority >= 4
                              ? "bg-muted text-muted-foreground"
                              : "bg-primary/10 text-primary",
                        )}
                      >
                        {todo.priority}
                      </span>
                    </TableCell>
                    <TableCell>
                      {todo.dueDate ? (
                        <time dateTime={todo.dueDate}>
                          {new Date(todo.dueDate).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </time>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          Tidak ditentukan
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <time dateTime={todo.createdAt}>
                        {new Date(todo.createdAt).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </time>
                    </TableCell>
                    <TableCell className="flex justify-end gap-2 pr-4">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => onEdit(todo)}
                      >
                        <Pencil className="h-4 w-4" />
                        <span className="sr-only">Edit todo</span>
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-destructive"
                        onClick={() => onDelete(todo)}
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Hapus todo</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};
