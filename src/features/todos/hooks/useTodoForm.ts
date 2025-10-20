import { useCallback, useMemo, useState } from "react";
import type { FormEvent } from "react";

import { ApiError } from "@/api/errors";
import { createInitialFormValues, toTodoPayload } from "@/features/todos/utils/mappers";
import {
  type TodoFormValues,
  type TodoStatus,
} from "@/features/todos/types/todo";
import {
  type ValidationErrors,
  validateTodoForm,
} from "@/features/todos/schemas/todoSchema";

export interface UseTodoFormOptions {
  initialValues?: TodoFormValues;
  onSubmit: (payload: ReturnType<typeof toTodoPayload>) => Promise<void>;
}

type FieldName = keyof TodoFormValues;

export const useTodoForm = ({ initialValues, onSubmit }: UseTodoFormOptions) => {
  const [values, setValues] = useState<TodoFormValues>(
    initialValues ?? createInitialFormValues(),
  );
  const [errors, setErrors] = useState<ValidationErrors>({} as ValidationErrors);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const statusOptions = useMemo<TodoStatus[]>(
    () => ["pending", "in_progress", "completed", "archived"],
    [],
  );

  const handleChange = useCallback(
    (field: FieldName, value: string | number) => {
      setValues((prev) => ({
        ...prev,
        [field]: value,
      }));
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    },
    [],
  );

  const resetForm = useCallback(() => {
    setValues(initialValues ?? createInitialFormValues());
    setErrors({} as ValidationErrors);
    setFormError(null);
  }, [initialValues]);

  const handleSubmit = useCallback(
    async (event?: FormEvent<HTMLFormElement>) => {
      event?.preventDefault();
      setFormError(null);

      const result = validateTodoForm(values);
      if (Object.keys(result.errors).length > 0) {
        setErrors(result.errors);
        return;
      }
      setErrors({} as ValidationErrors);

      setIsSubmitting(true);
      try {
        await onSubmit(toTodoPayload(result.value ?? values));
        resetForm();
      } catch (error) {
        if (error instanceof ApiError) {
          setFormError(error.message);
          if (error.errors) {
            setErrors((prev) => ({
              ...prev,
              ...error.errors,
            }) as ValidationErrors);
          }
        } else if (error instanceof Error) {
          setFormError(error.message);
        } else {
          setFormError("Terjadi kesalahan saat menyimpan todo.");
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [onSubmit, resetForm, values],
  );

  return {
    values,
    errors,
    statusOptions,
    isSubmitting,
    formError,
    handleChange,
    handleSubmit,
    resetForm,
    setValues,
  };
};
