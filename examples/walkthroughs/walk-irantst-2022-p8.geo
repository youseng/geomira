@version 2
@writeup "## Iran TST 2022 P8\n\nIn triangle $ABC$, with $AB<AC$, $I$ is the incenter, $E$ is the intersection of $A$-excircle, and $BC$. Point $F$ lies on the external angle bisector of $\\angle BAC$ such that $E$ and $F$ lies on the same side of the line $AI$ and $\\angle AIF=\\angle AEB$. Point $Q$ lies on $BC$ such that $\\angle AIQ=90^\\circ$. Circle $\\omega_b$ is tangent to $FQ$ and $AB$ at $B$, circle $\\omega_c$ is tangent to $FQ$ and $AC$ at $C$ and both circles are passing through the inside of triangle $ABC$. If $M$ is the midpoint of the arc $BC$, which does not contain $A$, prove that $M$ lies on the radical axis of $\\omega_b$ and $\\omega_c$.\n"
@title "Iran TST 2022 P8 · Compare tangent radii before powers"
@layer feet [visible=false]
@layer ex [visible=false]
@layer triangle1 [visible=false]
@layer normal [visible=false]
@layer centers [visible=false]
@layer result [visible=false]
@view start [layers=main,-feet,-ex,-triangle1,-normal,-centers,-result] [ask="Since MB = MC and M lies on the internal bisector at A, how would equal radii of ω_b and ω_c settle the problem?"] [note="For a circle tangent to AB at B and entering the triangle, its center is B plus r times the inward unit normal. Its power at M equals MB²−2r dist(M,AB). The analogous formula at C has the same distance and the same first term. It suffices to find the two radii."]
@view axes [layers=main,feet,-ex,-triangle1,-normal,-centers,-result] [ask="Take A as origin and AI as the positive horizontal axis. Put c = cos(A/2), s = sin(A/2). How should we write B and C?"] [note="Let m = AB = u−v, n = AC = u+v with v > 0. Use B = m(c,−s), C = n(c,s). Then C−B = 2(vc,us). Put w = BC/2, so w² = v²c²+u²s². The tangent length from A is u−w, hence I = (i,0) with i = (u−w)/c."]
@view contact [layers=main,-feet,ex,-triangle1,-normal,-centers,-result] [ask="The excircle contact has BE = w+v. Find E from the midpoint of BC, then compute tan ∠AEB."] [note="The midpoint is (uc,vs) and E = (uc,vs)+(v/w)(vc,us). The determinant of E and (vc,us) equals cs(u²−v²), and their dot product is v(u+w). Their ratio is si/v since (u−w)(u+w) = c²(u²−v²). The positive dot product confirms the angle is acute."]
@view slope [layers=main,-feet,-ex,triangle1,-normal,-centers,-result] [ask="Thus F = (0,i²s/v). Find Q by putting x = i on BC. What makes the slope of FQ especially simple?"] [note="F has positive height by the side condition. Q has ordinate vs+us(i−uc)/(vc) = −isw/(vc). Subtract the height of F and divide by i. Because w+ic = u, the slope is −us/(vc), the negative of the slope of BC."]
@view line [layers=main,-feet,-ex,-triangle1,normal,-centers,-result] [ask="The unit normal j = (us,vc)/w puts FQ in the form j·X = d with d = sci²/w. Express the signed distance of B."] [note="Direct substitution gives j·B−d = sc(m²−i²)/w. Now c²(m²−i²) = c²(u−v)²−(u−w)² = 2u(w−us²−vc²). Thus j·B−d = (2us/c)(1−j·e), where e = (s,c) is the inward normal to AB. This is positive since j and e are distinct unit vectors."]
@view radius [layers=main,-feet,-ex,-triangle1,normal,centers,-result] [ask="The center is U = B+re. Why must j·U−d be +r, and what is r? Repeat with C."] [note="The signed distance is greater than −r because j·B−d > 0 and j·e ≥ −1. Tangency makes it +r. Hence r(1−j·e) = j·B−d and r = 2us/c. For C replace m by n and e by (s,−c). The expansion becomes c²(n²−i²) = 2u(w−us²+vc²), so the identical cancellation gives the same radius."]
@view finish [layers=main,feet,-ex,-triangle1,-normal,centers,result] [ask="How does the condition AB < AC enter the argument, and why do the powers now agree?"] [note="It made v positive and fixed the sign for F. Equal radii, equal chords MB and MC, and the equal inward distances from M give equal powers. Thus M lies on the radical axis."]
# Two tangent circles and the midpoint of an arc
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# 2022 Team Selection Test, p. 14.

B = (-4, 0) [label_angle=160, label_dist=7]
C = (4, 0) [label_angle=290, label_dist=9]
A = (-1.75, 5.5)
abc = polygon(A, B, C)

I = incenter(A, B, C) [label_angle=250, label_dist=5]
J = excenter(A, B, C) [color=teal, layers=ex]
E = foot(J, line(B, C)) [label_angle=270, label_dist=8]
v = circle(J, E) [color=gray, dash=dashed, layers=ex]
ai = segment(A, I) [color=gray]
ae = segment(A, E) [color=gray]
H = rotate(A, I, -angle(A, E, B)) [hidden]
F = intersect(ext_bisector(B, A, C), line(I, H))
af = segment(A, F)
fi = segment(F, I) [color=gray]
Q = intersect(line(B, C), perpendicular(I, line(A, I)))
qb = segment(Q, B)
iq = segment(I, Q) [color=gray]
fq = segment(F, Q) [color=purple]
K = intersect(line(F, Q), line(A, B)) [hidden]
L = intersect(line(F, Q), line(A, C)) [hidden]
U = intersect(perpendicular(B, line(A, B)), ext_bisector(A, K, F)) [color=blue, layers=centers]
V = intersect(perpendicular(C, line(A, C)), bisector(A, L, F)) [color=teal, layers=centers]
w_b = circle(U, B) [color=blue, label="ω_b"]
w_c = circle(V, C) [color=teal, label="ω_c", label_angle=20, label_dist=9]
w = circumcircle(A, B, C) [color=gray]
M = intersect(w, perp_bisector(B, C), opposite_side(A, line(B, C))) [label_angle=220, label_dist=11]
axis = radical_axis(w_b, w_c) [color=purple, dash=dashed, layers=result]

D = foot(M, line(A, B)) [color=blue, label_angle=315, label_dist=9, layers=feet]
G = foot(M, line(A, C)) [color=teal, label_angle=90, label_dist=9, layers=feet]
md = segment(M, D) [color=blue, layers=feet]
mg = segment(M, G) [color=teal, layers=feet]
am = segment(A, M) [color=orange, layers=feet]

N = midpoint(B, C) [color=orange, label="", layers=ex]
ne = segment(N, E) [color=orange, width=2, layers=ex]
je = segment(J, E) [color=teal, layers=ex]

aif = polygon(A, I, F) [color=orange, layers=triangle1]
iq1 = segment(I, Q) [color=orange, width=2, layers=triangle1]

line1 = line(F, Q) [color=purple, dash=dashed, layers=normal]
bi = segment(B, foot(B, line(F, Q))) [color=blue, layers=normal]
ci = segment(C, foot(C, line(F, Q))) [color=teal, layers=normal]

bu = segment(B, U) [color=blue, width=2, layers=centers]
cv = segment(C, V) [color=teal, width=2, layers=centers]
u1 = segment(U, foot(U, line(F, Q))) [color=blue, layers=centers]
v1 = segment(V, foot(V, line(F, Q))) [color=teal, layers=centers]
