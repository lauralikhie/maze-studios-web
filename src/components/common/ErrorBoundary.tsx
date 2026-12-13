import { Component, type ErrorInfo, type ReactNode } from 'react';
import { logger, createCorrelationId } from '@/utils/logger';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  correlationId: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      correlationId: '',
    };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {
      hasError: true,
      correlationId: createCorrelationId(),
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.error('Unhandled UI rendering error', {
      correlationId: this.state.correlationId || createCorrelationId(),
      operation: 'react_render',
      category: error.name || 'RenderError',
      componentStackPresent: Boolean(info.componentStack),
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-canvas px-6 text-center text-ink">
          <div className="max-w-md rounded-2xl border border-border-subtle bg-canvas-elevated p-8 shadow-subtle">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Something went wrong
            </p>
            <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
              Unable to load this view
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Please refresh the page or return to the home page. Reference:{' '}
              <span className="font-semibold">{this.state.correlationId}</span>
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-ink-inverse transition-colors hover:bg-ink/90"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="rounded-full border border-border-strong px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-canvas-secondary"
              >
                Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
