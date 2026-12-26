@version 2
@writeup "## USAMO 2018 P5\n\nIn convex cyclic quadrilateral $ABCD$, we know that lines $AC$ and $BD$ intersect at $E$, lines $AB$ and $CD$ intersect at $F$, and lines $BC$ and $DA$ intersect at $G$. Suppose that the circumcircle of $\\triangle ABE$ intersects line $CB$ at $B$ and $P$, and the circumcircle of $\\triangle ADE$ intersects line $CD$ at $D$ and $Q$, where $C,B,P,G$ and $C,Q,D,F$ are collinear in that order. Prove that if lines $FP$ and $GQ$ intersect at $M$, then $\\angle MAC = 90^\\circ$.\n"
@title "USAMO 2018 P5 · Add the equations of two secants"
@layer axes [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer answer [visible=false]
@view start [layers=main,-axes,-first,-second,-answer] [ask="The two new circles share A and E. Evaluate their powers at C. Which three products agree?"] [note="The specified orders give CB·CP = CA·CE = CD·CQ. Denote this value by k. These products will convert the intercepts of FP and GQ into squared lengths."]
@view basis [layers=main,axes,-first,-second,-answer] [ask="Use C as origin and vectors B,D as an oblique basis. Put A = xB+yD, b = CB, d = CD. How does cyclicity give r = |A|²?"] [note="A circle through the origin has equation |Z|² = L(Z) for a linear form L. Here L(B) = b² and L(D) = d², so r = b²x+d²y. Also E lies on BD and CA, hence E = A/(x+y) and k = r/(x+y). Since E is inside BD, both x and y are positive."]
@view intercepts [layers=main,axes,first,-second,-answer] [ask="Find P and F in this basis. If M = mB+nD, what equation expresses M on FP?"] [note="From CB·CP = k we have P = (k/b²)B. On line AB, eliminating the B coefficient gives F = yD/(1−x). The intercept form of FP is therefore b²m/k + (1−x)n/y = 1. The given finite intersections ensure the intercepts exist."]
@view sum [layers=main,axes,-first,second,-answer] [ask="Similarly GQ gives (1−y)m/x + d²n/k = 1. Add the equations and multiply by r. What multiplies m?"] [note="The coefficient is b²(x+y)+(1−y)r/x. Substituting r = b²x+d²y simplifies it to (r+b²x²−d²y²)/x. This particular numerator suggests comparing squared lengths in the vector triangle A = xB+yD."]
@view dot [layers=main,-axes,first,second,-answer] [ask="Expand |A−xB|² = d²y². Identify the coefficient of m as a dot product. What is the coefficient of n?"] [note="Expansion gives r+b²x²−d²y² = 2x A·B. Thus the coefficients are 2A·B and, by symmetry, 2A·D. The sum of the two equations is simply A·(mB+nD) = r."]
@view finish [layers=main,-axes,-first,-second,answer] [ask="We have A·M = |A|². Why does this prove the required right angle?"] [note="Rearranging gives A·(M−A) = 0, exactly MA ⟂ CA. M differs from A since otherwise F,A,P would be collinear on AB and P would be B, contrary to the order on CB. Adding the equations eliminated both auxiliary intercepts without solving for M."]
# Three intersections of opposite sides and diagonals
# Source: https://artofproblemsolving.com/community/c5h1630185p10232392

w = circle((0, 0), 4) [color=gray]
A = on(w, 26) [label_angle=10, label_dist=11]
B = on(w, 83)
C = on(w, 181)
D = on(w, 331)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
E = intersect(ac, bd)
F = intersect(line(A, B), line(C, D))
G = intersect(line(B, C), line(D, A))
af = segment(A, F) [color=gray]
df = segment(D, F) [color=gray]
ag = segment(A, G) [color=gray]
bg = segment(B, G) [color=gray]
u = circumcircle(A, B, E) [color=blue]
v = circumcircle(A, D, E) [color=teal]
P = intersect(u, line(C, B), other(B))
Q = intersect(v, line(C, D), other(D))
fp = segment(F, P) [color=purple]
gq = segment(G, Q) [color=purple]
M = intersect(fp, gq) [label_angle=195]
ma = segment(M, A) [layers=answer]

cb = ray(C, B) [color=orange, layers=axes]
cd = ray(C, D) [color=orange, layers=axes]

fp1 = line(F, P) [color=blue, width=2, layers=first]
cp = segment(C, P) [color=blue, layers=first]

gq1 = line(G, Q) [color=teal, width=2, layers=second]
cq = segment(C, Q) [color=teal, layers=second]

corner = mark_right(M, A, C) [color=orange, layers=answer]
