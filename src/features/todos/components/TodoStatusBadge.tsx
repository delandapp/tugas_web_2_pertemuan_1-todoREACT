import { Badge } from "@/components/ui/badge";
import type { TodoStatus } from "@/features/todos/types/todo";

const statusLabels: Record<TodoStatus, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
  archived: "Archived",
};

const statusVariants: Record<TodoStatus, "default" | "secondary" | "muted" | "destructive" | "success"> = {
  pending: "secondary",
  in_progress: "default",
  completed: "success",
  archived: "muted",
};

export interface TodoStatusBadgeProps {
  status: TodoStatus;
}

export const TodoStatusBadge: React.FC<TodoStatusBadgeProps> = ({ status }) => (
  <Badge variant={statusVariants[status]}>{statusLabels[status]}</Badge>
);
