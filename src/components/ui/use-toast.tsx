import * as React from "react";
import type { ToastProps } from "@radix-ui/react-toast";

export type ToastVariant = "default" | "destructive" | "success";

type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  variant?: ToastVariant;
};

type ToastActionElement = React.ReactElement;

interface ToastContext {
  toasts: ToasterToast[];
  addToast: (toast: Omit<ToasterToast, "id">) => void;
  dismissToast: (toastId?: string) => void;
}

const ToastContext = React.createContext<ToastContext | null>(null);

export const useToast = () => {
  const context = React.useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within <ToastProviderWithState>");
  }

  return context;
};

let toastCount = 0;
const TOAST_LIMIT = 5;

export const ToastProviderWithState: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = React.useState<ToasterToast[]>([]);

  const addToast = React.useCallback((toast: Omit<ToasterToast, "id">) => {
    setToasts((currentToasts) => {
      const newToast = {
        ...toast,
        id: (toastCount++).toString(),
      };

      if (currentToasts.length >= TOAST_LIMIT) {
        return [...currentToasts.slice(1), newToast];
      }

      return [...currentToasts, newToast];
    });
  }, []);

  const dismissToast = React.useCallback((toastId?: string) => {
    setToasts((currentToasts) =>
      toastId
        ? currentToasts.filter((toast) => toast.id !== toastId)
        : [],
    );
  }, []);

  return (
    <ToastContext.Provider
      value={{
        toasts,
        addToast,
        dismissToast,
      }}
    >
      {children}
    </ToastContext.Provider>
  );
};

export type { ToastActionElement, ToasterToast };
