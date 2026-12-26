@version 2
@writeup "## IGO 2025 Intermediate P1\n\nA right trapezoid $PYXQ$ $(PY \\perp PQ \\perp QX)$ is given. Points $A$ and $B$ lie on the line $PQ$ such that $\\angle{AYQ}=\\angle{BXP}=90^\\circ$. If $S$ is the intersection point of the diagonals of the trapezoid, prove that $\\bigtriangleup AYS \\sim \\bigtriangleup BXS$.\n"
@title "IGO 2025 Intermediate P1 · Compare a pair of altitude ratios"
@layer left [visible=false]
@layer right [visible=false]
@layer wedges [visible=false]
@layer goals [visible=false]
@view read [layers=main,-left,-right,-wedges,-goals] [ask="AYS and BXS are both right triangles. Which two leg ratios would show that they have the same shape?"] [note="S lies on YQ and XP. Thus the right angles are at Y and X. It suffices to prove AY/YS=BX/XS. Each denominator is part of a diagonal. Start by comparing the numerator with that whole diagonal."]
@view first [layers=main,left,-right,-wedges,-goals] [ask="Write h=PY, k=QX and w=PQ. In right triangle AYQ, which altitude gives AY/YQ in terms of h and w?"] [note="The altitude from Y meets the hypotenuse at P. The small triangles APY and YPQ have matching acute angles and right angles at P. Therefore AY/YQ=PY/PQ=h/w."]
@view second [layers=main,-left,right,-wedges,-goals] [ask="Since AY/YQ=h/w, what is BX/XP? Then which similar triangles containing S would locate it on each diagonal?"] [note="In right triangle BXP the altitude XQ gives BX/XP=XQ/QP=k/w. To divide the diagonals, compare triangles SPY and SXQ using the parallel sides PY and XQ."]
@view split [layers=main,-left,-right,wedges,-goals] [ask="SPY and SXQ give SP/SX=SY/SQ=h/k. What fractions of YQ and XP are YS and XS respectively?"] [note="The triangles are similar by vertical angles at S and alternate angles at Y,Q. Since S is between the endpoints of each diagonal, YS/YQ=h/(h+k) and XS/XP=k/(h+k)."]
@view combine [layers=main,-left,-right,-wedges,goals] [ask="Divide AY/YQ=h/w by YS/YQ=h/(h+k). Which ratio on the other side gives the same result?"] [note="The quotient is AY/YS=(h+k)/w. Similarly BX/XS=(k/w)/(k/(h+k))=(h+k)/w. Two proportional legs with equal included right angles prove AYS∼BXS in the required order."]
@view check [layers=main,-left,-right,wedges,goals] [ask="If the trapezoid becomes a rectangle, how do the fractions on the two diagonals check the calculation?"] [note="When h=k, S bisects both diagonals. Both fractions become 1/2 and the common leg ratio is 2h/w. This agrees with the left-right symmetry of the figure."]
# Two right angles on the base line of a trapezoid

P = (-3, 0)
Q = (3, 0)
Y = on(perp(P, line(P, Q)), 3/4)
X = on(perp(Q, line(P, Q)), 1/2)
trapezoid = polygon(P, Y, X, Q)
A = intersect(line(P, Q), perp(Y, line(Y, Q)))
B = intersect(line(P, Q), perp(X, line(X, P)))
ap = segment(A, P) [color=gray]
bq = segment(B, Q) [color=gray]
px = segment(P, X) [color=teal]
yq = segment(Y, Q) [color=blue]
S = intersect(px, yq)
ays = polygon(A, Y, S) [color=blue, layers=goals]
bxs = polygon(B, X, S) [color=teal, layers=goals]
r = mark_right(A, Y, Q)
s = mark_right(B, X, P)
p = mark_right(Y, P, Q)
q = mark_right(P, Q, X)

apy = polygon(A, P, Y) [color=blue, layers=left]
ypq = polygon(Y, P, Q) [color=orange, layers=left]
claim similar(APY, YPQ)

bqx = polygon(B, Q, X) [color=teal, layers=right]
xqp = polygon(X, Q, P) [color=orange, layers=right]
claim similar(BQX, XQP)

spy = polygon(S, P, Y) [color=orange, layers=wedges]
sxq = polygon(S, X, Q) [color=purple, layers=wedges]
claim similar(SPY, SXQ)

claim similar(AYS, BXS)
