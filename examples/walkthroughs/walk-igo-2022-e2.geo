@version 2
@writeup "## IGO 2022 Elementary P2\n\nAn isosceles trapezoid $ABCD$ $(AB \\parallel CD)$ is given. Points $E$ and $F$ lie on the sides $BC$ and $AD$, and the points $M$ and $N$ lie on the segment $EF$ such that $DF = BE$ and $FM = NE$. Let $K$ and $L$ be the foot of perpendicular lines from $M$ and $N$ to $AB$ and $CD$, respectively. Prove that $EKFL$ is a parallelogram.\n"
# Explore with E, M. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2022 Elementary P2 · Half a turn between two parallel bases"
@layer heights [visible=false]
@layer middle [visible=false]
@layer pair [visible=false]
@layer feet [visible=false]
@layer finish [visible=false]
@view start [layers=main,-heights,-middle,-pair,-feet,-finish] [ask="A parallelogram can be recognised from its diagonals. Which two segments should have the same midpoint here?"] [note="The diagonals of EKFL are EF and KL. Let O be the midpoint of EF. A half-turn about O already exchanges E with F. To send K to L as well, we need to know what happens to M,N and to the parallel base lines."]
@view height [layers=main,heights,-middle,-pair,-feet,-finish] [ask="Drop perpendiculars from F to CD and E to AB at U and V. Why are their lengths equal even if the feet lie on extensions?"] [note="The equal lengths DF and BE make equal acute angles with their respective base lines, because the two legs of the isosceles trapezoid have equal inclinations. Thus their perpendicular components FU and EV agree. For vertical legs this is just DF = BE."]
@view level [layers=main,heights,middle,-pair,-feet,-finish] [ask="FU = EV. The bases are h apart. How high is the midpoint O of EF above CD? What does a half-turn about O do to AB?"] [note="Write FU = EV = d. Then the heights of F and E above CD are d and h−d. A midpoint has their average height h/2. A half-turn about O therefore sends line AB to line CD."]
@view pair [layers=main,-heights,middle,pair,-feet,-finish] [ask="The base lines swap. Why do M and N also swap, whichever comes first along EF?"] [note="The image of M lies on EF at distance FM from E. The hypothesis EN = FM singles out N on the segment, so O is also the midpoint of MN. This includes the case M = N = O."]
@view feet [layers=main,-heights,middle,-pair,feet,-finish] [ask="The half-turn sends M to N and AB to CD. What happens to the perpendicular through M and its foot K?"] [note="A half-turn preserves right angles and intersections. The line through M perpendicular to AB goes to the line through N perpendicular to CD. Hence K maps to L, so O is the midpoint of KL too."]
@view finish [layers=main,-heights,-middle,-pair,feet,finish] [ask="The diagonals EF and KL bisect each other. Which part would still work if M and N were interchanged?"] [note="The half-turn takes EK to FL and KF to LE, giving a parallelogram in the usual nondegenerate setting. With E and F inside the legs, line EF crosses the strip between the bases from F to E. Its line either misses AB or hits AB beyond an end of EF. Since the legs have equal inclinations, E and F are horizontally separated by the average base length. Thus K, above the horizontal span of EF, is off its line. Interchanging M and N leaves their common midpoint unchanged. The midpoint argument even survives endpoint choices. To speak of a parallelogram we of course need distinct vertices. For instance if E = B, F = D, M = E and N = F then K = E and L = F, so only the midpoint conclusion remains."]
# Four vertices from a transversal of an isosceles trapezoid

D = (-4, 0) [label_angle=225]
C = (4, 0)
A = (-2.2, 4.9)
B = reflect(A, perp_bisector(D, C))
trap = polygon(A, B, C, D)
E = on(segment(B, C), 3/10) [label_angle=20, label_dist=15]
F = divide(D, A, dist(B, E) / dist(A, D))
ef = segment(E, F) [color=teal]
M = on(segment(F, E), 1/4)
N = reflect(M, midpoint(E, F))
K = foot(M, line(A, B)) [label_angle=110]
L = foot(N, line(C, D))
mk = segment(M, K) [color=gray]
nl = segment(N, L) [color=gray]
u = mark_right(A, K, M)
v = mark_right(D, L, N)
a = mark_segment(D, F)
b = mark_segment(B, E)
f = mark_segment(F, M, 2) [color=teal]
g = mark_segment(N, E, 2) [color=teal]
quad = polygon(E, K, F, L) [color=blue, layers=finish]

U = foot(F, line(C, D)) [color=blue, layers=heights]
V = foot(E, line(A, B)) [color=blue, layers=heights]
fu = segment(F, U) [color=orange, width=2, layers=heights]
ev = segment(E, V) [color=orange, width=2, layers=heights]

O = midpoint(E, F) [color=purple, layers=middle]
mid = parallel(O, line(A, B)) [color=purple, dash=dashed, layers=middle]

fo = segment(F, O) [color=teal, width=3, layers=pair]
oe = segment(O, E) [color=orange, width=3, layers=pair]

ok = segment(O, K) [color=purple, width=2, layers=feet]
ol = segment(O, L) [color=purple, width=2, layers=feet]
