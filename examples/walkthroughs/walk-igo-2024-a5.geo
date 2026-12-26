@version 2
@writeup "## IGO 2024 Advanced P5\n\nCyclic quadrilateral $ABCD$ with circumcircle $\\omega$ is given. Let $E$ be a fixed point on segment $AC$. $M$ is an arbitrary point on $\\omega$, lines $AM$ and $BD$ meet at a point $P$. $EP$ meets $AB$ and $AD$ at points $R$ and $Q$, respectively, $S$ is the intersection of $BQ,DR$ and lines $MS$ and $AC$ meet at a point $T$. Prove that as $M$ varies the circumcircle of triangle $\\bigtriangleup CMT$ passes through a fixed point other than $C$.\n"
@title "IGO 2024 Advanced P5 · Finding a pencil of circles"
@layer basis [visible=false]
@layer cross [visible=false]
@layer secant [visible=false]
@layer lengths [visible=false]
@layer circle [visible=false]
@layer sample [visible=false]
@layer fixed [visible=false]
@view start [layers=main,-basis,-cross,-secant,-lengths,-circle,-sample,-fixed] [ask="Use A as origin and vectors B,D as a basis. Write P = pB+qD with p+q = 1. How does the complete quadrangle locate S?"] [note="If E = A, then Q = R = S = T = A and every circle is ω. Otherwise on line EP write f(Z) = 1 for a linear form f. If Z = xB+yD, line BQ has equation x+f(D)y = 1 and DR has f(B)x+y = 1. Thus at S we have [f(B)−1]x = [f(D)−1]y. At P we have [f(B)−1]p = −[f(D)−1]q. Hence x/p = −y/q."]
@view coordinates [layers=main,basis,-cross,-secant,-lengths,-circle,-sample,-fixed] [ask="Write C = aB+bD and S = uC+vP. Since x/p = −y/q at S, what is v/u?"] [note="Substitution gives (ua+vp)/p = −(ub+vq)/q, so 2v/u = −(aq+bp)/(pq). Denote aq+bp by g(P), a linear function of P. The ordinary construction excludes P = B or D and E on BD, which would collapse one of the defining lines."]
@view sum [layers=main,basis,cross,-secant,-lengths,-circle,-sample,-fixed] [ask="Let E = eC. Add the equations for BQ and DR at S. Why is u(1/e+a+b)+2v = 2?"] [note="Their sum is f(S)+x+y = 2. Use f(C) = 1/e and f(P) = 1. Also x+y = u(a+b)+v. Here e ≠ 0."]
@view intersection [layers=main,-basis,cross,secant,-lengths,-circle,-sample,-fixed] [ask="Write M = mP and T = tC. How does collinearity of M,S,T combine with the last two formulas?"] [note="In basis C,P the intercept equation of MT gives u/t+v/m = 1. Therefore 2/t = 1/e+a+b + g(P)(1/m−1)/(pq). These bases and intercepts are valid for a defined circle CMT, since M off AC and T distinct from A,C are needed or follow from the construction. In fact T = A would force S on AP, contrary to x/p = −y/q."]
@view power [layers=main,-basis,-cross,secant,lengths,-circle,-sample,-fixed] [ask="Write ω as |Z|² = L(Z) for a linear form L. Why does (1/m−1)/(pq) equal −BD²/L(P)?"] [note="Since M = mP lies on ω, 1/m = |P|²/L(P). At P = pB+qD, expansion gives |P|² = p|B|²+q|D|²−pq·BD² = L(P)−pq·BD². Thus 2/t = 1/e+a+b−BD²g(P)/L(P)."]
@view family [layers=main,-basis,-cross,-secant,lengths,circle,-sample,-fixed] [ask="Use orthonormal axes with C = (1,0), L = x+cy. Set G = cx−y. Why can we write 2/t = α+βG(P)/L(P) with fixed α,β?"] [note="L,G are independent, so write the linear form (1/e+a+b)L−BD²g as αL+βG. A circle through C,T has equation |Z|²−L(Z)+t(1−x)+zy = 0. At M = (X,Y) this gives z = t(X−1)/Y = tG(M)/L(M), using X²+Y² = X+cY. Since M = mP, we obtain αt+βz = 2."]
@view line [layers=main,-basis,-cross,-secant,-lengths,circle,sample,-fixed] [ask="The coefficients satisfy αt+βz = 2. Why do all circles in the family have a common line of intersection?"] [note="If β = 0, t is fixed and T itself works. Otherwise eliminate z. The equation becomes |Z|²−L(Z)+2y/β + t(1−x−αy/β) = 0. On the line β(1−x)−αy = 0 through C, it no longer depends on M. We only have to exclude tangency there."]
@view check [layers=main,-basis,-cross,-secant,-lengths,circle,sample,fixed] [ask="Why is the fixed line not tangent at C? Evaluate α+βc in direction C."] [note="At C we have L(C) = 1, G(C) = c, g(C) = 2ab. The same norm expansion gives 1 = a+b−ab·BD². Thus α+βc = 1/e+2−a−b. The derivative of the circle equation at C along (−α,β) is 2−α−βc = a+b−1/e, nonzero since E is off BD. Thus there is a second fixed intersection."]
# A variable secant and a family of circumcircles

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray, label="ω"]
A = on(ω, 127)
B = on(ω, 210)
C = on(ω, 304)
D = on(ω, 11)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
E = on(ac, 37/100)
M = on(ω, 45) [color=blue, label_angle=105, label_dist=11]
P = intersect(line(A, M), line(B, D))
ap = segment(A, P) [color=blue]
dp = segment(D, P) [color=gray, dash=dashed]
R = intersect(line(E, P), line(A, B))
Q = intersect(line(E, P), line(A, D)) [label_angle=0, label_dist=6]
rp = segment(R, P) [color=teal]
S = intersect(line(B, Q), line(D, R))
bq = segment(B, Q) [color=teal]
dr = segment(D, R) [color=teal]
T = intersect(line(M, S), line(A, C))
mt = segment(M, T) [color=blue]
v = circumcircle(C, M, T) [color=purple, layers=circle]
# Slide M on ω while keeping E fixed.

ab1 = segment(A, B) [color=orange, width=2, layers=basis]
ad1 = segment(A, D) [color=blue, width=2, layers=basis]
as1 = line(A, S) [color=purple, dash=dashed, layers=basis]

bq1 = segment(B, Q) [color=orange, width=2, layers=cross]
dr1 = segment(D, R) [color=orange, width=2, layers=cross]
fe = line(E, P) [color=teal, dash=dashed, layers=cross]

mt1 = line(M, T) [color=orange, dash=dashed, layers=secant]
at1 = segment(A, T) [color=purple, width=2, layers=secant]

bd1 = line(B, D) [color=orange, dash=dashed, layers=lengths]
ap1 = line(A, P) [color=blue, dash=dashed, layers=lengths]

M' = on(ω, 222) [color=orange, layers=sample]
P' = intersect(line(A, M'), line(B, D)) [hidden]
R' = intersect(line(E, P'), line(A, B)) [hidden]
Q' = intersect(line(E, P'), line(A, D)) [hidden]
S' = intersect(line(B, Q'), line(D, R')) [hidden]
T' = intersect(line(M', S'), line(A, C)) [color=orange, layers=sample]
v2 = circumcircle(C, M', T') [color=orange, layers=sample]
F = intersect(v, v2, other(C)) [color=purple, layers=fixed]
common = line(C, F) [color=purple, dash=dashed, layers=fixed]
