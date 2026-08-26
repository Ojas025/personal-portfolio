"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Error boundary: catches any render-time error in the child tree and
 * shows a themed fallback instead of a white screen.
 */
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen items-center justify-center bg-white font-mono">
          <div className="max-w-lg border-2 border-black bg-white p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)]">
            <h1 className="mb-2 text-xl font-bold">Something broke</h1>
            <p className="mb-4 text-sm text-neutral-600">
              An unexpected error occurred. Check the console for details.
            </p>
            <details className="mb-4 text-xs">
              <summary className="cursor-pointer font-bold">Error details</summary>
              <pre className="mt-2 overflow-auto bg-neutral-100 p-2">
                {this.state.error?.message}
              </pre>
            </details>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="border-2 border-black bg-white px-4 py-2 text-sm font-bold shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
