@version 2
@writeup "## USA TSTST 2021 P6\n\nTriangles $ABC$ and $DEF$ share circumcircle $\\Omega$ and incircle $\\omega$ so that points $A, F$, $B, D, C$, and $E$ occur in this order along $\\Omega$. Let $\\Delta_A$ be the triangle formed by lines $AB, AC$, and $EF$, and define triangles $\\Delta_B, \\Delta_C, \\ldots, \\Delta_F$ similarly. Furthermore, let $\\Omega_A$ and $\\omega_A$ be the circumcircle and incircle of triangle $\\Delta_A$, respectively, and define circles $\\Omega_B, \\omega_B, \\ldots, \\Omega_F, \\omega_F$ similarly.\n\n(a) Prove that the two common external tangents to circles $\\Omega_A$ and $\\Omega_D$ and the two common external tangents to circles $\\omega_A$ and $\\omega_D$ are either concurrent or pairwise parallel.\n\n(b) Suppose that these four lines meet at point $T_A$, and define points $T_B$ and $T_C$ similarly. Prove that points $T_A, T_B$, and $T_C$ are collinear.\n"
@title "USA TSTST 2021 P6 · Encode all six tangents by contact vectors"
@layer pairB [visible=false]
@layer pairC [visible=false]
@layer abcDots [visible=false]
@layer mid [visible=false]
@layer active [visible=false]
@layer inner [visible=false]
@layer outer [visible=false]
@layer tangents [visible=false]
@layer meet [visible=false]
@layer all [visible=false]
@view read [layers=main,-pairB,-pairC,-abcDots,-mid,-active,-inner,-outer,-tangents,-meet,-all] [ask="Make ω the unit circle about I=0. Call the contact vectors on BC,CA,AB respectively a,b,c. What is the inverse of A?"] [note="The tangents at b,c satisfy b·A=c·A=1. Thus A=2(b+c)/|b+c|², whose inverse is the midpoint of b,c. This works for any pair of intersecting tangents, even if I is an excentre of their triangle."]
@view invert [layers=main,-pairB,-pairC,abcDots,mid,-active,-inner,-outer,-tangents,-meet,-all] [ask="The inverted vertices form the medial triangle of abc. Where is its circumcentre, and what follows from the shared Ω?"] [note="The circle has centre (a+b+c)/2 and radius 1/2, as its three vertices are (a+b+c−a)/2 and the cyclic versions. Let d,e,f be contacts on EF, FD, DE. Inversion takes the same Ω to the same circle, so a+b+c=d+e+f=h."]
@view small [layers=main,-pairB,-pairC,abcDots,-mid,active,-inner,outer,-tangents,-meet,-all] [ask="For Δ_A use contacts b,c,d. Put w=b+c=h−a and L=|w+d|²−1. What is the inverse of the circle centred at (w+d)/2 with radius 1/2?"] [note="A lies opposite I across EF by the order on Ω, so d·A>1. Therefore L=|w|²+2d·w>0. Inverting that circle gives Ω_A with centre 2(w+d)/L and radius 2/L, by substituting z/|z|² in the circle equation."]
@view inner [layers=main,-pairB,-pairC,abcDots,-mid,active,inner,-outer,-tangents,-meet,-all] [ask="For Δ_A, why does the incentre J equal (1−r)A if its inradius is r? Use the line d·z=1 to solve for r."] [note="J lies between A and I along the angle bisector. Its distances to AB and AC are r, giving J=(1−r)A. Also d·J=1+r. Since A=2w/|w|², we get r=(2d·w−|w|²)/L and J=4w/L."]
@view compare [layers=main,-pairB,-pairC,abcDots,-mid,active,inner,outer,-tangents,-meet,-all] [ask="Scale both circles by L. Their radii are 2 and 2d·w−|w|². Their centre difference is 2(d−w). What changes when a,d swap?"] [note="With w=h−a the second radius is 2(a+d)·h−2a·d−|h|²−1 and the centre difference is 2(a+d−h). Both are symmetric. For Δ_D use L′=|h−d+a|²−1. Thus the two scaled pairs differ by a single translation."]
@view motion [layers=main,-pairB,-pairC,-abcDots,-mid,-active,inner,outer,tangents,meet,-all] [ask="Undo the scalings. What single motion now carries Ω_A,ω_A onto Ω_D,ω_D, and what does it do to external tangents?"] [note="If L=L′ we have a translation, so all four external tangents are parallel to its vector. Otherwise we have a positive homothety of ratio L/L′. The two external tangents for either circle pair go through its centre T_A. This proves (a)."]
@view centre [layers=main,-pairB,-pairC,-abcDots,-mid,-active,-inner,outer,-tangents,meet,-all] [ask="Use L times the Ω_A centre minus L′ times the Ω_D centre. Why is (L−L′)T_A=4(d−a)?"] [note="For a homothety with centre T and ratio L/L′, corresponding centres U,V satisfy L′V=LU+(L′−L)T. The difference of the scaled circumcentres is 2(h−a+d)−2(h−d+a)=4(d−a)."]
@view line [layers=main,-pairB,-pairC,-abcDots,-mid,-active,-inner,-outer,-tangents,meet,all] [ask="Since L−L′=4h·(d−a), we get h·T_A=1. Why do the other two finite centres satisfy this same line equation?"] [note="Take the dot product with h and cancel L−L′ to get h·T_A=1. The same calculation for B,E and C,F gives h·T_B=h·T_C=1. Finite centres ensure h≠0. All three points therefore lie on the same line, proving (b)."]
# Two triangles sharing an incircle and a circumcircle
# Source: https://web.evanchen.cc/exams/TSTST-2021.pdf

# Toggle the other two pairs of triangles in Layers.
A = (-3.25, 3.75) [label_angle=60, label_dist=27]
B = (-4, 0)
C = (4, 0)
Ω = circumcircle(A, B, C) [color=gray, label="Ω"]
ω = incircle(A, B, C) [color=gray, label="ω", label_angle=255, label_dist=9]
abc = polygon(A, B, C)
D = on(Ω, -98)
E = intersect(Ω, tangent_from(D, ω, orient(-)), other(D))
F = intersect(Ω, tangent_from(D, ω, orient(+)), other(D)) [label_angle=225]
def = polygon(D, E, F)
L = intersect(line(A, B), line(E, F)) [hidden]
M = intersect(line(A, B), line(D, F)) [hidden]
N = intersect(line(B, C), line(D, F)) [label=""]
R = intersect(line(B, C), line(D, E)) [label=""]
S = intersect(line(C, A), line(D, E)) [hidden]
T = intersect(line(C, A), line(E, F)) [label=""]
Ω_A = circumcircle(A, L, T) [color=blue, layers=outer]
Ω_D = circumcircle(D, N, R) [color=blue, layers=outer]
l_A = tangent(Ω_A, Ω_D, along(-), orient(+)) [color=blue, layers=tangents]
m_A = tangent(Ω_A, Ω_D, along(-), orient(-)) [color=blue, layers=tangents]
ω_A = incircle(A, L, T) [color=teal, layers=inner]
ω_D = incircle(D, N, R) [color=teal, layers=inner]
n_A = tangent(ω_A, ω_D, along(-), orient(+)) [color=teal, layers=tangents]
p_A = tangent(ω_A, ω_D, along(-), orient(-)) [color=teal, layers=tangents]
T_A = intersect(l_A, m_A) [layers=meet]
Ω_B = circumcircle(B, M, N) [color=blue, layers=pairB]
Ω_E = circumcircle(E, S, T) [color=blue, layers=pairB]
l_B = tangent(Ω_B, Ω_E, along(-), orient(+)) [color=blue, layers=pairB]
m_B = tangent(Ω_B, Ω_E, along(-), orient(-)) [color=blue, layers=pairB]
ω_B = incircle(B, M, N) [color=teal, layers=pairB]
ω_E = incircle(E, S, T) [color=teal, layers=pairB]
n_B = tangent(ω_B, ω_E, along(-), orient(+)) [color=teal, layers=pairB]
p_B = tangent(ω_B, ω_E, along(-), orient(-)) [color=teal, layers=pairB]
T_B = intersect(l_B, m_B) [layers=all]
Ω_C = circumcircle(C, R, S) [color=blue, layers=pairC]
Ω_F = circumcircle(F, L, M) [color=blue, layers=pairC]
l_C = tangent(Ω_C, Ω_F, along(-), orient(+)) [color=blue, layers=pairC]
m_C = tangent(Ω_C, Ω_F, along(-), orient(-)) [color=blue, layers=pairC]
ω_C = incircle(C, R, S) [color=teal, layers=pairC]
ω_F = incircle(F, L, M) [color=teal, layers=pairC]
n_C = tangent(ω_C, ω_F, along(-), orient(+)) [color=teal, layers=pairC]
p_C = tangent(ω_C, ω_F, along(-), orient(-)) [color=teal, layers=pairC]
T_C = intersect(l_C, m_C) [layers=all]
g = line(T_A, T_B) [color=purple, layers=all]

I = center(ω) [color=orange, layers=abcDots]
U = foot(I, B, C) [color=blue, label="a", layers=abcDots]
V = foot(I, C, A) [color=blue, label="b", layers=abcDots]
W = foot(I, A, B) [color=blue, label="c", label_angle=150, label_dist=14, layers=abcDots]
small = polygon(U, V, W) [color=blue, layers=abcDots]
claim on(U, ω)
claim on(V, ω)
claim on(W, ω)

n = circumcircle(midpoint(V, W), midpoint(W, U), midpoint(U, V)) [color=orange, layers=mid]
inv = segment(A, midpoint(V, W)) [color=purple, layers=mid]

X = foot(I, E, F) [color=orange, label="d", label_angle=300, label_dist=14, layers=active]
tri = polygon(V, W, X) [color=orange, layers=active]
claim on(X, ω)

claim collinear(T_A, T_B, T_C)
