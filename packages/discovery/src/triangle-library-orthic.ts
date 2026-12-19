/** ADR-0109. The two circles on AB and AC give ∡EDA = ∡EBA = ∡ACF = ∡ADF. */
import {
  angle,
  relation,
  type Matches,
  type Triangle,
  type TriangleEntry,
} from './triangle-library-patterns';

function* orthic(t: Triangle): Matches {
  const [a, b, c] = t.vertices;
  const d = t.role('foot', a),
    e = t.role('foot', b),
    f = t.role('foot', c);
  if (!d || !e || !f || !t.proper(d, e, f)) return;
  const h = t.role('orthocenter');
  yield angle(e, d, a, a, d, f);
  yield angle(f, e, b, b, e, d);
  yield angle(d, f, c, c, f, e);
  if (h) {
    yield relation('collinear', a, d, h);
    yield relation('collinear', b, e, h);
    yield relation('collinear', c, f, h);
  }
}

export const ORTHIC_ENTRY: TriangleEntry = {
  name: 'Orthic triangle',
  reason:
    'Each altitude passes through the orthocenter and bisects the corresponding angle of the orthic triangle internally or externally.',
  requires: [],
  match: orthic,
};
