@version 2
@writeup "## CMO 2026 P2\n\nLet convex quadrilateral $ABCD$ be inscribed in a circle with center $O$ and radius $1$ and satisfy $\\angle ABC<\\angle BCD<90^\\circ$. Let $P$ be the intersection of lines $BA$ and $CD$, and $Q$ be the intersection of diagonals $AC$ and $BD$. Suppose there exists a point $K$ on segment $BC$ such that $P,A,K,D$ are concyclic, and $KB\\cdot KC=\\frac12 OP^2$. The line perpendicular to $BC$ and passing through $Q$ intersects line $OP$ at point $T$.\n\n(1) Find all possible values of $OP$.\n\n(2) Find all possible values of $TB+TC$.\n"
@title "CMO 2026 P2 · Find the centre before chasing the sum"
@layer secants [visible=true]
@layer chord [visible=false]
@layer span [visible=false]
@layer baseCue [visible=false]
@layer diagonals [visible=false]
@layer normal [visible=false]
@layer ends [visible=false]
@view inverse [layers=main,secants,-chord,-span,-baseCue,-diagonals,-normal,-ends] [ask="Which inversion swaps B with A and C with D? What does it do to line BC?"] [note="P is exterior to the unit circle. Invert at P with squared radius OP²−1. The secant products exchange those two pairs. Hence line BC goes to the circle PAD. Since K is on both objects and PK meets BC only at K, it is fixed. Thus PK² = OP²−1."]
@view power [layers=main,-secants,chord,-span,-baseCue,-diagonals,-normal,-ends] [ask="From the power of K in the unit circle find OK². Does the value of OK² + PK² remind you of a midpoint identity?"] [note="Since KB·KC = OP²/2, we have OK² = 1−OP²/2 and OK² + PK² = OP²/2. If W is the midpoint of OP, the median formula gives OK² + PK² = OP²/2 + 2KW². Hence K = W."]
@view scale [layers=main,-secants,chord,span,-baseCue,-diagonals,-normal,-ends] [ask="Now PK = OP/2. What does this force OP to be? Can P be closer to B and C than to A and D?"] [note="OP²/4 = OP²−1 gives OP = 2/√3. The two secants have either A,D nearer or B,C nearer by convexity. In the latter case both PB and PC would be less than PK by the inversion, impossible since K lies on segment BC. Thus the order is P,A,B and P,D,C."]
@view axes [layers=main,-secants,chord,-span,baseCue,-diagonals,-normal,-ends] [ask="Place K at zero on BC, B at −b and C at c. Write p = (u,v) for P. What do the chord midpoint and angle condition say?"] [note="O is at −p, so |p|² = 1/3. Project O onto BC to get −u = (c−b)/2. Also bc = 2/3. As ∠PBC < ∠BCP, PC < PB, forcing u > 0 and hence b > c. We need the projection of Q on BC to locate T."]
@view bound [layers=main,secants,-chord,-span,baseCue,-diagonals,-normal,-ends] [ask="Use PC > PK, the nearer of the two distance constraints. How much larger than c can b be?"] [note="Subtracting squared distances gives PC²−PK² = c(c−2u) = c(2c−b). Hence 1 < b/c < 2. The same inequality gives 2u < c. Keep that distance 2u in mind."]
@view third [layers=main,-secants,-chord,-span,-baseCue,diagonals,-normal,-ends] [ask="Add R = AD ∩ BC. What does the self-polar diagonal triangle of a cyclic quadrilateral say about P, Q and R?"] [note="Each of P,Q,R is on the polar of the other two. To recall why, choose projective coordinates in which the four vertices form a square (±1,±1,1). The diagonal points are the coordinate points. Substitution of all four corners kills every mixed term of the conic, so the coordinate points are pairwise conjugate."]
@view polar [layers=main,-secants,-chord,span,-baseCue,diagonals,-normal,-ends] [ask="For the unit circle about O a conjugate pair X,Y satisfies (X−O)·(Y−O) = 1. Where does the polar of P cut BC?"] [note="Write q = KQ and R = (w,0). With O = −p we get 2p·(q+p) = 2p·(R+p) = 1. Hence p·q = uw = 1/6. Since u > 0, the point R is finite and w = 1/(6u)."]
@view project [layers=main,-secants,-chord,-span,-baseCue,diagonals,normal,-ends] [ask="The last conjugate pair gives (q+p)·(R+p) = 1. Find the first coordinate of Q. Which multiple of p is T?"] [note="Expand to get w(qₓ+u) = 1−1/3−1/6 = 1/2. Thus qₓ = 2u. Line QT is perpendicular to BC, so T has the same first coordinate. On line OP this forces T = 2p."]
@view sum [layers=main,-secants,-chord,-span,-baseCue,-diagonals,normal,ends] [ask="Expand TB² and TC² using T = 2p, 2u = b−c and bc = 2/3. What cancels?"] [note="TB² = 4/3 + 4bu + b² = 3b². Likewise TC² = 4/3 − 4cu + c² = 3c². Thus TB+TC = √3(b+c). Reduce the problem to a range for a single ratio."]
@view range [layers=main,-secants,chord,-span,-baseCue,-diagonals,-normal,ends] [ask="Put x = √(b/c). What interval does √2(x+1/x) cover? Are the endpoints possible?"] [note="As 1 < x < √2, x+1/x increases strictly and continuously. The sum covers the open interval from 2√2 to 3, provided every allowed ratio is achievable. Equality at the lower end would make the two angles equal, and at the upper end D would be C."]
@view realise [layers=main,secants,-chord,-span,baseCue,-diagonals,-normal,ends] [ask="Given 1 < b/c < 2 and bc = 2/3, how would you construct a quadrilateral that attains this ratio?"] [note="Set u = (b−c)/2, choose v > 0 with u²+v² = 1/3 (indeed u < c/2), and place P,O,B,C as above. B,C lie on the unit circle. Their inverses A,D are strictly nearer P and on the circle, so ABCD is convex. As 0 < u < c the base angles are acute and ordered. K is fixed under inversion. Every value is attained."]
# A cyclic quadrilateral and a second circle through a point of its base
# Source: https://artofproblemsolving.com/community/c6h3723339
# 41st CMO, held in November 2025.

O = (0, 0)
ω = circle(O, 1) [color=blue]
U = on(ω, -30) [hidden]
V = rotate(U, O, 60) [hidden]
P = intersect(perp(U, line(U, O)), perp(V, line(V, O)))
K = midpoint(O, P) [color=teal, label_angle=225]
B = on(ω, 66)
C = intersect(ω, line(B, K), other(B))
A = intersect(ω, line(B, P), other(B))
D = intersect(ω, line(C, P), other(C)) [label_angle=345, label_dist=12]
abcd = polygon(A, B, C, D)
pa = segment(P, A) [dash=dashed]
pd = segment(P, D) [dash=dashed]
ac = segment(A, C)
bd = segment(B, D)
Q = intersect(ac, bd) [label_angle=155, label_dist=8]
u = circumcircle(P, A, D) [color=teal]
g = perp(Q, line(B, C)) [hidden]
T = intersect(g, line(O, P)) [color=purple]
ot = segment(O, T) [color=purple]
H = foot(Q, B, C) [hidden]
qt = segment(H, T) [color=purple, layers=normal]
r = mark_right(Q, H, C) [color=purple, layers=normal]
tb = segment(T, B) [dash=dashed, color=gray, layers=ends]
tc = segment(T, C) [dash=dashed, color=gray, layers=ends]

pb = segment(P, B) [color=orange, layers=secants]
pc = segment(P, C) [color=orange, layers=secants]

kb = segment(K, B) [color=orange, width=3, layers=chord]
kc = segment(K, C) [color=teal, width=3, layers=chord]
pk = segment(P, K) [color=purple, width=2, layers=chord]

ok = segment(O, K) [color=purple, width=2, layers=span]
op = segment(O, P) [color=purple, layers=span]

M = midpoint(B, C) [color=orange, layers=baseCue]
om = segment(O, M) [color=orange, layers=baseCue]

R = intersect(line(A, D), line(B, C)) [color=teal, layers=diagonals]
ra = segment(R, A) [color=blue, layers=diagonals]
rb = segment(R, B) [color=teal, layers=diagonals]
rp = segment(R, P) [color=orange, layers=diagonals]
rq = segment(R, Q) [color=orange, layers=diagonals]

tk = segment(T, K) [color=purple, width=2, layers=ends]

claim on(K, u)
claim OK = KP
claim KP = PT
claim QR ⟂ OP
claim PR ⟂ OQ
