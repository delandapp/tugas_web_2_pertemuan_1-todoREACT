import { useMemo } from "react";
import type { ChangeEvent } from "react";
import { SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TodoFilter, TodoStatus } from "@/features/todos/types/todo";

export interface TodoFiltersProps {
  filters: Required<TodoFilter>;
  onChange: (filters: Partial<TodoFilter>) => void;
  onReset: () => void;
}

const statusOptions: Array<{ value: TodoStatus | "all"; label: string }> = [
  { value: "all", label: "Semua status" },
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "archived", label: "Archived" },
];

const priorityOptions = [
  { value: "all", label: "Semua prioritas" },
  { value: "1", label: "1 - Sangat Penting" },
  { value: "2", label: "2" },
  { value: "3", label: "3 - Normal" },
  { value: "4", label: "4" },
  { value: "5", label: "5 - Rendah" },
];

export const TodoFilters: React.FC<TodoFiltersProps> = ({
  filters,
  onChange,
  onReset,
}) => {
  const statusValue = useMemo(() => filters.status ?? "all", [filters.status]);
  const priorityValue = useMemo(
    () => String(filters.priority ?? "all"),
    [filters.priority],
  );

  return (
    <section className="rounded-lg border bg-card p-4 shadow-sm">
      <header className="mb-4 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
        <SlidersHorizontal className="h-4 w-4" />
        Filter Todo
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-2">
          <Label htmlFor="search">Cari</Label>
          <Input
            id="search"
            placeholder="Cari judul atau deskripsi..."
            value={filters.search}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              onChange({ search: event.target.value })
            }
          />
        </div>
        <div className="space-y-2">
          <Label>Status</Label>
          <Select
            value={statusValue}
            onValueChange={(value: string) =>
              onChange({
                status: value as TodoStatus | "all",
              })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Pilih status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Prioritas</Label>
          <Select
            value={priorityValue}
            onValueChange={(value: string) =>
              onChange({
                priority: value === "all" ? "all" : Number(value),
              })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Pilih prioritas" />
            </SelectTrigger>
            <SelectContent>
              {priorityOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-end">
          <Button
            variant="outline"
            className="w-full"
            onClick={onReset}
            type="button"
          >
            Reset Filter
          </Button>
        </div>
      </div>
    </section>
  );
};
