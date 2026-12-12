import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  declare props: Readonly<ErrorBoundaryProps>;
  declare setState: (state: Partial<ErrorBoundaryState>) => void;

  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: ''
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected error occurred'
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error caught by ErrorBoundary:', error, info);
  }

  handleRecover = () => {
    try {
      // Remove duplicate legacy storage key to free browser quota if needed
      localStorage.removeItem('madarsa_records');
    } catch (e) {}
    this.setState({ hasError: false, errorMessage: '' });
  };

  handleReload = () => {
    try {
      localStorage.removeItem('madarsa_records');
    } catch (e) {}
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white border-2 border-emerald-700 rounded-2xl shadow-xl p-6 text-center space-y-4">
            <div className="text-4xl">🕌</div>
            <h2 className="text-xl font-extrabold text-emerald-900">
              कुछ तकनीकी समस्या आई है / Something went wrong
            </h2>
            <p className="text-sm text-slate-600">
              आपका डेटा सुरक्षित है। नीचे दिए गए बटन पर क्लिक करके पेज को वापस खोलें।
            </p>
            {this.state.errorMessage && (
              <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-2.5 font-mono break-words">
                {this.state.errorMessage}
              </p>
            )}
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleRecover}
                className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
              >
                ↩️ वापस जाएं (Try Again)
              </button>
              <button
                type="button"
                onClick={this.handleReload}
                className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
              >
                🔄 पेज रिफ्रेश करें (Reload)
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
