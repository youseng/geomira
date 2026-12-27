@version 2
@writeup "## IGO 2026 Elementary P5\n\nLet $ABCD$ be a square whose diagonals intersect at $O$. Points $E$ and $F$ are chosen strictly inside the segments $OA$ and $OB$, respectively (so $E \\ne O, A$ and $F \\ne O, B$). Let $K$ and $L$ be the orthocenters of triangles $EBD$ and $FAC$, respectively.\n\nLet $P$ be the intersection of $CF$ and $DE$, and let $M$ and $N$ be the intersections of $PD$ and $PC$ with $AB$, respectively. Assume that $M \\ne N$, and let $Q$ be the intersection of $KM$ and $LN$. Prove that the line $PQ$ bisects the segment $MN$.\n"
@title "IGO 2026 Elementary P5 · Average two pairs of line equations"
@layer altitudes [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer target [visible=false]
@layer answer [visible=false]
@view read [layers=main,-altitudes,-first,-second,-target,-answer] [ask="Use OA and OB as unit axes. With E=(e,0), F=(0,f) and 0<e,f<1, what are the coordinates of the orthocentres K and L?"] [note="The square gives A=(1,0), B=(0,1), C=(−1,0), D=(0,−1). K lies on the first axis since EK⊥BD. With K=(k,0), the other altitude gives (K−B)·(E−D)=ke−1=0. Hence K=(1/e,0), and similarly L=(0,1/f)."]
@view height [layers=main,altitudes,-first,-second,-target,-answer] [ask="We have K=(1/e,0), L=(0,1/f). Write h=x+y−1 so AB has h=0. If M=(m,1−m), N=(n,1−n), what are m and n?"] [note="On DE we have x=e(y+1). At M this says m=e(2−m), so m=2e/(1+e). Likewise CF gives y=f(x+1) and n=(1−f)/(1+f). Both abscissas are strictly between 0 and 1 and distinct."]
@view first [layers=main,-altitudes,first,-second,-target,-answer] [ask="Use x,h as coordinates. Since C,D have h=−2, what are the equations of DM and CN in the form x=constant+slope·h?"] [note="The two equations come from interpolation. With D at x=0 and C at x=−1 they are x=m+mh/2 and x=n+(n+1)h/2. P lies on both lines."]
@view average [layers=main,-altitudes,first,-second,target,-answer] [ask="At P we have x=m+mh/2=n+(n+1)h/2. Why average the two expressions, and where does the resulting line cross AB?"] [note="Averaging gives x=(m+n)/2+(m+n+1)h/4. Its intersection with h=0 has abscissa (m+n)/2, so it is the midpoint of MN. We want Q to satisfy this same equation."]
@view second [layers=main,-altitudes,-first,second,target,-answer] [ask="For KM use K=(1/e,0) and m=2e/(1+e). Why is its slope in the new coordinates 1+m/2? What about LN?"] [note="The slope on KM is (1/e−m)/(1/e−1)=(1+2e)/(1+e)=1+m/2. On LN it is −n/(1/f−1)=−f/(1+f)=(n−1)/2. Thus the slopes have changed by +1 and −1."]
@view combine [layers=main,-altitudes,first,second,target,-answer] [ask="At Q, x=m+(1+m/2)h=n+(n−1)h/2. What happens to the two changes of slope when we average?"] [note="They cancel. Thus Q also lies on x=(m+n)/2+(m+n+1)h/4, the line containing P and the midpoint X of MN. To call this line PQ we should check P and Q are distinct."]
@view check [layers=main,-altitudes,-first,-second,target,answer] [ask="Both points satisfy the midpoint equation. Why does M≠N put P and Q on opposite sides of AB?"] [note="Subtracting the two equations for P gives h(P)=2(m−n)/(1+n−m). For Q the result is h(Q)=2(n−m)/(3+m−n). Both denominators are positive, so m≠n forces opposite signs. Thus PQ crosses AB precisely at X, as required."]
# Two orthocenters on the diagonals of a square
# PD and PC are lines. Move E and F inside OA and OB. Try OE/OA = 1/5 and OF/OB = 1/4. Exclude M = N.

A = (-4, 4)
B = (4, 4) [label_angle=315]
C = rotate(A, B, 90)
D = rotate(B, A, -90)
q = polygon(A, B, C, D)
a = segment(A, C) [color=gray]
b = segment(B, D) [color=gray]
O = intersect(a, b)
E = on(segment(O, A), 2/5)
F = on(segment(O, B), 3/4)
K = orthocenter(E, B, D)
L = orthocenter(F, A, C)
k = segment(K, A) [color=gray, dash=dashed]
l = segment(L, B) [color=gray, dash=dashed]
P = intersect(line(C, F), line(D, E))
c = segment(C, P) [color=blue]
d = segment(D, P) [color=blue]
M = intersect(line(D, P), line(A, B)) [label_angle=25, label_dist=12]
N = intersect(line(C, P), line(A, B))
c2 = segment(P, N) [color=blue]
d2 = segment(P, M) [color=blue]
Q = intersect(line(K, M), line(L, N))
m = segment(K, Q) [color=teal]
n = segment(L, Q) [color=teal]
m2 = segment(Q, M) [color=teal]
n2 = segment(Q, N) [color=teal]
p = segment(P, Q) [color=purple, layers=answer]
X = intersect(line(P, Q), line(M, N)) [hidden]

ek = segment(E, K) [color=orange, layers=altitudes]
bk = segment(B, K) [color=orange, layers=altitudes]
fl = segment(F, L) [color=teal, layers=altitudes]
al = segment(A, L) [color=teal, layers=altitudes]
claim perpendicular(bk, d)
claim perpendicular(al, c)

dm = line(D, M) [color=orange, layers=first]
cn = line(C, N) [color=orange, layers=first]

km = line(K, M) [color=teal, layers=second]
ln = line(L, N) [color=teal, layers=second]

X1 = midpoint(M, N) [label="X", color=purple, layers=target]
px = segment(P, X1) [color=purple, layers=target]

claim on(X1, p)
claim X = X1
