# What can Geomira find?

Open **Objects → Claims → What is special?** or type `find`. The search runs when you ask. It works on a blank claim list. A result must survive checks on the current construction and nearby drawings. [How to read, highlight and add results](workspace.md#explore-a-drawing).

## Automatic search

These are the 17 kinds tried by the general search. [Try a drawing for each kind](benchmarks/discovery-by-kind.md#try-each-condition) or [compare the contest results by condition](benchmarks/discovery-by-kind.md). To check one example on your own drawing, use the names of your objects and prefix the last column with `claim`. A claim checks the drawing. It does not constrain how the points move.

| Kind             | Relation                                                 | Example                      |
| ---------------- | -------------------------------------------------------- | ---------------------------- |
| `collinear`      | Three points on one line                                 | `collinear(A, B, C)`         |
| `concyclic`      | Four points on one circle                                | `concyclic(A, B, C, D)`      |
| `concurrent`     | Three lines through one point                            | `concurrent(l, m, n)`        |
| `parallel`       | Parallel lines                                           | `parallel(l, m)`             |
| `perpendicular`  | Perpendicular lines                                      | `perpendicular(l, m)`        |
| `equal`          | Two names for the same point                             | `P = Q`                      |
| `on`             | A point on a curve, respecting any restricted range      | `on(P, w)`                   |
| `tangent`        | Two curves tangent to each other                         | `tangent(l, w)`              |
| `length`         | Equal lengths or one twice the other                     | `OM = ON` or `AB = 2·CD`     |
| `dangle`         | Equal directed angles modulo 180°                        | `∡ABC = ∡DEF`                |
| `dangle_lines`   | Directed line angle of 30°, 45°, 60°, 120°, 135° or 150° | `∡(l, m) = 60`               |
| `angle_eq`       | Equal ordinary angles                                    | `∠ABC = ∠DEF`                |
| `angle_sum`      | Ordinary angles adding to 90° or 180°                    | `∠ABC + ∠DEF = 180`          |
| `angle_diff`     | Ordinary angles differing by 90°                         | `∠ABC - ∠DEF = 90`           |
| `harmonic`       | Four collinear or concyclic points with cross ratio −1   | `harmonic(A, B; C, D)`       |
| `harmonic_lines` | Four concurrent lines with cross ratio −1                | `harmonic_lines(l, m, n, r)` |
| `conconic`       | Six points on one conic, no three collinear              | `conconic(A, B, C, D, E, F)` |

Larger incidences can appear as one group. Five points on a circle, for example, can give a single five-point result. Equal lengths or angles can also form a class. The search tries some auxiliary constructions, such as lines through pairs of marked points. It cannot enumerate every expression you can write.

**Which direction matters?** If the given angles imply a new circle, look for **Circle from angles** or a named configuration. If the points already lie on a constructed circle, its immediate chord angles and supplementary angles belong in the hidden index. Look for **Parallel from angles** when a pair of lines is parallel by alternate angles or a bisector combined with another angle relation. The finder checks the orientation of ordinary angles. Equal ordinary angles subtending AB from opposite sides generally do not give a cyclic quadrilateral.

## Recognized configurations

On selected base triangles the finder compares existing points with the incenter, centroid, circumcenter, orthocenter, nine-point center, symmedian point and Kimberling centers through X(200). It also checks excenters, side midpoints, altitude feet and both arc midpoints opposite each vertex.

Look under **Configuration** for names such as **Nine-point circle**, **Miquel point**, **Reim’s theorem**, **Radical axis**, **Radical center** and **Centrally symmetric conic**. Expand a group for the individual checked claims. The [library table](STATUS.md#standard-entries-for-maintainer-review) gives the hypotheses and conclusions of the implemented patterns and the rules used to explain routine steps.

## Other claims you can write

The general search skips these 12 kinds. Geomira can check a statement you supply in **Text** or the command bar. A rule used internally for explanations can involve one of these relations even when the general search skips it.

| Kind                 | Example                            |
| -------------------- | ---------------------------------- |
| `ratio`              | `AB/CD = EF/GH`                    |
| `ratio_value`        | `AB/CD = 3`                        |
| `cross_ratio`        | `cross_ratio(A, B, C, D) = 2`      |
| `cross_ratio_lines`  | `cross_ratio_lines(l, m, n, r, 2)` |
| `similar`            | `similar(ABC, DEF)`                |
| `similar_direct`     | `similar_direct(ABC, DEF)`         |
| `similar_opposite`   | `similar_opposite(ABC, DEF)`       |
| `congruent`          | `congruent(ABC, DEF)`              |
| `congruent_direct`   | `congruent_direct(ABC, DEF)`       |
| `congruent_opposite` | `congruent_opposite(ABC, DEF)`     |
| `length_product`     | `AB·CD = EF·GH`                    |
| `length_sum`         | `AB + CD = EF`                     |

Try [lengths and cross ratios](benchmarks/manual-ratios.geo) or [similarity and congruence](benchmarks/manual-triangles.geo). Open either file and check **Objects → Claims**. Each has six editable examples. In the first, change `AB/AE = 3` to `AB/AE = 4`. In the second, swap H and J in `similar_opposite(ABC, GHJ)`. Apply the text to see which check changes, then undo.

You can also write other constants and multiples, such as `claim 2∡ABC = ∡DEF`. See the [full claim syntax](language.md#claims).

## Why a true-looking goal can be absent

A relation may depend on a point that was placed numerically. It may follow directly from the construction, be inside a group, or need an auxiliary that the finder never tried. The search can also run out of checks or time. Expand the hidden entries, **Not searched** and **Search limits** to see what happened.

### A movable example from IMO 2026 P2

The [bundled drawing](../examples/imo/imo-2026-p2.geo) stores K at a numerical position. L follows a ray that enforces ∠KBA = ∠ACL. Move K just 0.01 to the right and the other two angle conditions change. The equal-length check therefore fails under motion.

| Drawing               |       OM |       ON | Absolute difference |
| --------------------- | -------: | -------: | ------------------: |
| Original              | 2.032115 | 2.032115 |      Below 0.000001 |
| K moved right by 0.01 | 2.037482 | 2.027827 |            0.009655 |

[Download the movable version](benchmarks/imo-2026-p2-movable.geo) and open it with **File → Open .geo file**. Run **What is special?** and look for `NO = MO` or an equivalent spelling. The file contains the three angle checks. It leaves out the conclusion.

1. Choose P on AC. Take Q as the second intersection of AB with the circle through B, C, P. This gives the first angle condition between BP, BA and AC, CQ.
2. On BP choose the intersection with the circle through C, M, Q nearer B. This is K.
3. On CQ choose the intersection with the circle through B, N, P nearer C. This is L.
4. Construct O as the circumcenter of AKL. Neither K nor L uses O.

On the intended branch, the second and third angle conditions are inscribed-angle relations on the last two circles. Try a small drag of P or A. Larger movements can change the interior choices. Check all three given angles and the interior conditions in the [original problem](examples-source.md).

This is a separate exercise. The [contest benchmark](benchmarks/discovery-metrics.md) always uses the original drawing.
