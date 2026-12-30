import {Component, type ErrorInfo, type ReactNode} from 'react';
import {RotateCcw, ShieldAlert} from 'lucide-react';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
  errorStack: string | null;
  componentStack: string | null;
}

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  public state: AppErrorBoundaryState = {
    hasError: false,
    errorMessage: null,
    errorStack: null,
    componentStack: null,
  };

  public static getDerivedStateFromError(error: Error): Partial<AppErrorBoundaryState> {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Living Universe ErrorBoundary caught error:', error, errorInfo);
    this.setState({
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
      errorStack: error?.stack || null,
      componentStack: errorInfo?.componentStack || null,
    });
  }

  private handleReset = () => {
    this.setState({hasError: false, errorMessage: null, errorStack: null, componentStack: null});
  };

  private handleFullReload = () => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem('vanmaya_visual_theme_v1');
      } catch {}
      window.location.reload();
    }
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#090806] text-[#F6EFE2] flex items-center justify-center p-6">
          <div className="max-w-2xl w-full rounded-xl border border-[#F2B84B]/30 bg-[#120E09]/95 p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex items-center gap-3 border-b border-[#F2B84B]/20 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F2B84B]/35 bg-[#F2B84B]/10 text-[#F2B84B]">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D8B978]">
                  Sanctum Recovery · सुरक्षा कवच
                </p>
                <h1 className="font-display text-lg font-bold text-[#FFF8EC]">
                  View Interrupted — Detailed Diagnostics
                </h1>
              </div>
            </div>

            <p className="mt-4 font-devanagari text-sm leading-relaxed text-[#E5D7BE]">
              अध्ययन कक्ष में अस्थायी तकनीकी व्यवधान उत्पन्न हुआ है। आपकी अध्ययन सामग्री सुरक्षित है—नीचे दिए गए विवरण के साथ पुनः प्रारम्भ करें।
            </p>

            {this.state.errorMessage && (
              <div className="mt-3 rounded-lg border border-red-500/30 bg-red-950/30 p-3.5 text-xs text-red-200">
                <p className="font-mono font-bold">Error Message:</p>
                <p className="mt-1 font-mono">{this.state.errorMessage}</p>
              </div>
            )}

            {this.state.errorStack && (
              <div className="mt-3 rounded-lg border border-white/15 bg-black/60 p-3.5 font-mono text-[11px] text-[#D8CEBE] overflow-x-auto max-h-48">
                <p className="font-bold text-[#F2B84B]">Stack Trace:</p>
                <pre className="mt-1 whitespace-pre-wrap">{this.state.errorStack}</pre>
              </div>
            )}

            {this.state.componentStack && (
              <div className="mt-3 rounded-lg border border-white/15 bg-black/60 p-3.5 font-mono text-[11px] text-[#CBB58A] overflow-x-auto max-h-40">
                <p className="font-bold text-[#38D4FF]">Component Stack:</p>
                <pre className="mt-1 whitespace-pre-wrap">{this.state.componentStack}</pre>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 rounded-lg border border-[#F2B84B]/50 bg-[#F2B84B]/18 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#FFF2D2] transition-all hover:bg-[#F2B84B]/28 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Resume Study · पुनः प्रारम्भ
              </button>
              <button
                type="button"
                onClick={this.handleFullReload}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#D8CEBE] transition-all hover:text-white whitespace-nowrap"
              >
                Reset Theme & Reload App
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
