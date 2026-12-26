@version 2
@writeup "## ISL 2019 G1\n\nLet $ABC$ be a triangle. Circle $\\Gamma$ passes through $A$, meets segments $AB$ and $AC$ again at points $D$ and $E$ respectively, and intersects segment $BC$ at $F$ and $G$ such that $F$ lies between $B$ and $G$. The tangent to circle $BDF$ at $F$ and the tangent to circle $CEG$ at $G$ meet at point $T$. Suppose that points $A$ and $T$ are distinct.\n\nProve that line $AT$ is parallel to $BC$.\n"
@title "ISL 2019 G1 · Reading a reflection in two tangents"
@layer left [visible=false]
@layer across [visible=false]
@layer right [visible=false]
@layer mirror [visible=false]
@layer finish [visible=false]
@view match [layers=main,-left,-across,-right,-mirror,-finish] [ask="A and T should have the same height above BC. Which mirror would also exchange F and G?"] [note="Reflect in the perpendicular bisector of FG. It preserves height above BC. To recognise T as the image of A, look for a match between the lines GA and FT, then between FA and GT."]
@view chord [layers=main,left,-across,-right,-mirror,-finish] [ask="We want GA and FT to be mirror images. In directed angles modulo 180°, what does the tangent at F tell us about ∠TFB?"] [note="The tangent–chord theorem on circle BDF with chord FB gives ∠TFB = ∠FDB. Lines DB and DA coincide, so this is ∠FDA. This last angle is on Γ, where we can change its vertex."]
@view exchange [layers=main,left,across,-right,-mirror,-finish] [ask="∠TFB = ∠FDA on Γ. Replace D by G. How does the result identify FT?"] [note="The chord FA gives ∠FDA = ∠FGA. Thus the turn from FT to the base equals the turn from the base to GA. Reflection reverses that turn and takes G to F, sending line GA to FT."]
@view repeat [layers=main,-left,-across,right,-mirror,-finish] [ask="The mirror sends GA to FT. What do the tangent at G and chord GA of Γ tell us about the image of FA?"] [note="For the tangent at G, ∠TGC = ∠GEC on circle CEG. Replace EC by EA and use Γ to obtain ∠GEA = ∠GFA. Reflection therefore takes FA to GT."]
@view meet [layers=main,-left,across,-right,mirror,-finish] [ask="The mirror sends GA to FT and FA to GT. What happens to their common point A?"] [note="Two nonparallel lines meet at a unique point. Their reflected lines therefore meet at the reflection of A. By definition that intersection is T."]
@view check [layers=main,-left,across,-right,mirror,finish] [ask="T is the reflection of A, so AT is perpendicular to the mirror and parallel to BC. Why did we need A ≠ T?"] [note="A point on the mirror is its own image. In that case the reflection result would remain true, but the two points would no longer determine a line AT."]
# Tangents at two points on the base

A = (-1, 5)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
F = on(segment(B, C), 1/5)
G = on(segment(B, C), 3/4)
Γ = circumcircle(A, F, G) [color=gray, label="Γ"]
D = intersect(segment(A, B), Γ, other(A))
E = intersect(segment(A, C), Γ, other(A))
u = circumcircle(B, D, F) [color=blue]
v = circumcircle(C, E, G) [color=teal]
x = tangent(F, u) [color=blue]
y = tangent(G, v) [color=teal]
T = intersect(x, y)
s_1 = segment(A, T) [color=purple, layers=finish]

df = segment(D, F) [color=orange, layers=left]
fa = segment(F, A) [color=teal, layers=left]

ga = segment(G, A) [color=blue, layers=across]
ft = segment(F, T) [color=blue, layers=across]
af = segment(A, F) [color=teal, layers=across]
gt = segment(G, T) [color=teal, layers=across]

eg = segment(E, G) [color=orange, layers=right]
ag = segment(A, G) [color=blue, layers=right]

m = perp_bisector(F, G) [color=orange, dash=dashed, layers=mirror]
