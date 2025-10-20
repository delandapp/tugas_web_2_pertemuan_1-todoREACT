import { useEffect } from "react";
import { CalendarDays, ClipboardList } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useTodoForm } from "@/features/todos/hooks/useTodoForm";
import type { TodoFormValues, TodoStatus } from "@/features/todos/types/todo";
import type { TodoPayload } from "@/api/todoApi";

export interface TodoFormDialogProps {
  open: boolean;
  mode: "create" | "update";
  initialValues?: TodoFormValues;
  onClose: () => void;
  onSubmit: (payload: TodoPayload) => Promise<void>;
}

const statusLabels: Record<TodoStatus, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
  archived: "Archived",
};

export const TodoFormDialog: React.FC<TodoFormDialogProps> = ({
  open,
  mode,
  initialValues,
  onClose,
  onSubmit,
}) => {
  const {
    values,
    errors,
    statusOptions,
    formError,
    isSubmitting,
    handleChange,
    handleSubmit,
    setValues,
    resetForm,
  } = useTodoForm({
    initialValues,
    onSubmit,
  });

  useEffect(() => {
    if (open && initialValues) {
      setValues(initialValues);
    }
    if (open && !initialValues) {
      resetForm();
    }
  }, [initialValues, open, resetForm, setValues]);

  const dialogTitle =
    mode === "create" ? "Tambah Todo Baru" : "Perbarui Todo";

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => (nextOpen ? null : onClose())}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            {dialogTitle}
          </DialogTitle>
          <DialogDescription>
            Lengkapi informasi berikut untuk {mode === "create" ? "membuat" : "memperbarui"} todo.
          </DialogDescription>
        </DialogHeader>

        <form
          className="space-y-4"
          onSubmit={(event) => {
            void handleSubmit(event);
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="title">Judul</Label>
            <Input
              id="title"
              value={values.title}
              onChange={(event) => handleChange("title", event.target.value)}
              placeholder="Contoh: Kerjakan tugas kuliah"
            />
            {errors.title ? (
              <p className="text-xs text-destructive">{errors.title}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Deskripsi</Label>
            <Textarea
              id="description"
              value={values.description}
              onChange={(event) => handleChange("description", event.target.value)}
              placeholder="Detail singkat todo..."
              rows={3}
            />
            {errors.description ? (
              <p className="text-xs text-destructive">{errors.description}</p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={values.status}
                onValueChange={(value) => handleChange("status", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status} value={status}>
                      {statusLabels[status]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.status ? (
                <p className="text-xs text-destructive">{errors.status}</p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Prioritas (1-5)</Label>
              <Input
                id="priority"
                type="number"
                min={1}
                max={5}
                value={values.priority}
                onChange={(event) =>
                  handleChange("priority", Number(event.target.value))
                }
              />
              {errors.priority ? (
                <p className="text-xs text-destructive">{errors.priority}</p>
              ) : null}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dueDate" className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-muted-foreground" />
              Tanggal Jatuh Tempo
            </Label>
            <Input
              id="dueDate"
              type="date"
              value={values.dueDate}
              onChange={(event) => handleChange("dueDate", event.target.value)}
            />
            {errors.dueDate ? (
              <p className="text-xs text-destructive">{errors.dueDate}</p>
            ) : null}
          </div>

          {formError ? (
            <Alert variant="destructive">
              <AlertTitle>Gagal menyimpan</AlertTitle>
              <AlertDescription>{formError}</AlertDescription>
            </Alert>
          ) : null}

          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                onClose();
                resetForm();
              }}
            >
              Batal
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? mode === "create"
                  ? "Menyimpan..."
                  : "Memperbarui..."
                : mode === "create"
                  ? "Simpan Todo"
                  : "Simpan perubahan"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
