@version 2
@writeup "## Iran TST 2019 P8\n\nGiven a triangle $ABC$ with $\\angle A=60^\\circ$. Construct equilateral triangles $ABK,ACL$ outside of $ABC$ (Points $K,C$ lie on opposite sides of $AB$ and points $L,B$ lie on opposite sides of $AC$). Let $T,S$ and $R$ be the intersection of $BL,CK$, $AB,CK$ and $AC,BL$, respectively. Prove that radical center of circumcircle of triangles $KSB,BTC$ and $LRC$ lies on the median of $A$.\n"
@title "Iran TST 2019 P8 · Test all three powers on the median"
@layer sides [visible=false]
@layer median [visible=false]
@layer pairs [visible=false]
@layer central [visible=false]
@layer answer [visible=false]
@view start [layers=main,-sides,-median,-pairs,-central,-answer] [ask="Let A be the origin and use unit axes along AB and AC. With B = (b,0), C = (0,c), what are K and L?"] [note="The 60° angle means the difference of the two unit vectors also has length 1. Choosing the exterior vertices gives K = (b,−b), L = (−c,c). The squared norm in these axes is x²+xy+y²."]
@view lines [layers=main,sides,-median,-pairs,-central,-answer] [ask="Write the equations of CK and BL using the simple coordinates of the exterior vertices. What are S and R?"] [note="The equations are (b+c)x+by = bc and cx+(b+c)y = bc. Hence S = (s,0), R = (0,s) with s = bc/(b+c)."]
@view median [layers=main,-sides,median,-pairs,-central,-answer] [ask="Subtract those two equations. How is the direction AT related to the median direction (b,c)?"] [note="We obtain bx = cy, so T = z(c,b) with z = bc/(b²+bc+c²). The two coordinates swap relative to the median. Thus AT is the reflection of the median across the angle bisector. Both z(c,b) and z(b,c) have norm squared z²(b²+bc+c²)."]
@view pairs [layers=main,-sides,-median,pairs,-central,-answer] [ask="Write f = x²+xy+y². The first circle cuts AB at b,s. What term involving y is needed to include K?"] [note="A power function is f plus an affine expression. On AB the first power is (x−b)(x−s), so it must be f−(b+s)x+bs plus a multiple of y. Substitution of K makes that multiple zero. Similarly the last circle has power f−(c+s)y+cs."]
@view central [layers=main,-sides,median,-pairs,central,-answer] [ask="Check that f−(b+c)(x+y)+bc vanishes at B,C,T. How do the two radical axes look?"] [note="At T use f(T) = zbc and (b+c)² = b²+bc+c²+bc. Subtracting this central power from the first and last gives equations (c−s)x+(b+c)y = b(c−s) and (b+c)x+(b−s)y = c(b−s)."]
@view finish [layers=main,-sides,median,-pairs,-central,answer] [ask="Substitute (x,y) = t(b,c). Do both axes give the same value of t? Is the intersection unique?"] [note="Using c−s = c²/(b+c) and b−s = b²/(b+c) gives t = bc/(b²+3bc+c²) in both equations. Their determinant (b−s)(c−s)−(b+c)² is negative, so this is the unique radical center. It lies on the median, closer to A than T."]
# Equilateral triangles and a radical center
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 1, problem 2.

# 2019 Team Selection Test, p. 14.

A = (0, 4)
B = (-4, -3)
C = homothety(rotate(B, A, 60), A, 3/4)
abc = polygon(A, B, C)
K = rotate(B, A, -60)
L = rotate(C, A, 60)
ak = segment(A, K)
bk = segment(B, K)
al = segment(A, L)
cl = segment(C, L)
bl = segment(B, L) [color=gray]
ck = segment(C, K) [color=gray]
T = intersect(bl, ck)
S = intersect(line(A, B), ck) [label_angle=200, label_dist=13]
R = intersect(line(A, C), bl)
u = circumcircle(K, S, B) [color=teal]
v = circumcircle(B, T, C) [color=blue]
w = circumcircle(L, R, C) [color=purple]
P = intersect(radical_axis(u, v), radical_axis(v, w)) [label="P", color=purple, layers=answer]
M = midpoint(B, C) [label="M", layers=median]
am = segment(A, M) [color=purple, layers=median]
bp = segment(B, P) [color=teal, dash=dashed, layers=answer]
cp = segment(C, P) [color=blue, dash=dashed, layers=answer]

as1 = segment(A, S) [color=orange, width=2, layers=sides]
ar1 = segment(A, R) [color=orange, width=2, layers=sides]

at1 = segment(A, T) [color=orange, dash=dashed, layers=median]

t1 = polygon(K, S, B) [color=teal, layers=pairs]
t2 = polygon(L, R, C) [color=purple, layers=pairs]

t3 = polygon(B, T, C) [color=blue, layers=central]

r1 = radical_axis(u, v) [color=teal, layers=answer]
r2 = radical_axis(v, w) [color=purple, layers=answer]
