import React from 'react';
import { log } from '../../utils/log';

/**
 * ErrorBoundary to catch runtime errors and display a fallback UI.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    log.error('ErrorBoundary caught error', { error, info });
  }

  render() {
    if (this.state.error) {
      return (
        <main className="container" style={{ padding: 24 }}>
          <div className="card" style={{ padding: 24 }}>
            <h1 tabIndex={0} style={{ marginTop: 0 }}>Something went wrong.</h1>
            <p>Please try reloading the page. If the problem persists, contact support.</p>
            <details style={{ whiteSpace: 'pre-wrap' }}>
              {String(this.state.error?.message || this.state.error)}
            </details>
            <button className="btn" style={{ marginTop: 12 }} onClick={() => window.location.reload()}>
              Reload
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
