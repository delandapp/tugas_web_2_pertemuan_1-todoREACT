import Joi from "joi";

import type { TodoFormValues, TodoStatus } from "@/features/todos/types/todo";

const statusOptions: TodoStatus[] = ["pending", "in_progress", "completed", "archived"];

export const todoSchema = Joi.object<TodoFormValues>({
  title: Joi.string().trim().max(150).required().messages({
    "string.empty": "Judul wajib diisi.",
    "string.max": "Judul maksimal 150 karakter.",
  }),
  description: Joi.string().allow("").max(1000).messages({
    "string.max": "Deskripsi maksimal 1000 karakter.",
  }),
  status: Joi.string()
    .valid(...statusOptions)
    .required()
    .messages({
      "any.only": "Status tidak valid.",
    }),
  priority: Joi.number().integer().min(1).max(5).required().messages({
    "number.base": "Prioritas harus berupa angka.",
    "number.min": "Prioritas minimal 1.",
    "number.max": "Prioritas maksimal 5.",
  }),
  dueDate: Joi.string()
    .allow("")
    .custom((value, helpers) => {
      if (!value) return value;
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) {
        return helpers.error("date.format");
      }
      if (date < new Date(new Date().toDateString())) {
        return helpers.error("date.min");
      }
      return value;
    })
    .messages({
      "date.format": "Tanggal jatuh tempo tidak valid.",
      "date.min": "Tanggal jatuh tempo tidak boleh di masa lalu.",
    }),
});

export type ValidationErrors = Record<keyof TodoFormValues, string | undefined>;

export const validateTodoForm = (
  values: TodoFormValues,
): { value?: TodoFormValues; errors: ValidationErrors } => {
  const { value, error } = todoSchema.validate(values, {
    abortEarly: false,
    allowUnknown: true,
  });

  if (!error) {
    return { value, errors: {} as ValidationErrors };
  }

  const errors = error.details.reduce<ValidationErrors>((acc, detail) => {
    const key = detail.path[0] as keyof TodoFormValues;
    acc[key] = detail.message;
    return acc;
  }, {} as ValidationErrors);

  return { value, errors };
};
