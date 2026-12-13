import { Component, type ReactNode } from "react";
import "./ErrorBoundary.css";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="app-container error-boundary">
        <h1 className="error-boundary-title">Algo salió mal</h1>
        <p className="error-boundary-text">
          No pudimos mostrar esta página. Probá recargarla.
        </p>
        <button
          type="button"
          className="app-btn app-btn-primary"
          onClick={() => window.location.reload()}
        >
          Recargar la página
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
