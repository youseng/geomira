/**
 * Catches render errors of one part of the page: the rest stays usable, the page shows the
 * error with the debug report, and the part is drawn again when `retry` changes (the canvas:
 * the next document, so correcting the text or opening another figure recovers; ADR-0273).
 */
import { Component, type ReactNode } from 'react';

interface Props {
  readonly children: ReactNode;
  readonly onError: (m: string) => void;
  readonly part: 'panel' | 'canvas';
  readonly retry?: unknown;
}

interface State {
  readonly failed: boolean;
  readonly retry: unknown;
}

export class Boundary extends Component<Props, State> {
  override state: State = { failed: false, retry: this.props.retry };

  static getDerivedStateFromError(): Partial<State> {
    return { failed: true };
  }

  static getDerivedStateFromProps(props: Props, state: State): State | null {
    return props.retry === state.retry ? null : { failed: false, retry: props.retry };
  }

  override componentDidCatch(error: Error): void {
    this.props.onError(error.message);
  }

  override render(): ReactNode {
    return this.state.failed ? (
      <p className="muted" role="alert">
        This {this.props.part} failed to draw (see the error above).
      </p>
    ) : (
      this.props.children
    );
  }
}
