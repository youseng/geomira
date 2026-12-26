@version 2
@writeup "## ISL 2019 G4\n\nLet $P$ be a point inside triangle $ABC$. Let $AP$ meet $BC$ at $A_1$, let $BP$ meet $CA$ at $B_1$, and let $CP$ meet $AB$ at $C_1$. Let $A_2$ be the point such that $A_1$ is the midpoint of $PA_2$, let $B_2$ be the point such that $B_1$ is the midpoint of $PB_2$, and let $C_2$ be the point such that $C_1$ is the midpoint of $PC_2$.\n\nProve that points $A_2$, $B_2$, and $C_2$ cannot all lie strictly inside the circumcircle of triangle $ABC$.\n"
@title "ISL 2019 G4 · Sharing the power of an interior point"
@layer secant [visible=false]
@layer areas [visible=false]
@layer spokes [visible=false]
@layer radii [visible=false]
@view secant [layers=main,-secant,-areas,-spokes,-radii] [ask="Extend AP to the circle again at U. If A₂ lies strictly inside, how can you compare PA · PA₂ with the power of P?"] [note="Let O and R be the circumcentre and radius. The positive product PA · PU = R² − OP² is the negative of the power of P. Call this product K. Strict inclusion of A₂ is exactly PA · PA₂ < K since U lies on ray PA₂."]
@view common [layers=main,secant,-areas,-spokes,-radii] [ask="Inside means PA · PA₂ < K = R² − OP². Set α = area(PBC)/area(ABC). How does α measure PA₁ as a fraction of AA₁?"] [note="Let α, β, γ be the areas of PBC, PCA, PAB divided by the area of ABC. They are positive and sum to 1. On the same base BC the heights are proportional to PA₁ and AA₁, so PA₁/AA₁ = α."]
@view weight [layers=main,-secant,areas,-spokes,-radii] [ask="PA₁/AA₁ = α, so PA₁/PA = α/(1 − α). If A₂ is inside, what bound follows for α · PA²?"] [note="Substitute PA₂ = 2α · PA/(1 − α) into PA · PA₂ < K. This gives α · PA² < (1 − α)K/2. The right side is set up to simplify on summing."]
@view sum [layers=main,-secant,areas,spokes,-radii] [ask="If all three are inside, add α · PA² < (1 − α)K/2 and its companions for area fractions β and γ. What bound follows?"] [note="Since α + β + γ = 1, the sum of the three right sides is K. Thus the weighted sum S = α · PA² + β · PB² + γ · PC² would be strictly less than K. We will evaluate it exactly."]
@view centre [layers=main,-secant,-areas,spokes,radii] [ask="Then S = α · PA² + β · PB² + γ · PC² < K. With O as origin, why does αA + βB + γC equal P?"] [note="The areas give BA₁/A₁C = γ/β by comparing the heights from B and C to the common base AP of triangles PAB and PAC. Hence A₁ = (βB + γC)/(β + γ) and P = αA + (1 − α)A₁, as required."]
@view expand [layers=main,-secant,-areas,spokes,radii] [ask="P = αA + βB + γC. In S, expand each square as PA² = R² − 2A·P + OP². What survives?"] [note="The terms R² and OP² each have total weight 1. The cross terms sum to −2P·P = −2OP². Consequently S = R² − OP² = K, contradicting the strict upper bound. At least one reflected point lies on or beyond the circle."]
@view transfer [layers=main,-secant,-areas,-spokes,-radii] [ask="We found S = K exactly. Could the three reflected points all lie strictly outside the circle?"] [note="Reversing every strict inequality would give S > K, also impossible. The equality case can occur, for instance when ABC is equilateral and P its centre."]
# Extending three cevians by reflection

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = (-0.8, 1.1)
A_1 = intersect(line(A, P), line(B, C))
B_1 = intersect(line(B, P), line(C, A))
C_1 = intersect(line(C, P), line(A, B))
A_2 = reflect(P, A_1)
B_2 = reflect(P, B_1)
C_2 = reflect(P, C_1)
s_1 = segment(A, A_2) [color=blue]
s_2 = segment(B, B_2) [color=teal]
s_3 = segment(C, C_2) [color=purple]
w = circumcircle(A, B, C) [color=gray]

U = intersect(line(A, P), w, other(A)) [layers=secant]
au = segment(A, U) [color=orange, layers=secant]
pa = mark_segment(P, A_1) [layers=secant]
aa = mark_segment(A_1, A_2) [layers=secant]

t = polygon(P, B, C) [color=orange, layers=areas]
u = polygon(P, C, A) [color=teal, layers=areas]
v = polygon(P, A, B) [color=purple, layers=areas]

ap = segment(A, P) [color=blue, layers=spokes]
bp = segment(B, P) [color=teal, layers=spokes]
cp = segment(C, P) [color=purple, layers=spokes]

O = center(w) [layers=radii]
oa = segment(O, A) [color=orange, layers=radii]
ob = segment(O, B) [color=orange, layers=radii]
oc = segment(O, C) [color=orange, layers=radii]
op = segment(O, P) [color=gray, dash=dashed, layers=radii]
