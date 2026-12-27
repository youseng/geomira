@version 2
@writeup "## Vietnam TST 2016 P4\n\nGiven an acute triangle $ABC$ satisfying $\\angle ACB<\\angle ABC<\\angle ACB+\\dfrac{\\angle BAC}{2}$. Let $D$ be a point on $BC$ such that $\\angle ADC=\\angle ACB+\\dfrac{\\angle BAC}{2}$. The tangent to the circumcircle of triangle $ABC$ at $A$ meets $BC$ at $E$. The bisector of $\\angle AEB$ intersects $AD$ and $(ADE)$ at $G$ and $F$, respectively. The line $DF$ meets $AE$ at $H$.\n\na) Prove that the circles with diameters $AE$, $DF$, $GH$ have a common point.\n\nb) On the exterior bisector of $\\angle BAC$ and ray $AC$ take points $K$ and $M$, respectively, satisfying $KB=KD=KM$. On the exterior bisector of $\\angle BAC$ and ray $AB$ take points $L$ and $N$, respectively, satisfying $LC=LD=LN$. The circle through $M$, $N$ and the midpoint $I$ of $BC$ meets $BC$ at $P$ ($P\\ne I$). Prove that $BM$, $CN$, $AP$ are concurrent.\n"
@title "Vietnam TST 2016 P4"
# The internal and external bisectors of two angles
# Source: https://nguyenvanlinh.wordpress.com/wp-content/uploads/2016/03/vn-tst-2016.pdf#page=3

# Equal powers determine the candidate X. Verify zero power in one of the circles separately.

# English translation of the Vietnamese text.

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
A = (-2.125, 3.625)
abc = polygon(A, B, C)
α = angle(B, A, C) / 2 + angle(A, C, B) - angle(A, B, C)
D = intersect(rotate(ray(A, B), A, α), segment(B, C))
ad = segment(A, D) [color=gray, dash=dashed]
w = circumcircle(A, B, C) [color=gray, layers=part_a]
E = intersect(tangent(A, w), line(B, C)) [layers=part_a]
ae = segment(A, E) [layers=part_a]
be = segment(B, E) [layers=part_a]
v = circumcircle(A, D, E) [color=gray, dash=dashed, layers=part_a]
b = bisector(A, E, B) [hidden]
G = intersect(b, ad) [layers=part_a]
F = intersect(b, v, other(E)) [label_angle=20, label_dist=18, layers=part_a]
H = intersect(line(D, F), line(A, E)) [layers=part_a]
ah = segment(A, H) [layers=part_a]
dh = segment(D, H) [layers=part_a]
ef = segment(E, F) [layers=part_a]
gh = segment(G, H) [color=gray, layers=part_a]
c_1 = diameter_circle(A, E) [color=blue, layers=part_a]
c_2 = diameter_circle(D, F) [color=teal, layers=part_a]
c_3 = diameter_circle(G, H) [color=purple, layers=part_a]
X = radical_center(c_1, c_2, c_3) [label="", color=purple, layers=part_a]
a = ext_bisector(B, A, C) [color=gray, layers=part_b]
K = intersect(a, perp_bisector(B, D)) [layers=part_b]
M = intersect(ray(A, C), circle(K, B), near(C)) [layers=part_b]
L = intersect(a, perp_bisector(C, D)) [layers=part_b]
N = intersect(ray(A, B), circle(L, C), near(B)) [label_angle=155, label_dist=19, layers=part_b]
kb = segment(K, B) [color=blue, dash=dashed, layers=part_b]
kd = segment(K, D) [color=blue, dash=dashed, layers=part_b]
km = segment(K, M) [color=blue, dash=dashed, layers=part_b]
lc = segment(L, C) [color=teal, dash=dashed, layers=part_b]
ld = segment(L, D) [color=teal, dash=dashed, layers=part_b]
ln = segment(L, N) [color=teal, dash=dashed, layers=part_b]
I = midpoint(B, C) [layers=part_b]
s = circumcircle(M, N, I) [color=purple, layers=part_b]
P = intersect(line(B, C), s, other(I)) [label_angle=212, label_dist=13, layers=part_b]
bm = line(B, M) [color=blue, layers=part_b]
cn = line(C, N) [color=teal, layers=part_b]
ap = line(A, P) [color=purple, layers=part_b]
Y = intersect(bm, cn) [label="", color=purple, layers=part_b]
