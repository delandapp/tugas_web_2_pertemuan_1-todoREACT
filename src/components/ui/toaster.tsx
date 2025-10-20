import * as React from "react";

import type { ToasterToast } from "@/components/ui/use-toast";
import {
  Toast,
  ToastActionClose,
  ToastDescription,
  ToastLayout,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast";
import { useToast } from "@/components/ui/use-toast";

export const Toaster: React.FC = () => {
  const { toasts, dismissToast } = useToast();

  return (
    <ToastProvider swipeDirection="right">
      {toasts.map((toast: ToasterToast) => {
        const { id, title, description, variant, ...rest } = toast;
        return (
          <Toast
            key={id}
            variant={variant}
            onOpenChange={(open: boolean) => {
              if (!open) dismissToast(id);
            }}
            {...rest}
          >
            <ToastLayout>
              {title ? <ToastTitle>{title}</ToastTitle> : null}
              {description ? (
                <ToastDescription>{description}</ToastDescription>
              ) : null}
            </ToastLayout>
            <ToastActionClose />
          </Toast>
        );
      })}
      <ToastViewport className="fixed bottom-4 right-4 z-[100] flex max-h-screen w-full max-w-sm flex-col gap-3 outline-none" />
    </ToastProvider>
  );
};
