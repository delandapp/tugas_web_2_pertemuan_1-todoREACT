import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Pagination } from "@/features/todos/types/todo";

export interface TodoPaginationProps {
  pagination: Pagination;
  onPageChange: (page: number) => void;
}

export const TodoPagination: React.FC<TodoPaginationProps> = ({
  pagination,
  onPageChange,
}) => {
  const { currentPage, lastPage, total } = pagination;

  const goToPage = (page: number) => {
    if (page < 1 || page > lastPage || page === currentPage) return;
    onPageChange(page);
  };

  return (
    <div className="flex flex-col gap-4 border-t border-border bg-card px-6 py-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <span>
        Halaman {currentPage} dari {lastPage} • {total} item
      </span>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage <= 1}
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Sebelumnya
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage >= lastPage}
        >
          Berikutnya
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
