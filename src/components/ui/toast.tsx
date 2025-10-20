import * as React from "react";
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@radix-ui/react-toast";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border px-6 py-4 pr-8 shadow-lg transition-all data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top data-[state=open]:sm:slide-in-from-top data-[state=open]:md:slide-in-from-bottom data-[swipe=end]:animate-out",
  {
    variants: {
      variant: {
        default:
          "border bg-background text-foreground shadow-sm",
        destructive:
          "destructive group border-destructive bg-destructive text-destructive-foreground",
        success:
          "border border-emerald-500/70 bg-emerald-500 text-primary-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const ToastContainer = React.forwardRef<
  React.ElementRef<typeof Toast>,
  React.ComponentPropsWithoutRef<typeof Toast> &
    VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => (
  <Toast ref={ref} className={cn(toastVariants({ variant }), className)} {...props} />
));
ToastContainer.displayName = Toast.displayName;

const ToastActionClose = React.forwardRef<
  React.ElementRef<typeof ToastClose>,
  React.ComponentPropsWithoutRef<typeof ToastClose>
>(({ className, ...props }, ref) => (
  <ToastClose
    ref={ref}
    className={cn(
      "absolute right-2 top-2 rounded-full p-1 text-foreground/70 transition hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      className,
    )}
    toast-close=""
    {...props}
  >
    <X className="size-4" />
  </ToastClose>
));
ToastActionClose.displayName = ToastClose.displayName;

const ToastLayout = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, ...props }, ref) => (
  <section ref={ref} className={cn("grid gap-1", className)} {...props} />
));
ToastLayout.displayName = "ToastLayout";

export {
  ToastContainer as Toast,
  ToastProvider,
  ToastViewport,
  ToastTitle,
  ToastDescription,
  ToastActionClose,
  ToastLayout,
};
