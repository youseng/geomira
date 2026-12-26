/** Switch between a statement and its separate teaching file inside the chooser. */
import { CloseButton } from './CloseButton';
import { collectionChange, lessonCollection, type Entry, type Filters } from './example-index';
import { exampleLink } from './example-links';
import { collections } from './regional-examples';

interface Props {
  close: () => void;
  entry: Entry | undefined;
  all: readonly Entry[];
  filters: Filters;
  change: (next: Partial<Filters>) => void;
}

// Keep the series menu in archive order even as newer years arrive.
const seriesOrder = ['imo', 'isl', ...collections.map(([id]) => id)].map((id) => 'lesson-' + id);

function seriesName(key: string) {
  const code = key.slice('lesson-'.length);
  if (code === 'isl') return 'IMO Shortlist';
  const label = collections.find(([id]) => id === code)?.[1] ?? code.toUpperCase();
  return code.startsWith('igo-') ? 'IGO · ' + label : label;
}

export function ExampleHeading({ close, entry, all, filters, change }: Props) {
  const teaching = lessonCollection(filters.collection);
  const series = new Set(all.map((e) => e.collection).filter((k) => k.startsWith('lesson-')));
  const id = entry?.id;
  const walk = id?.startsWith('walk-');
  const paired =
    id && entry.year ? exampleLink('#examples/' + (walk ? id.slice(5) : 'walk-' + id)) : undefined;
  return (
    <div className="example-heading">
      <h2>Examples</h2>
      {teaching ? (
        <select
          aria-label="Lesson series"
          value={filters.collection}
          onChange={(event) => {
            change(collectionChange(event.target.value, filters, all));
          }}
        >
          <option value="lesson">All lessons</option>
          <option value="lesson-core">Foundations</option>
          {seriesOrder
            .filter((key) => series.has(key) || key.startsWith('lesson-igo-'))
            .map((key) => (
              <option value={key} key={key}>
                {seriesName(key)}
              </option>
            ))}
        </select>
      ) : null}
      {paired && (
        <button
          type="button"
          className="btn-ghost paired-lesson"
          onClick={() => {
            change(paired);
          }}
        >
          {walk ? 'Problem' : 'Guided lesson'}
        </button>
      )}
      <CloseButton label="Close examples" onClick={close} />
    </div>
  );
}
