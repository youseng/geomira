@version 2
@writeup "## Iran TST 2015 P13\n\nFrom a point $A$ outside circle $\\omega$, tangents $AS$ and $AT$ are drawn to the circle. Points $X$ and $Y$ are the midpoints of segments $AT$ and $AS$, respectively. Tangent $XR$ is drawn from point $X$ to the circle and $P$ and $Q$ are the midpoints of segments $XT$ and $XR$, respectively. If $XY$ and $PQ$ intersect each other at $K$, and $SX$ and $TK$ intersect at $L$, prove that $KRLQ$ is an inscribed quadrilateral.\n"
@title "Iran TST 2015 P13 · Recover a power from two midpoint products"
@layer goal [visible=true]
@layer products [visible=false]
@layer midsegments [visible=false]
@layer chords [visible=false]
@layer cut [visible=false]
@view notice [layers=main,goal,-products,-midsegments,-chords,-cut] [ask="The desired circle contains both K and L on a line through T. Which single product will test for its fourth point?"] [note="If w is the circle through K,R,Q, we want TK·TL to equal the power of T. Neither a tangent from T nor another secant is obvious. But the powers of X and P use only marked lines."]
@view midpoint [layers=main,-goal,products,-midsegments,-chords,-cut] [ask="For any circle, what connects its powers at the endpoints of XT and at the midpoint P?"] [note="Expand squared distances to its centre, or apply Apollonius. Pow(T)+Pow(X) = 2 Pow(P)+XT²/2. Since XR = XT and Q bisects XR, Pow(X) = XT²/2. So Pow(T) = 2 Pow(P)."]
@view aim [layers=main,-goal,products,midsegments,-chords,-cut] [ask="Use XT = 1. Then PQ = TR/2, and PK ∥ TR. What extra relation on PK would give Pow(T) = 2?"] [note="We want PK·PQ = 1. Look for the horizontal projection of PK if T = (0,0), X = (1,0), A = (2,0). Since XY ∥ TS, we need to compare the slopes of TR and TS."]
@view slope [layers=main,-goal,-products,-midsegments,chords,-cut] [ask="Let S = (s,ms). The given circle has form x²+y² = cy because it is tangent at T. What determines c?"] [note="AS = AT gives |S|² = 4s, so c = 4/m. Similarly XR = XT gives |R|² = 2xR. As R lies on the same circle, TR has slope m/2. Here m ≠ 0 since the contacts are distinct."]
@view locate [layers=main,-goal,-products,midsegments,chords,-cut] [ask="Find K from the lines through P and X. Where is Q along PK?"] [note="The lines y = (m/2)(x−1/2) and y = m(x−1) meet at K = (3/2,m/2). If θ is the angle between TR and TX, then PK = 1/cos θ and TR = 2 cos θ. Hence PQ = cos θ and Q lies between P and K."]
@view recover [layers=main,-goal,products,-midsegments,chords,-cut] [ask="Compute the power again. Can we get the same answer by intersecting TK with SX?"] [note="The signed product PK·PQ is 1, so Pow(T) = 2. Since |S|² = 4s, we have s = 4/(1+m²). Write L as λK to use the other line."]
@view line [layers=main,-goal,-products,-midsegments,-chords,cut] [ask="Substitute L = (3λ/2,mλ/2) into the line through S and X. Which factor cancels against TK²?"] [note="Use (s−1)y = ms(x−1) so no vertical slope is divided out. Substitution gives λ = 2s/(2s+1) = 8/(9+m²). Since TK² = (9+m²)/4, the product TK·TL equals 2 as required."]
@view back [layers=main,goal,-products,-midsegments,-chords,cut] [ask="Why is L the other intersection, and what did the midpoint trick save?"] [note="Here 0 < λ < 1 and K lies on the circle, so equality of the powers places L on it as well. The midpoint identity avoided finding its centre and made the length target visible before the coordinate calculation."]
# Three tangents and four midpoints
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 1, problem 1.

# 2015 Team Selection Test, p. 21.

O = (0, 0) [label=""]
w = circle(O, 4) [color=gray, label="ω", label_angle=220, label_dist=22]
A = (0, 13)
S = tangent_point(A, w, orient(+))
T = tangent_point(A, w, orient(-))
sa = segment(S, A)
ta = segment(T, A)
X = midpoint(A, T)
Y = midpoint(A, S)
R = tangent_point(X, w, other(T)) [label_angle=105, label_dist=8]
xr = segment(X, R) [color=teal]
P = midpoint(X, T)
Q = midpoint(X, R)
K = intersect(line(X, Y), line(P, Q))
kx = segment(K, X) [color=blue]
kp = segment(K, P) [color=blue]
L = intersect(line(S, X), line(T, K))
sx = segment(S, X) [color=teal]
tk = segment(T, K) [color=teal]
v = circumcircle(K, R, L) [color=purple, layers=goal]

pt = segment(P, T) [color=orange, width=2, layers=products]
px = segment(P, X) [color=orange, width=2, layers=products]
xq = segment(X, Q) [color=purple, width=2, layers=products]
pk = segment(P, K) [color=teal, width=2, layers=products]

ts = segment(T, S) [color=orange, layers=midsegments]
tr = segment(T, R) [color=teal, layers=midsegments]
xy = segment(X, Y) [color=orange, width=2, layers=midsegments]
pq = segment(P, Q) [color=teal, width=2, layers=midsegments]

tr1 = line(T, R) [color=teal, dash=dashed, layers=chords]
ts1 = line(T, S) [color=orange, dash=dashed, layers=chords]
xt = segment(X, T) [color=blue, width=2, layers=chords]

tl = segment(T, L) [color=orange, width=2, layers=cut]
sl = segment(S, L) [color=blue, width=2, layers=cut]

claim Q on v
claim parallel(PQ, TR)
claim parallel(XY, TS)
claim TK·TL = TX·TA
