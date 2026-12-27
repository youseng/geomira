import type { GeoGebraImport } from './geogebra/import';

function Messages({ heading, items }: { heading: string; items: readonly string[] }) {
  if (!items.length) return null;
  return (
    <>
      <h3>{heading}</h3>
      <ul>
        {items.map((message, index) => (
          <li key={index}>
            <bdi>{message}</bdi>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Show all conversion losses before the user decides whether to replace the figure. */
export function GeoGebraPreview({
  result,
  fileName,
}: {
  result: GeoGebraImport;
  fileName: string;
}) {
  const { imported, skipped, warnings } = result;
  return (
    <>
      <p>
        <bdi>{fileName}</bdi>
      </p>
      <p className="import-counts" role="status">
        <strong>
          {imported} {imported === 1 ? 'object' : 'objects'} ready
        </strong>
        <span>{skipped.length} skipped</span>
        <span>
          {warnings.length} {warnings.length === 1 ? 'warning' : 'warnings'}
        </span>
      </p>
      <p>
        Import supports 2D geometry only. 3D objects and spreadsheet features are skipped. GeoGebra
        scripts never run.
      </p>
      {(warnings.length > 0 || skipped.length > 0) && (
        <section className="import-report" aria-label="Import report" tabIndex={0}>
          <Messages heading="Warnings" items={warnings} />
          <Messages heading="Skipped objects" items={skipped} />
        </section>
      )}
    </>
  );
}
