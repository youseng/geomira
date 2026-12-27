import { useState } from 'react';
import type { Edit } from '@geomira/editor/edit';
import { Modal } from './Modal';
import { requestImageEdit, type ImageReview } from './image-review';
import type { AudienceChange } from './layer-audience';
import type { EditorStore } from './store';

export type RequestImageEdit = (edit: Edit, after?: () => void) => void;

function names(list: readonly string[]) {
  const first = list.slice(0, 8).join(', ');
  return list.length <= 8 ? first : `${first} and ${String(list.length - 8)} more`;
}

function count(n: number, what: string) {
  return n === 0 ? null : (
    <li>
      {n} {what}
      {n > 1 ? 's' : ''}
    </li>
  );
}

function AudienceWarning({ audience }: { audience: AudienceChange }) {
  const { objects, views, diagrams, emptyDiagrams } = audience;
  return (
    <>
      {objects.length > 0 && (
        <>
          <p>
            This change could reveal <strong>{names(objects)}</strong> to students.
          </p>
          <ul>
            {audience.current && <li>Current drawing and presentation</li>}
            {views.length > 0 && (
              <li>
                Saved {views.length === 1 ? 'view' : 'views'} {names(views)}
              </li>
            )}
            {diagrams.length > 0 && (
              <li>
                Handout {diagrams.length === 1 ? 'section' : 'sections'}{' '}
                {names(diagrams.map(String))}
              </li>
            )}
          </ul>
        </>
      )}
      {emptyDiagrams.length > 0 && (
        <p>
          No layers will be selected in handout{' '}
          {emptyDiagrams.length === 1 ? 'section' : 'sections'} {names(emptyDiagrams.map(String))}.
        </p>
      )}
    </>
  );
}

function Warning({ review, close }: { review: ImageReview; close: () => void }) {
  const { title, action, objects, images, claims, assumptions, rules, emptyViews } = review;
  return (
    <Modal title={title} className="image-loss" onClose={close}>
      <h2>{title}</h2>
      {objects.length + images.length + claims + assumptions + rules > 0 && (
        <>
          <p>This will delete the following items.</p>
          <ul>
            {objects.length > 0 && (
              <li>
                <strong>{names(objects)}</strong>
              </li>
            )}
            {images.length > 0 && <li>{names(images)} (including any saved styles)</li>}
            {count(claims, 'claim')}
            {count(assumptions, 'assumption')}
            {count(rules, 'image rule')}
          </ul>
        </>
      )}
      {emptyViews.length > 0 && (
        <p>
          No layers will be visible in the saved {emptyViews.length === 1 ? 'view' : 'views'}{' '}
          <strong>{names(emptyViews)}</strong>.
        </p>
      )}
      {review.audience && <AudienceWarning audience={review.audience} />}
      {action === 'Remove images' && (
        <p>To hide an image without deleting it, use the eye in Objects.</p>
      )}
      <p>Undo restores the previous drawing.</p>
      <div className="actions actions-end">
        <button type="button" onClick={close}>
          Cancel
        </button>
        <button
          type="button"
          className="btn-danger"
          onClick={() => {
            close();
            review.accept();
          }}
        >
          {action}
        </button>
      </div>
    </Modal>
  );
}

export function useImageReview(store: EditorStore) {
  const [review, setReview] = useState<ImageReview | null>(null);
  const request: RequestImageEdit = (edit, after) => {
    const pending = requestImageEdit(store, edit, after);
    if (pending) setReview(pending);
  };
  const dialog = review && (
    <Warning
      review={review}
      close={() => {
        setReview(null);
      }}
    />
  );
  return { request, dialog };
}
