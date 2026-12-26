@version 2
@writeup "## ISL 2010 G3\n\nLet $A_1A_2\\ldots A_n$ be a convex polygon. Point $P$ inside this polygon is chosen so that its projections $P_1,\\ldots,P_n$ onto lines $A_1A_2,\\ldots,A_nA_1$ respectively lie on the sides of the polygon.\n\nProve that for arbitrary points $X_1,\\ldots,X_n$ on sides $A_1A_2,\\ldots,A_nA_1$ respectively, $\\max\\left\\{\\frac{X_1X_2}{P_1P_2},\\ldots,\\frac{X_nX_1}{P_nP_1}\\right\\}\\ge1$.\n"
@title "ISL 2010 G3 · The signed slide around a polygon"
@layer slides [visible=false]
@layer edge [visible=false]
@layer patch [visible=false]
@view read [layers=main,-slides,-edge,-patch] [ask="Look at one edge of the blue polygon of feet. If every green edge were shorter, how would its endpoints have to slide?"] [note="Each Xᵢ can slide only along its own side, perpendicular to PPᵢ. Track the signed amount of that slide, and scale it so neighbouring slides can be compared. Number the polygon counterclockwise."]
@view slide [layers=main,slides,-edge,-patch] [ask="Take P as origin and let J be a positive quarter-turn. Why can each position be written xᵢ = pᵢ + tᵢJpᵢ?"] [note="The vector pᵢ is PPᵢ, an outward normal to its side, and Jpᵢ points along the side. Each tᵢ is signed displacement divided by PPᵢ. The t values are ordinary real numbers, so select a consecutive pair with tᵢ ≤ tᵢ₊₁."]
@view choose [layers=main,slides,edge,-patch] [ask="Write p and q for the two chosen foot vectors and s ≤ t for their slide factors. What is the new edge vector?"] [note="The original edge is d = q − p. It changes by h = tJq − sJp. Expand |d + h|². The only term that might be negative is 2d·h. Can you simplify it using q·Jq = p·Jp = 0?"]
@view area [layers=main,-slides,edge,patch] [ask="Show that d·h = (t − s) det(p,q). Why is the determinant positive for successive outward normals?"] [note="Use q·Jp = det(p,q) and p·Jq = −det(p,q). Convexity makes the outward normals turn by the exterior angle, strictly between 0° and 180° at a genuine vertex. Thus the determinant, twice the signed area of the highlighted triangle, is positive."]
@view bound [layers=main,-slides,edge,-patch] [ask="Now |d + h|² = |d|² + 2(t − s) det(p,q) + |h|². Which original ratio have we bounded?"] [note="For this one index the new squared length is at least the old one. Taking positive square roots proves XᵢXᵢ₊₁/PᵢPᵢ₊₁ ≥ 1. We did not need a new perimeter bound or an average over the polygon."]
@view finish [layers=main,slides,-edge,-patch] [ask="Why must some adjacent pair satisfy s ≤ t, even if all the points slide backwards? When can the maximum equal 1?"] [note="Otherwise t₁ > t₂ > ⋯ > tₙ > t₁. If any increase is strict the displayed edge is longer. If all factors equal one common t, each edge changes from d to d + tJd, growing unless t = 0. Thus equality means every Xᵢ is its own foot Pᵢ."]
# Two polygons inscribed in the same pentagon

A_1 = (-5, 0)
A_2 = (-2, -4)
A_3 = (4, -3)
A_4 = (5, 3)
A_5 = (-1, 5)
q = polygon(A_1, A_2, A_3, A_4, A_5)
P = (0, 1)
P_1 = foot(P, A_1, A_2)
P_2 = foot(P, A_2, A_3)
P_3 = foot(P, A_3, A_4)
P_4 = foot(P, A_4, A_5)
P_5 = foot(P, A_5, A_1)
s_1 = segment(P, P_1) [color=gray, dash=dashed]
s_2 = segment(P, P_2) [color=gray, dash=dashed]
s_3 = segment(P, P_3) [color=gray, dash=dashed]
s_4 = segment(P, P_4) [color=gray, dash=dashed]
s_5 = segment(P, P_5) [color=gray, dash=dashed]
u = polygon(P_1, P_2, P_3, P_4, P_5) [color=blue]
X_1 = on(segment(A_1, A_2), 0.65)
X_2 = on(segment(A_2, A_3), 0.14)
X_3 = on(segment(A_3, A_4), 0.32)
X_4 = on(segment(A_4, A_5), 0.8)
X_5 = on(segment(A_5, A_1), 0.8)
v = polygon(X_1, X_2, X_3, X_4, X_5) [color=teal]

m1 = segment(P_1, X_1) [color=orange, layers=slides]
m2 = segment(P_2, X_2) [color=orange, layers=slides]
m3 = segment(P_3, X_3) [color=orange, layers=slides]
m4 = segment(P_4, X_4) [color=orange, layers=slides]
m5 = segment(P_5, X_5) [color=orange, layers=slides]

one = segment(P_3, P_4) [color=blue, width=3, layers=edge]
two = segment(X_3, X_4) [color=teal, width=3, layers=edge]

area1 = polygon(P, P_3, P_4) [color=purple, layers=patch]
