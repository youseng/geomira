@version 2
@writeup "## ISL 2020 G6\n\nLet $I$ and $I_A$ be the incenter and the $A$-excenter of an acute-angled triangle $ABC$ with $AB<AC$. Let the incircle meet $BC$ at $D$. The line $AD$ meets $BI_A$ and $CI_A$ at $E$ and $F$, respectively.\n\nProve that the circumcircles of triangles $AID$ and $I_AEF$ are tangent to each other.\n"
@title "ISL 2020 G6 · Two diameters locate a point of contact"
@layer guide [visible=false]
@layer outer [visible=false]
@layer drop [visible=false]
@layer chord [visible=false]
@layer bridge [visible=false]
@layer tangent [visible=false]
@layer end [visible=false]
@view step_1 [layers=main,-guide,-outer,-drop,-chord,-bridge,-tangent,-end] [ask="Here J denotes I_A. Which circle through I and J comes from the internal and external bisectors at B and C?"] [note="At B, BI and BJ are perpendicular because they bisect supplementary angles. The same holds at C. Thus I,B,C,J lie on the circle with diameter IJ. It links the blue circle through I to the teal circle through J, making it a good place to seek the contact point."]
@view step_2 [layers=main,guide,-outer,-drop,-chord,-bridge,-tangent,-end] [ask="The auxiliary circle has diameter IJ. Can we find the other end L of the blue circle’s diameter through I?"] [note="Since ∠IDL = 90° for such a diameter and ID ⟂ BC, L must lie on BC. Since ∠IAL = 90°, draw the perpendicular to AI at A. This is the external bisector at A, and AB < AC makes its intersection L with BC finite and outside segment BC. The two right angles show IL is indeed a diameter of (AID)."]
@view step_3 [layers=main,guide,outer,-drop,-chord,-bridge,-tangent,-end] [ask="We now have diameters IL and IJ. Where do their circles meet besides I?"] [note="The point T must satisfy IT ⟂ TL and IT ⟂ TJ, so L,T,J lie on one line. Drop the perpendicular from I to LJ. Its foot T is on both circles by the two right angles. It is distinct from B,C,D because LJ meets BC only at L. The next goal is to connect T to E."]
@view step_4 [layers=main,guide,outer,drop,chord,-bridge,-tangent,-end] [ask="T belongs to (AID) and (IBCJ). Using directed angles, can you turn ∠TDE into ∠TBE?"] [note="Read angles modulo 180°. Since A,D,E are collinear, ∠TDE = ∠TDA = ∠TIA on the blue circle. Since A,I,J are collinear, this equals ∠TIJ = ∠TBJ = ∠TBE on the auxiliary circle. Therefore T,B,D,E are cyclic. This new circle lets us replace an angle involving T,E with one involving the base BC."]
@view step_5 [layers=main,guide,-outer,drop,-chord,bridge,-tangent,-end] [ask="T,B,D,E are cyclic. Split ∠JTE at TB. Which angle at F equals this sum?"] [note="We get ∠JTE = ∠JTB + ∠BTE = ∠JCB + ∠BDE, using first the diameter circle and then (TBDE). The directions CB and DB agree modulo 180°. The sum is therefore the angle from CJ to DE, namely ∠JFE. So T lies on the teal circle (JEF)."]
@view step_6 [layers=main,-guide,-outer,drop,-chord,bridge,tangent,-end] [ask="Let ℓ be the tangent to (JEF) at T. Why does the angle from TJ to ℓ equal ∠BDT?"] [note="By the tangent–chord theorem, the angle from TJ to ℓ is ∠JET. Because B,E,J are collinear, ∠JET = ∠BET = ∠BDT by cyclic TBDE. The last angle uses the base BC, whose perpendicular ID already belongs to the blue circle."]
@view step_7 [layers=main,-guide,-outer,drop,-chord,-bridge,tangent,end] [ask="Turn TJ and DB through a right angle to get TI and DI. Why is ℓ now also the blue tangent?"] [note="Modulo 180°, the angle from TI to ℓ is 90° + ∠BDT = ∠IDT. By the converse tangent–chord theorem, ℓ is tangent to (AID) at T. The two circles are distinct since their intersections with AD are A,D and E,F. They are therefore tangent at T. The diameter trick supplied both the point T and the final right-angle conversion."]
# The incircle contact and an excentre

A = (-3.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
I_A = excenter(A, B, C) [label="J"]
w = incircle(A, B, C) [color=gray]
D = foot(I, B, C) [label_angle=305, label_dist=10]
E = intersect(line(A, D), line(B, I_A))
F = intersect(line(A, D), line(C, I_A))
s_1 = segment(A, F) [color=gray]
s_2 = segment(B, I_A) [color=gray]
s_3 = segment(C, I_A) [color=gray]
s_4 = segment(I_A, F) [color=gray]
u = circumcircle(A, I, D) [color=blue]
v = circumcircle(I_A, E, F) [color=teal]

gamma = circumcircle(I, B, C) [color=purple, layers=guide]
ij = segment(I, I_A) [color=purple, layers=guide]
ib = segment(I, B) [color=purple, layers=guide]
ic = segment(I, C) [color=purple, layers=guide]

L = intersect(line(B, C), perpendicular(A, line(A, I))) [color=orange, layers=outer]
lc = segment(L, C) [color=gray, layers=outer]
il = segment(I, L) [color=blue, layers=outer]
ia = segment(I, A) [color=blue, layers=outer]
al = segment(A, L) [color=blue, layers=outer]
r_IAL = mark_right(I, A, L) [color=blue, layers=outer]

T = foot(I, L, I_A) [color=orange, layers=drop]
lj = segment(T, I_A) [color=orange, layers=drop]
it = segment(I, T) [color=orange, layers=drop]
r_ITL = mark_right(I, T, L) [color=orange, layers=drop]

c_TD = segment(T, D) [color=purple, layers=chord]
c_TB = segment(T, B) [color=purple, layers=chord]

bridgeRing = circumcircle(B, D, E) [color=orange, layers=bridge]
bt = segment(B, T) [color=orange, layers=bridge]
te = segment(T, E) [color=teal, layers=bridge]
tf = segment(T, F) [color=teal, layers=bridge]

t = tangent(T, v) [color=purple, layers=tangent]
x_TD = segment(T, D) [color=blue, layers=tangent]

c_ID = segment(I, D) [color=blue, layers=end]
r_IDB = mark_right(I, D, B) [color=blue, layers=end]
