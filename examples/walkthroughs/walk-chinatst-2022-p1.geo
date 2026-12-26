@version 2
@writeup "## China TST 2022 P1\n\nAs shown, let convex hexagon $ABCDEF$ be inscribed in a circle. The extensions of $AB$ and $DC$ meet at $G$, and the extensions of $AF$ and $DE$ meet at $H$. Let $M$ and $N$ be the circumcenters of $\\triangle BCG$ and $\\triangle EFH$, respectively. Prove that lines $BE$, $CF$, and $MN$ are concurrent.\n"
@title "China TST 2022 P1 · Two circumcentres from four chords"
@layer circumcircles [visible=true]
@layer first [visible=false]
@layer radius [visible=false]
@layer second [visible=false]
@layer cross [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,circumcircles,-first,-radius,-second,-cross,-result] [ask="Set the original circle to be the unit circle. Write lower-case letters for coordinates and z* for the conjugate. How do we find g*?"] [note="The chord through unit points a,b has equation z+ab z* = a+b. This linear equation holds at both ends. Subtract the equations of AB and CD at G to obtain g* = (a+b−c−d)/(ab−cd). The denominator is nonzero because these lines meet."]
@view step_2 [layers=main,circumcircles,first,-radius,-second,-cross,-result] [ask="The perpendicular bisector of BC contains the origin and M. Why does that give m = bc m*?"] [note="Subtract |m−b|² and |m−c|². Using b* = 1/b and c* = 1/c yields m = bc m*. This is the first of two equations for the centre. To get the second, compare its distances to G and B."]
@view step_3 [layers=main,circumcircles,first,radius,-second,-cross,-result] [ask="From MG = MB we get gg*−1 = m*[(g−b)+bc(g*−1/b)]. How does the chord AB simplify both sides?"] [note="On AB we have g−b = −ab(g*−1/b). Hence the bracket is (g−b)(1−c/a). Also gg*−1 = (g−b)(g*−1/a), since g/a+bg* = 1+b/a. Cancel g−b and substitute g*. The numerator a(a+b−c−d)−(ab−cd) factors as (a−c)(a−d), giving m* = (a−d)/(ab−cd)."]
@view step_4 [layers=main,circumcircles,-first,radius,second,-cross,-result] [ask="Repeat with F,E in place of B,C. Which common factor do M and N share?"] [note="We obtain n* = (a−d)/(af−ed), n = ef n*. Both conjugate coordinates have the same numerator. This will make the collinearity condition linear in the two chord equations through T = BE ∩ CF."]
@view step_5 [layers=main,circumcircles,-first,-radius,-second,cross,-result] [ask="At T we have t+be t* = b+e and t+cf t* = c+f. Multiply the first by f and the second by b, then subtract. What remains?"] [note="This gives (f−b)t−bf(c−e)t* = ef−bc. Another useful combination multiplies the first by c and the second by e, giving (c−e)t−ce(f−b)t* = bc−ef. The right sides differ only by sign."]
@view step_6 [layers=main,circumcircles,-first,-radius,-second,cross,result] [ask="Add a times the first identity to d times the second. Why does the result say that T,M,N are collinear?"] [note="The left side is [(af−ed)−(ab−cd)]t−[bc(af−ed)−ef(ab−cd)]t*. The right side is (a−d)(ef−bc). Multiply throughout by (a−d)/[(ab−cd)(af−ed)] and substitute the centres. This gives (m*−n*)t−(m−n)t* = nm*−n*m, or (t−n)(m*−n*) = (t*−n*)(m−n). The cross product of NT and NM is therefore zero. The two original chords and MN meet at T."]
# A cyclic hexagon with two pairs of sides extended
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=82
# Test 1, Day 1, Problem 1. English translation from Chinese.

O = (0, 0) [hidden]
ω = circle(O, 4) [color=blue]
A = on(ω, 73)
B = on(ω, 133)
C = on(ω, 207) [label_angle=240]
D = on(ω, 246)
E = on(ω, 299) [label_angle=240, label_dist=11]
F = on(ω, 9)
p = polygon(A, B, C, D, E, F)
G = intersect(line(A, B), line(D, C))
H = intersect(line(A, F), line(D, E))
bg = segment(B, G)
cg = segment(C, G)
fh = segment(F, H)
eh = segment(E, H)
M = circumcenter(B, C, G) [color=teal]
N = circumcenter(E, F, H) [color=teal]
u = circle(M, G) [color=teal, dash=dashed, layers=circumcircles]
v = circle(N, H) [color=teal, dash=dashed, layers=circumcircles]
be = segment(B, E)
cf = segment(C, F)
mn = segment(M, N) [color=purple, width=2, layers=result]
T = intersect(be, cf) [color=purple, layers=cross]

cuts_AB = segment(A, B) [color=orange, layers=first]
cuts_BG = segment(B, G) [color=orange, layers=first]
cuts_CG = segment(C, G) [color=orange, layers=first]
cuts_DC = segment(D, C) [color=orange, layers=first]
axis1 = perp_bisector(B, C) [color=orange, dash=dashed, layers=first]

rad_MB = segment(M, B) [color=teal, layers=radius]
rad_MC = segment(M, C) [color=teal, layers=radius]
rad_MG = segment(M, G) [color=teal, layers=radius]

other_NF = segment(N, F) [color=orange, layers=second]
other_NE = segment(N, E) [color=orange, layers=second]
other_NH = segment(N, H) [color=orange, layers=second]
other_AF = segment(A, F) [color=orange, layers=second]
other_DE = segment(D, E) [color=orange, layers=second]
axis2 = perp_bisector(E, F) [color=orange, dash=dashed, layers=second]

chord_BE = segment(B, E) [color=purple, layers=cross]
chord_CF = segment(C, F) [color=purple, layers=cross]
