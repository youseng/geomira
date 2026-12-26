# What can Geomira find?

Turn on **More actions (⋯) → Discovery (beta)** first. Both searches start off. They can miss useful facts or include familiar ones. The switch leaves saved claims and their current verdicts alone.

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

The general search skips these 13 kinds. Geomira can check a statement you supply in **Text** or the command bar. A rule used internally for explanations can involve one of these relations even when the general search skips it.

| Kind                 | Example                            |
| -------------------- | ---------------------------------- |
| `ratio`              | `AB/CD = EF/GH`                    |
| `ratio_value`        | `AB/CD = 3`                        |
| `angle_linear`       | `∠BMC = 90° + ∠BAC/2`              |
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

For the `angle_linear` example, construct `M = incenter(ABC)` first. Enter `claim ∠BMC = 90° + ∠BAC/2` and move a vertex. The equation compares ordinary angles, so adding 180° to the offset changes the answer.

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

#### Try the same drawing with four checks

Open [Free K with four checks](benchmarks/imo-2026-p2-four-checks.geo) using **File → Open .geo file**. All four entries in **Objects → Claims** start true. In **Text**, change K’s first coordinate from `-2.593994582655318` to `-2.583994582655318`. Choose **Apply text** and return to **Objects**. Only ∠KBA = ∠ACL still holds. Undo restores all four.

The check beside a saved claim describes the current drawing. **What is special?** also moves free inputs. Recording the two other angle equalities as claims leaves K free to move.

#### Construct by angles

Open [Angles only](benchmarks/imo-2026-p2-angles.geo). This drawing has no saved claims or constructed circles. Choose **Objects → Claims → What is special?**. Look for `NO = MO` and four **Circle from angles** results for BNPL, CMQK, BCPQ and MNPQ. Try a small drag of P and run the search again.

Here P lies on AC. Q lies on AB with ∠ACQ = ∠PBA. K lies on BP with ∠CKM = ∠AQC, and L lies on CQ with ∠BLN = ∠BPA. O comes last. For instance, PA and PN are opposite rays, so ∠BLN + ∠BPN = 180°. This gives the circle through B, N, P and L on the displayed branch.

To inspect a step used in [MechMath’s solution](https://github.com/MechMath/IMO2026/blob/47ff510110dd400c98aee2ead3be0f53f7b8ba04/IMO2026/Q2/solution.lean#L676-L841), open **Filter hidden entries** at the initial position. Enter `A B C K M`, select **Angles**, then choose **Filter → Next**. Page 2 lists ∠BKM + ∠ACK = 180°. It follows by a short angle chase in this construction.

#### Find a step toward the proof

Open [Two more midpoints](benchmarks/imo-2026-p2-midpoints.geo) and choose **What is special?**. The only new inputs are U, the midpoint of BQ, and V, the midpoint of CP. Look for the circle through A, K, L, U and V. Its center must be O, so it gives a way to compare OM and ON using powers.

The following proof explains how to use the search result. Open [Two radical axes](benchmarks/imo-2026-p2-radical-axes.geo) for a drawing with 17 checks. Compare **Write-up** with **Objects → Claims** as you go. The worksheet uses distinct points.

Start with the original hypotheses and put P = BK ∩ AC and Q = CL ∩ AB. Both are interior to their sides. The first angle equality gives ∠PBA = ∠ACQ, so B, C, P, Q lie on a circle. Taking powers at A and halving gives

$$
AB\cdot AQ=AC\cdot AP,\qquad AM\cdot AQ=AN\cdot AP.
$$

Let g be the circle through C, M, K and h the circle through B, N, L. The interior assumptions allow us to read ∠QCK = ∠BMK and ∠LBP = ∠LNC as directed angles modulo 180°. Indeed, with ABC counterclockwise, each of these four turns is counterclockwise. Hence g also passes through Q and h through P. If Q = M, the first equality makes AB tangent to g at M by the tangent–chord theorem. Likewise if P = N, AC is tangent to h at N. The products below then use the point of tangency twice.

Let H and J bisect AP and AQ. Since AC · AH = AM · AQ, the other intersection of g with AC is H. Similarly h passes through J. Write w for the circle through A, U, V.

| Compare | Equal powers at the first point | Equal powers at the second point | Radical axis |
| ------- | ------------------------------- | -------------------------------- | ------------ |
| w and g | B gives BA · BU = BM · BQ       | P gives −PA · PV = −PH · PC      | BP           |
| w and h | C gives CA · CV = CN · CP       | Q gives −QA · QU = −QJ · QB      | CQ           |

Each equality follows from the midpoints. The signs at P and Q are negative because each lies inside both circles being compared. Now K lies on g and BP, so its power to w is zero. Similarly L lies on h and CQ, so it too belongs to w. Thus w has center O.

Finally MU = AQ/2 and NV = AP/2. With R the radius of w,

$$
OM^2-R^2=-MA\cdot MU=-\tfrac12 MA\cdot AQ
=-\tfrac12 NA\cdot AP=-NA\cdot NV=ON^2-R^2.
$$

This proves OM = ON.

#### Construct by circles

Open [Using circles](benchmarks/imo-2026-p2-movable.geo). This version includes the three angle checks and leaves out the conclusion. Run **What is special?** and look for `NO = MO` or an equivalent spelling.

1. Choose P on AC. Take Q as the second intersection of AB with the circle through B, C, P. This gives the first angle condition between BP, BA and AC, CQ.
2. On BP choose the intersection with the circle through C, M, Q nearer B. This is K.
3. On CQ choose the intersection with the circle through B, N, P nearer C. This is L.
4. Construct O as the circumcenter of AKL. Neither K nor L uses O.

On the intended branch, the second and third angle conditions are inscribed-angle relations on the last two circles. Try a small drag of P or A. Larger movements can change the interior choices. Check all three given angles and the interior conditions in the [original problem](examples-source.md).

The [contest benchmark](benchmarks/discovery-metrics.md) always uses the original drawing. The [worksheet results](benchmarks/discovery-results.md#checking-the-angles-only-construction) are separate.
