import { Component, type ErrorInfo, type ReactNode } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled UI error:", error, info.componentStack);
  }

  private handleReload = () => {
    this.setState({ hasError: false, error: undefined });
    window.location.reload();
  };

  override render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-background px-4">
          <div className="max-w-md space-y-4">
            <Alert variant="destructive">
              <AlertTitle>Ada masalah pada aplikasi</AlertTitle>
              <AlertDescription>
                {this.state.error?.message ??
                  "Terjadi kesalahan yang tidak diketahui. Silakan muat ulang aplikasi."}
              </AlertDescription>
            </Alert>
            <Button onClick={this.handleReload} variant="outline">
              Muat ulang aplikasi
            </Button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
