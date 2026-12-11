import { Check } from './SectionControls';

export interface PageOptions {
  title: string;
  author: string;
  date: string;
  showTitle: boolean;
  showAuthor: boolean;
  showDate: boolean;
  paper: string;
  landscape: boolean;
  margin: number;
  font: number;
  leading: number;
  numbered: boolean;
  face: string;
}
interface PageProps {
  value: PageOptions;
  change: (v: PageOptions) => void;
}
function Choice({
  label,
  value,
  options,
  change,
}: {
  label: string;
  value: string | number;
  options: readonly (string | number)[];
  change: (v: string) => void;
}) {
  return (
    <label>
      {label}
      <select
        value={value}
        onChange={(e) => {
          change(e.target.value);
        }}
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
function TitleFields({ value, change }: PageProps) {
  return (
    <fieldset>
      <legend>Title block</legend>
      {(
        [
          ['title', 'showTitle', 'Document title'],
          ['author', 'showAuthor', 'Author name'],
          ['date', 'showDate', 'Document date'],
        ] as const
      ).map(([key, visible, label]) => (
        <div key={key}>
          <Check
            label={'Include ' + key}
            on={value[visible]}
            change={(on) => {
              change({ ...value, [visible]: on });
            }}
          />
          {value[visible] && (
            <label>
              {label}
              <input
                id={'pdf-' + key}
                value={value[key]}
                onChange={(e) => {
                  change({ ...value, [key]: e.target.value });
                }}
              />
            </label>
          )}
        </div>
      ))}
    </fieldset>
  );
}
export function PageControls(p: PageProps) {
  const v = p.value;
  const patch = (values: Partial<PageOptions>) => {
    p.change({ ...v, ...values });
  };
  return (
    <>
      <TitleFields {...p} />
      <fieldset>
        <legend>Page and type</legend>
        <div className="pdf-grid">
          <Choice
            label="Paper"
            value={v.paper}
            options={['A4', 'Letter']}
            change={(paper) => {
              patch({ paper });
            }}
          />
          <Choice
            label="Orientation"
            value={v.landscape ? 'Landscape' : 'Portrait'}
            options={['Portrait', 'Landscape']}
            change={(o) => {
              patch({ landscape: o === 'Landscape' });
            }}
          />
          <Choice
            label="Margins (mm)"
            value={v.margin}
            options={[12, 20, 28]}
            change={(m) => {
              patch({ margin: Number(m) });
            }}
          />
          <TypeChoices value={v} patch={patch} />
        </div>
        <Check
          label="Page numbers"
          on={v.numbered}
          change={(numbered) => {
            patch({ numbered });
          }}
        />
      </fieldset>
    </>
  );
}

function TypeChoices({
  value: v,
  patch,
}: {
  value: PageOptions;
  patch: (p: Partial<PageOptions>) => void;
}) {
  return (
    <>
      <Choice
        label="Typeface"
        value={v.face}
        options={['Classic serif', 'Sans serif']}
        change={(face) => {
          patch({ face });
        }}
      />
      <Choice
        label="Text size (pt)"
        value={v.font}
        options={[9, 10, 11, 12, 14, 16]}
        change={(n) => {
          patch({ font: Number(n) });
        }}
      />
      <Choice
        label="Line spacing"
        value={v.leading}
        options={[1.2, 1.4, 1.6, 2]}
        change={(n) => {
          patch({ leading: Number(n) });
        }}
      />
    </>
  );
}
