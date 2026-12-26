@version 2
@writeup "## CMO 2016 P2\n\nIn a convex quadrilateral $ABCD$, the points $K,L,M,N$ lie on sides $AB,BC,CD,DA$, respectively, and satisfy\n\n$$\\frac{AK}{KB}=\\frac{DA}{BC},\\quad \\frac{BL}{LC}=\\frac{AB}{CD},\\quad \\frac{CM}{MD}=\\frac{BC}{DA},\\quad \\frac{DN}{NA}=\\frac{CD}{AB}.$$\n\nExtend $AB$ and $DC$ to meet at $E$, and extend $AD$ and $BC$ to meet at $F$. The incircle of $\\triangle AEF$ touches sides $AE$ and $AF$ at $S$ and $T$, respectively. The incircle of $\\triangle CEF$ touches sides $CE$ and $CF$ at $U$ and $V$, respectively. Prove that if $K,L,M,N$ are concyclic, then $S,T,U,V$ are concyclic.\n"
@title "CMO 2016 P2 · From four ratios to a rectangle under inversion"
@layer incircles [visible=true]
@layer paper [visible=true]
@layer sideMarks [visible=true]
@layer blue [visible=true]
@layer goal [visible=false]
@layer tangents [visible=false]
@layer sideCue [visible=false]
@layer diagonals [visible=false]
@layer radial [visible=false]
@layer red [visible=false]
@layer contacts [visible=false]
@layer image [visible=false]
@view read [layers=main,incircles,paper,sideMarks,blue,-goal,-tangents,-sideCue,-diagonals,-radial,-red,-contacts,-image] [ask="Two different incircles suggest a common point of tangency. What would happen to the four contacts under inversion there?"] [note="Use the stated extensions, with B on AE, D on AF and C on ED and FB. If the two incircles touch EF at the same X, inversion at X will straighten both. What can make their contact points agree?"]
@view measure [layers=main,-incircles,paper,sideMarks,blue,-goal,-tangents,-sideCue,-diagonals,-radial,-red,-contacts,-image] [ask="Put a,b,c,d for the successive side lengths and p=a+c, q=b+d. Which equality would turn AK and AN into the same length?"] [note="AK = ad/q and AN = ad/p. Similarly BK = ab/q and BL = ab/p. The other two pairs follow cyclically. If p = q, the perpendicular bisectors of KN, KL, LM and MN are the internal angle bisectors of ABCD. We need the converse implication from cyclicity."]
@view direction [layers=main,-incircles,paper,sideMarks,blue,-goal,-tangents,sideCue,diagonals,-radial,-red,-contacts,-image] [ask="Use unit complex numbers u,v,w,z along AB, BC, CD, DA. Which factors can be dropped when computing the direction of KL?"] [note="KL as a vector equals ab(u/q + v/p), so keep only pu+qv. Likewise LM, MN and NK have directions pw+qv, pw+qz and pu+qz. This is why the two sums p and q are useful."]
@view real [layers=main,-incircles,paper,sideMarks,blue,-goal,-tangents,-sideCue,diagonals,-radial,-red,-contacts,-image] [ask="For cyclic KLMN, the product of the directions of KL and MN divided by the product for LM and NK is real. Can you factor the difference of those products?"] [note="Write T = (pu+qv)(pw+qz), U = (pw+qv)(pu+qz). Cyclicity gives T/U real by equal directed angles. Subtract to get H = T−U = pq(u−w)(z−v), nonzero by strict convexity. Hence T/H is real."]
@view cancel [layers=main,-incircles,paper,sideMarks,blue,-goal,-tangents,sideCue,-diagonals,-radial,-red,-contacts,-image] [ask="Conjugation replaces each unit by its reciprocal. Multiply both conjugates by uvwz. Which terms of T survive subtraction?"] [note="The conjugate of H times uvwz is H. Thus T = uvwz times its conjugate. Subtracting gives (p²−q²)(uw−vz) = 0. But uw = vz would make the two exterior turns at B and D sum to a full turn or zero. Both lie strictly between 0° and 180°. Hence p = q."]
@view centre [layers=main,-incircles,paper,sideMarks,blue,-goal,-tangents,-sideCue,-diagonals,radial,-red,-contacts,-image] [ask="What do the perpendicular bisectors now say about the blue circumcentre W? Is the blue circle itself the incircle?"] [note="The equal adjacent lengths put W on all four internal bisectors. Thus ABCD has an incircle centred at W, generally smaller than the blue circle. Write hA,hB,hC,hD for tangent lengths to this new incircle at the four vertices."]
@view tangents [layers=main,-incircles,paper,sideMarks,-blue,-goal,-tangents,-sideCue,-diagonals,radial,red,-contacts,-image] [ask="From E, use equal tangents to the new incircle along EA and EC. What is AE−CE? What does F give?"] [note="BE+hB = CE+hC and AB = hA+hB, so AE−CE = hA+hC. Similarly AF−CF = hA+hC. Hence AE−AF = CE−CF. The incircles of AEF and CEF both touch EF at X with EX = (EF+AE−AF)/2."]
@view four [layers=main,incircles,paper,-sideMarks,-blue,-goal,tangents,-sideCue,-diagonals,-radial,red,contacts,-image] [ask="Which four circles through X contain the sides of a grid of contact points? Use ES = EX and FT = FX."] [note="The two incircles carry S,T and U,V respectively. The circle centred at E through X contains S,U. The one centred at F through X contains T,V. Their centres lie on EF while both incentres lie on the perpendicular at X."]
@view invert [layers=main,-incircles,-paper,-sideMarks,-blue,-goal,-tangents,-sideCue,-diagonals,-radial,-red,-contacts,image] [ask="Invert about X. Why is the image a rectangle instead of just a cyclic trapezoid?"] [note="A circle through X becomes a line perpendicular to its line of centres with X. The two incircles give distinct parallels to EF. The other two give perpendiculars to EF on opposite sides. Their intersections S′,T′,U′,V′ form a rectangle."]
@view guard [layers=main,-incircles,-paper,-sideMarks,-blue,-goal,-tangents,-sideCue,-diagonals,-radial,red,-contacts,image] [ask="Could the image circumcircle pass through X? Measure from X along EF, taking inversion power 2 in suitable units."] [note="Write e = EX, f = FX and r,h for the two inradii. The rectangle has x values −1/e and 1/f, y values 1/r and 1/h. The power at the origin is the sum of the two coordinate products, 1/(rh) − 1/(ef). Why is this positive?"]
@view returning [layers=main,incircles,paper,-sideMarks,-blue,goal,tangents,-sideCue,-diagonals,-radial,red,-contacts,-image] [ask="Use Heron’s formula in each triangle. What strict estimate rules out collinearity?"] [note="If g is the third tangent length, area squared is (e+f+g)efg. Dividing by the squared semiperimeter gives r² = efg/(e+f+g) < ef, and likewise h² < ef. Thus rh < ef, the image circle misses X, and its inverse is a circle through all four contacts."]
# Four division points and four points of tangency
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=58
# 31st CMO, held in 2015. English translation from Chinese.

A = (-1.35, 8.5) [layers=paper]
E = (-5, -2) [layers=paper]
F = (5, -2) [layers=paper]
I = incenter(A, E, F) [hidden]
X = foot(I, E, F) [color=orange, label_angle=270, layers=red]
J = divide(X, I, 11/25) [hidden]
C = intersect(line(E, reflect(F, line(E, J))), line(F, reflect(E, line(F, J)))) [label_angle=88, label_dist=11, layers=paper]
B = intersect(line(A, E), line(C, F)) [layers=sideMarks]
D = intersect(line(A, F), line(C, E)) [layers=sideMarks]
a = dist(A, B)
b = dist(B, C)
c = dist(C, D)
d = dist(D, A)
K = divide(A, B, d/(b+d)) [color=blue, layers=blue]
L = divide(B, C, a/(a+c)) [color=blue, layers=blue]
M = divide(C, D, b/(b+d)) [color=blue, layers=blue]
N = divide(D, A, c/(a+c)) [color=blue, layers=blue]
p = polygon(A, B, C, D) [layers=paper]
be = segment(B, E) [color=gray, layers=paper]
df = segment(D, F) [color=gray, layers=paper]
ce = segment(C, E) [color=gray, layers=paper]
cf = segment(C, F) [color=gray, layers=paper]
ef = segment(E, F) [color=gray, layers=paper]
k = circumcircle(K, L, M) [color=blue, width=1.8, layers=blue]
u = incircle(A, E, F) [color=teal, layers=incircles]
v = incircle(C, E, F) [color=teal, layers=incircles]
S = foot(I, A, E) [color=purple, layers=tangents]
T = foot(I, A, F) [color=purple, layers=tangents]
U = foot(J, C, E) [color=purple, label_angle=222, label_dist=11, layers=tangents]
V = foot(J, C, F) [color=purple, label_angle=316, label_dist=11, layers=tangents]
w = circumcircle(S, T, U) [color=purple, dash=dashed, layers=goal]

kl = segment(K, L) [color=orange, width=2, layers=sideCue]
mn = segment(M, N) [color=orange, width=2, layers=sideCue]

quad = polygon(K, L, M, N) [color=blue, width=2, layers=diagonals]
km = segment(K, M) [color=orange, layers=diagonals]
ln = segment(L, N) [color=teal, layers=diagonals]

W = center(k) [color=blue, label_angle=0, label_dist=11, layers=radial]
small = circle(W, foot(W, A, B)) [color=purple, layers=radial]
wa = segment(W, A) [color=orange, layers=radial]
wb = segment(W, B) [color=orange, layers=radial]
wc = segment(W, C) [color=orange, layers=radial]
wd = segment(W, D) [color=orange, layers=radial]

xt = segment(X, I) [color=orange, width=2, layers=red]

e1 = arc(X, U, S) [color=orange, dash=dashed, layers=contacts]
f1 = arc(X, V, T) [color=orange, dash=dashed, layers=contacts]

iv = inversion(circle(X, 4)) [layers=image]
S' = apply(iv, S) [color=orange, layers=image]
T' = apply(iv, T) [color=orange, layers=image]
U' = apply(iv, U) [color=purple, layers=image]
V' = apply(iv, V) [color=purple, layers=image]
rect = polygon(S', T', V', U') [color=teal, layers=image]
test = circumcircle(S', T', U') [color=blue, layers=image]

claim KLMN cyclic
claim AK = AN
claim STUV cyclic
claim perpendicular(line(S', T'), line(S', U'))
