import { SrOnly, ZoomIcon } from './icons';

/**
 * The canvas's zoom buttons, at the right end of the strip under the drawing (ADR-0275). The
 * strip has the canvas's colour, so they read as part of it and never cover a point.
 */
export function ZoomControls(p: {
  readonly onZoom: (factor: number) => void;
  readonly onFit: () => void;
}) {
  return (
    <div className="zoomctl" role="group" aria-label="Canvas view">
      <button
        className="tb icon"
        type="button"
        title="Zoom out"
        onClick={() => {
          p.onZoom(0.8);
        }}
      >
        <ZoomIcon kind="out" />
        <SrOnly>Zoom out</SrOnly>
      </button>
      <button
        className="tb icon"
        type="button"
        title="Zoom in"
        onClick={() => {
          p.onZoom(1.25);
        }}
      >
        <ZoomIcon kind="in" />
        <SrOnly>Zoom in</SrOnly>
      </button>
      <button type="button" className="tb icon" title="Fit the figure (0)" onClick={p.onFit}>
        <ZoomIcon kind="fit" />
        <SrOnly>Fit</SrOnly>
      </button>
    </div>
  );
}
