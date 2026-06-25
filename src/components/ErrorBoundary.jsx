import { Component } from 'react';
import Button from './ui/Button';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-bg px-4">
          <div className="text-center max-w-md">
            <p className="font-display text-6xl text-accent/20 mb-4 select-none leading-none">
              !
            </p>
            <h1 className="font-display text-2xl text-text mb-3">
              Algo salió mal
            </h1>
            <p className="text-dim mb-8 leading-relaxed">
              Ocurrió un error inesperado. Por favor intentá recargar la página.
            </p>
            <Button
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.href = '/';
              }}
            >
              Volver al inicio
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
