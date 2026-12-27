@version 2
@writeup "## Iran TST 2020 P10\n\nLet $\\triangle ABC$ be an isosceles triangle ($AB=AC$) with incenter $I$. Circle $\\omega$ passes through $C$ and $I$ and is tangent to $AI$. The circle $\\omega$ intersects $AC$ and circumcircle of $\\triangle ABC$ at $Q$ and $D$, respectively. Let $M$ be the midpoint of $AB$ and $N$ be the midpoint of $CQ$. Prove that $AD,MN$ and $BC$ are concurrent.\n"
@title "Iran TST 2020 P10 · Match the midpoints by a dilation"
@layer radii [visible=false]
@layer chord [visible=false]
@layer angles [visible=false]
@layer center [visible=false]
@layer result [visible=false]
@view start [layers=main,-radii,-chord,-angles,-center,-result] [ask="Let the horizontal through I meet AC at U. What makes U the center of ω when BC is horizontal?"] [note="Symmetry gives AI ⟂ BC. Therefore UI ⟂ AI. Also ∠UIC = ∠ICB = ∠ICU since CI bisects angle C. Thus UI = UC and this is precisely the circle through C tangent to AI at I."]
@view diameter [layers=main,radii,-chord,-angles,-center,-result] [ask="The center U lies on AC, hence U = N. Call the other intersection of BC and ω E. Why is NE parallel to AB?"] [note="Use B = (−1,0), C = (1,0), A = (0,h), I = (0,r). Then N = (1−r/h,r) and symmetry of chord EC gives E = (1−2r/h,0). Hence N−E = (r/h)(1,h), parallel to AB."]
@view other [layers=main,radii,chord,-angles,-center,-result] [ask="Reflect E through N to F. Where does F lie, and what second collinearity would create a dilation?"] [note="F lies on ω and FE ∥ AB. We want A,D,F collinear so the two triangles with bases EF and BA can be compared from the common point of lines BC and AD."]
@view reim [layers=main,-radii,chord,angles,-center,-result] [ask="Use both circles to compare the directed angles EFD and BAD. What if F already equals D?"] [note="Modulo 180°, ∠EFD = ∠ECD = ∠BCD = ∠BAD. Since EF ∥ AB, FD ∥ AD and hence F lies on AD. If F = D, that conclusion holds directly without the angle calculation."]
@view center [layers=main,-radii,chord,-angles,center,-result] [ask="Why does the center T = AF ∩ BC exist at a finite point? Compare the heights of A and F."] [note="We have F = (1,2r) and the inradius is r = h/(1+√(1+h²)) by area over semiperimeter. Thus 0 < 2r < h. The two lines cross, and T is distinct from A and F."]
@view finish [layers=main,-radii,chord,-angles,center,result] [ask="Which endpoints correspond in the dilation about T? What happens to M?"] [note="The dilation taking A to F also takes B to E, since EF ∥ AB and TB is the line through E. Thus M maps to the midpoint of FE, namely N. It follows that MN passes through T, where AD and BC meet."]
# A circle tangent to an isosceles axis
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 2, problem 4.

# 2020 Team Selection Test, p. 15.

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 31/32)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
I = incenter(A, B, C)
ai = segment(A, I) [color=purple]
U = intersect(perp_bisector(C, I), perpendicular(I, line(A, I))) [hidden]
u = circle(U, I) [color=blue, label="ω"]
Q = intersect(line(A, C), u, other(C)) [label_angle=75]
D = intersect(w, u, other(C))
M = midpoint(A, B)
N = midpoint(C, Q)
T = intersect(line(A, D), line(B, C)) [label="T", color=teal, layers=center]
at = segment(A, T) [color=teal, layers=result]
mt = segment(M, T) [color=teal, layers=result]
ct = segment(C, T) [color=teal, layers=result]

ni = segment(N, I) [color=orange, layers=radii]
nc = segment(N, C) [color=orange, layers=radii]
ic = segment(I, C) [color=gray, layers=radii]

E = intersect(line(B, C), u, other(C)) [color=orange, layers=chord]
F = reflect(E, N) [color=orange, layers=chord]
ef = segment(E, F) [color=orange, width=2, layers=chord]

fd = segment(F, D) [color=blue, layers=angles]
cd = segment(C, D) [color=blue, layers=angles]
da = segment(D, A) [color=purple, layers=angles]

aft = segment(A, T) [color=purple, layers=center]
ct1 = segment(C, T) [color=purple, layers=center]

ab1 = segment(A, B) [color=orange, width=2, layers=result]
