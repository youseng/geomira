@version 2
@writeup "## IGO 2020 Elementary P4\n\nLet $P$ be an arbitrary point in the interior of triangle $ABC$. Lines $\\overline{BP}$ and $\\overline{CP}$ intersect $\\overline{AC}$ and $\\overline{AB}$ at $E$ and $F$, respectively. Let $K$ and $L$ be the midpoints of the segments $BF$ and $CE$, respectively. Let the lines through $L$ and $K$ parallel to $\\overline{CF}$ and $\\overline{BE}$ intersect $\\overline{BC}$ at $S$ and $T$, respectively; moreover, denote by $M$ and $N$ the reflection of $S$ and $T$ over the points $L$ and $K$, respectively. Prove that as $P$ moves in the interior of triangle $\\triangle ABC$, line $\\overline{MN}$ passes through a fixed point.\n"
@title "IGO 2020 Elementary P4 · Shrink a parallel slice about P"
@layer pair [visible=false]
@layer slice [visible=false]
@layer center [visible=false]
@layer rays [visible=false]
@layer twin [visible=false]
@layer answer [visible=false]
@view start [layers=main,-pair,-slice,-center,-rays,-twin,-answer] [ask="M is the reflection of S in L. Which other segment has midpoint L, and what parallelogram is hiding here?"] [note="CE and SM bisect each other. They are the diagonals of EMCS. The same observation at K will let us exchange the roles of B and C later."]
@view pair [layers=main,pair,-slice,-center,-rays,-twin,-answer] [ask="What does EMCS tell you about EM? What changes if the picture is stretched sideways?"] [note="EM ∥ CS, so EM ∥ BC. Parallels, midpoints and intersections survive any such affine change. We need no lengths or angles. Look for a midpoint on this parallel."]
@view slice [layers=main,pair,slice,-center,-rays,-twin,-answer] [ask="Let X = EM ∩ CF. In triangle EXC, how do L and the direction of LM determine M?"] [note="L is halfway along EC, and LM ∥ CX. Thus M is halfway along EX. We can carry this midpoint back to BC by a dilation."]
@view scale [layers=main,-pair,slice,center,rays,-twin,-answer] [ask="Which centre sends E to B and X to C by a single dilation? Is its factor positive?"] [note="The centre is P, since E,P,B and X,P,C are collinear, and EX ∥ BC. The scale is negative because P is between B and E. It sends M to the midpoint U of BC. Thus M,P,U are collinear."]
@view swap [layers=main,-pair,-slice,center,rays,twin,-answer] [ask="If N plays the part of M, which line cuts the parallel through F? What is the image of N?"] [note="FNBT is a parallelogram because K bisects FB and NT. If Y = FN ∩ BE then KN ∥ BY gives N the midpoint of FY. Dilation about P sends F to C and Y to B, so N also maps to U."]
@view finish [layers=main,-pair,-slice,center,-rays,-twin,answer] [ask="Where does MN pass whenever it is defined? What if EF itself is parallel to BC?"] [note="M and N both lie on PU, so MN passes through the fixed midpoint U of BC. EF ∥ BC precisely when AE/AC = AF/AB, or equivalently when P lies on the median through A by the intercept theorem and Ceva. Then X = F and Y = E. Then M = N is the midpoint of EF, so two distinct points no longer specify MN. The line PU still gives its continuous extension."]
# Parallel lines through two midpoints

A = (-1.5, 6)
B = (-4, 0)
C = (4, 0)
P = (-1.2, 2.6) [label_angle=255, label_dist=12]
abc = polygon(A, B, C)
E = intersect(line(B, P), segment(A, C))
F = intersect(line(C, P), segment(A, B))
be = segment(B, E) [color=blue]
cf = segment(C, F) [color=teal]
K = midpoint(B, F)
L = midpoint(C, E)
S = intersect(line(B, C), parallel(L, line(C, F)))
T = intersect(line(B, C), parallel(K, line(B, E)))
M = reflect(S, L)
N = reflect(T, K) [label_angle=165]
sm = segment(S, M) [color=teal]
tn = segment(T, N) [color=blue]
cs = segment(C, S) [color=gray]
bt = segment(B, T) [color=gray]
mn = line(M, N) [color=purple, layers=answer]

sEM = segment(E, M) [color=orange, layers=pair]
sMC = segment(M, C) [color=orange, layers=pair]

X = intersect(line(E, M), line(C, F)) [color=orange, layers=slice]
ex = segment(E, X) [color=orange, width=2, layers=slice]
xc = segment(X, C) [color=teal, dash=dashed, layers=slice]

U = midpoint(B, C) [color=purple, layers=center]

pu = line(P, U) [color=purple, dash=dashed, layers=rays]

Y = intersect(line(F, N), line(B, E)) [color=blue, layers=twin]
fy = segment(F, Y) [color=blue, width=2, layers=twin]
yb = segment(Y, B) [color=blue, dash=dashed, layers=twin]

claim EM = MX
claim FN = NY
claim on(U, mn)
