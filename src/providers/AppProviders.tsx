import { Suspense } from "react";

import { Toaster } from "@/components/ui/toaster";
import { ToastProviderWithState } from "@/components/ui/use-toast";

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ToastProviderWithState>
      <Suspense fallback={null}>{children}</Suspense>
      <Toaster />
    </ToastProviderWithState>
  );
};
