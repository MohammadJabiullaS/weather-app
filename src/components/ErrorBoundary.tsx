import { Component, type ErrorInfo, type ReactNode } from 'react';
import { CloudOff, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

// Catches render-time errors anywhere below it so a bug in one card can't
// take down the whole app with a blank white screen. Deliberately has no
// dependency on any other app component (Scene, Mascot, etc.) so the
// fallback itself can't be the thing that's broken.
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Hook a real error-tracking service (Sentry, etc.) up here before
    // relying on this in production — right now this only reaches the
    // browser console.
    console.error('SkyCast crashed:', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: 'linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)' }}
      >
        <div className="max-w-sm w-full text-center rounded-3xl bg-white/12 backdrop-blur-xl border border-white/20 px-6 py-10">
          <CloudOff className="w-12 h-12 text-white/80 mx-auto mb-4" />
          <p className="text-white text-lg font-semibold">Something went wrong</p>
          <p className="text-white/70 text-sm mt-2">
            SkyCast hit an unexpected error. Reloading usually fixes it.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-sky-700 font-semibold px-5 py-2.5 cursor-pointer hover:bg-white/90 transition"
          >
            <RefreshCw className="w-4 h-4" />
            Reload
          </button>
        </div>
      </div>
    );
  }
}
