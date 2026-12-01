import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('FITVERSE boundary caught an error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-wrap empty-state" role="alert">
          <AlertTriangle size={28} />
          <h1>Something went off rhythm.</h1>
          <p>An unexpected display error occurred. Reload to return to your training space.</p>
          <button
            type="button"
            className="button"
            onClick={() => window.location.assign('/dashboard')}
          >
            Return to home <RotateCcw size={14} />
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
