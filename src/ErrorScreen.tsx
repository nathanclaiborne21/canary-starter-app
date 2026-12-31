import { Component, type ReactNode } from "react";

/**
 * What shows instead of a blank screen when the app's code stops with an error:
 * the error's own words, to read out or send to whoever is fixing it.
 */
export class ErrorScreen extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: unknown) {
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <main role="alert">
        <header>
          <h1>Something went wrong</h1>
          <p>The app stopped with this error:</p>
        </header>
        <pre>{error.message}</pre>
        <button type="button" onClick={() => window.location.reload()}>
          Try again
        </button>
      </main>
    );
  }
}
