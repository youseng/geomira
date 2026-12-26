@version 2
@writeup "## Iran TST 2019 P3\n\nPoint $P$ lies inside of parallelogram $ABCD$. Perpendicular lines to $PA,PB,PC$ and $PD$ through $A,B,C$ and $D$ construct convex quadrilateral $XYZT$. Prove that the area of $XYZT$ is not less than twice the area of $ABCD$.\n"
@title "Iran TST 2019 P3 · Find a square in the excess area"
@layer first [visible=false]
@layer second [visible=false]
@layer coordinates [visible=false]
@layer paired [visible=false]
@view start [layers=main,-first,-second,-coordinates,-paired] [ask="Take P as the origin. If the parallelogram is counterclockwise, which signed area terms can replace the edge XY?"] [note="Use [U,V] for the determinant of vectors U,V, so twice the signed area is the sum of determinants along the boundary. Since A is on line XY we have [X,Y] = [X,A]+[A,Y] even if A lies on an extension. Insert B,C,D likewise. We can group the result by corners, starting with [A,Y]+[Y,B]."]
@view corner [layers=main,first,-second,-coordinates,-paired] [ask="The right angles at A and B give A·Y = |A|² and B·Y = |B|². How do those determine the corner contribution?"] [note="Set d = [A,B] > 0 and m = A·B. If J is a positive quarter turn, then Y = (|B|² JA−|A|² JB)/d by the two dot products. Therefore [A,Y]+[Y,B] = (2|A|²|B|²−m(|A|²+|B|²))/d."]
@view cotangent [layers=main,first,second,-coordinates,-paired] [ask="Use |A|²|B|² = d²+m². What does m/d represent? Sum the resulting identity around P."] [note="The contribution becomes 2d−AB² m/d, with m/d = cot ∠APB. Summing gives twice the signed area of XYZT as 4Δ minus the four terms side² times the corresponding cotangent, where Δ is the area of ABCD. Opposite side lengths agree, so pair their cotangents."]
@view pair [layers=main,-first,-second,coordinates,-paired] [ask="Write U = B−A, V = D−A and A = −sU−tV, with 0 < s,t < 1. Let a = |U|, b = |V|. What cancels for AB and CD?"] [note="We have [A,B] = tΔ and [C,D] = (1−t)Δ. The first dot product is −s(1−s)a²+(2s−1)t U·V+t²b². The opposite one is −s(1−s)a²−(2s−1)(1−t)U·V+(1−t)²b². Dividing by the determinants cancels the mixed terms."]
@view sum [layers=main,-first,-second,-coordinates,paired] [ask="Set r = s(1−s), w = t(1−t). Thus Δ times the first cotangent pair is b²−a²r/w. What about the other pair?"] [note="Exchanging side roles gives a²−b²w/r. Multiply the pairs by a² and b² respectively. Their total, including the factor Δ, is 2a²b²−a⁴r/w−b⁴w/r = −(a²r−b²w)²/(rw)."]
@view finish [layers=main,-first,-second,coordinates,paired] [ask="Therefore twice the outer area equals 4Δ plus a nonnegative square term. When can equality occur?"] [note="The excess in twice the signed area is (a²r−b²w)²/(Δrw). Its positivity or zero also fixes the orientation of the convex quadrilateral, so this is ordinary area. Equality requires exactly a²s(1−s) = b²t(1−t), as with P at the center of a square."]
# Four perpendiculars from a parallelogram
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 1, problem 3.

# 2019 Team Selection Test, p. 13.

A = (-4, 0)
B = (4, 0)
D = (-0.5, 7)
C = translate(D, A, B)
P = (0.5, 3)
a = perpendicular(A, line(P, A)) [hidden]
b = perpendicular(B, line(P, B)) [hidden]
c = perpendicular(C, line(P, C)) [hidden]
d = perpendicular(D, line(P, D)) [hidden]
X = intersect(d, a)
Y = intersect(a, b)
Z = intersect(b, c)
T = intersect(c, d)
xyzt = polygon(X, Y, Z, T) [color=blue]
abcd = polygon(A, B, C, D) [color=teal]
pa = segment(P, A) [color=gray, dash=dashed]
pb = segment(P, B) [color=gray, dash=dashed]
pc = segment(P, C) [color=gray, dash=dashed]
pd = segment(P, D) [color=gray, dash=dashed]

payb = polygon(P, A, Y, B) [color=orange, layers=first]
py = segment(P, Y) [color=orange, layers=first]
w = diameter_circle(P, Y) [color=orange, dash=dashed, layers=first]

pctd = polygon(P, C, T, D) [color=purple, layers=second]
pt = segment(P, T) [color=purple, layers=second]

U = intersect(parallel(P, line(A, D)), line(A, B)) [label="", color=orange, layers=coordinates]
V = intersect(parallel(P, line(A, B)), line(A, D)) [label="", color=teal, layers=coordinates]
up = line(U, P) [color=orange, dash=dashed, layers=coordinates]
vp = line(V, P) [color=teal, dash=dashed, layers=coordinates]
au = segment(A, U) [color=teal, width=2, layers=coordinates]
av = segment(A, V) [color=orange, width=2, layers=coordinates]

ab = segment(A, B) [color=teal, width=2, layers=paired]
cd = segment(C, D) [color=teal, width=2, layers=paired]
ad = segment(A, D) [color=orange, width=2, layers=paired]
bc = segment(B, C) [color=orange, width=2, layers=paired]
