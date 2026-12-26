@version 2
@writeup "## ISL 2024 G5\n\nLet $ABC$ be a triangle with incentre $I$, and let $\\Omega$ be the circumcircle of triangle $BIC$. Let $K$ be a point in the interior of segment $BC$ such that $\\angle BAK<\\angle KAC$. The angle bisector of $\\angle BKA$ intersects $\\Omega$ at points $W$ and $X$ such that $A$ and $W$ lie on the same side of $BC$, and the angle bisector of $\\angle CKA$ intersects $\\Omega$ at points $Y$ and $Z$ such that $A$ and $Y$ lie on the same side of $BC$.\n\nProve that $\\angle WAY=\\angle ZAX$.\n"
@title "ISL 2024 G5 · Two bisectors and three circle centers"
@layer firstPair [visible=true]
@layer secondPair [visible=true]
@layer outer [visible=false]
@layer second [visible=false]
@layer links [visible=false]
@layer half [visible=false]
@layer other [visible=false]
@layer ends [visible=false]
@view step_1 [layers=main,firstPair,secondPair,-outer,-second,-links,-half,-other,-ends] [ask="Both chords pass through K. Extend AK to P on circle ABC. Which products at K must now agree?"] [note="K is inside both circles. Intersecting chords give KA·KP = KB·KC = KY·KZ = KW·KX. Thus each pair of chord endpoints lies on a new circle through A and P. We can develop the idea for Y and Z, then reuse it for W and X."]
@view step_2 [layers=main,firstPair,secondPair,outer,-second,-links,-half,-other,-ends] [ask="A, P, Y and Z are cyclic. Why is M, the center of Ω, itself on the circle through A, B and C?"] [note="Take the midpoint of arc BC opposite A. It lies on AI and is equidistant from B and C. At B the angle between the ray to this midpoint and BI is (∠A + ∠B)/2. This equals the exterior angle of AIB at I, so the midpoint is equally far from I and B. It must be M."]
@view step_3 [layers=main,-firstPair,secondPair,outer,second,-links,-half,-other,-ends] [ask="Let O and S be the centers of circles ABC and APYZ. Which three chords are perpendicular to OM, OS and MS?"] [note="Centers of intersecting circles lie on the perpendicular bisector of their common chord. Here OM ⟂ BC, OS ⟂ AP and MS ⟂ YZ. The bisector condition on YZ can therefore be read directly from triangle OMS."]
@view step_4 [layers=main,-firstPair,secondPair,outer,second,links,-half,-other,-ends] [ask="Since YZ bisects the angle between BC and AK, what does that say about triangle OMS?"] [note="Turning the three lines by a right angle preserves the bisector relation. MS makes equal angles with OM and OS. The two base angles at M and S must therefore agree, since they cannot be supplementary in a triangle. Thus OS = OM. As OM is the radius of circle ABC, S lies on that circle."]
@view step_5 [layers=main,-firstPair,secondPair,outer,second,links,half,-other,-ends] [ask="S lies on circle ABC. Take an arc midpoint N of YZ on circle APYZ. Why does AN also bisect the lines AP and AM?"] [note="N lies on MS because NY = NZ. Use directed angles modulo 180°. The central angle in circle APYZ gives 2∠PAN = ∠PSN = ∠PSM. On circle ABC the last angle is ∠PAM. This says AN is a bisector of lines AP and AM as well as of AY and AZ."]
@view step_6 [layers=main,firstPair,-secondPair,outer,-second,-links,-half,other,-ends] [ask="AY and AZ are symmetric about a bisector of AP and AM. Does the same argument work for AW and AX?"] [note="Yes. The second chord WX uses the other bisector of the lines BC and AK. Its perpendicular still makes equal angles with OM and the line from O to the center of APWX. That center is on circle ABC by the same isosceles triangle argument. Both pairs of lines are therefore exchanged by the same reflection, since the two perpendicular angle bisectors act identically on unoriented lines."]
@view step_7 [layers=main,firstPair,secondPair,outer,-second,-links,-half,-other,ends] [ask="Measure each ray at A by its signed angle t from AM. How can we rule out a supplementary angle when we switch back to rays?"] [note="Measure each ray at A by its signed angle t from AM. All four values are between −90° and 90° because A is outside Ω and M is its center. Write p for the value of AK. Each chord contains K internally, so its two values straddle p. Their sum is between p − 90° and p + 90°. Reflection makes each sum congruent to p modulo 180°, so both are exactly p."]
@view step_8 [layers=main,firstPair,secondPair,-outer,-second,-links,-half,-other,ends] [ask="We have t(W) + t(X) = t(Y) + t(Z). Which differences give the requested two angles?"] [note="Rearrange to t(Y) − t(W) = t(X) − t(Z). Both differences have magnitude less than 180°. Taking absolute values gives ∠WAY = ∠ZAX. The useful step was to convert an angle bisector into symmetry of the centers of three circles."]
# Four ends of two bisecting chords

A = (1, 4.6)
B = (-4, 0)
C = (4, 0) [label_angle=340, label_dist=8]
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=65, label_dist=6]
Ω = circumcircle(B, I, C) [color=blue, label="Ω"]
bc = segment(B, C)
K = on(bc, 3/8) [label_angle=285, label_dist=6]
s_1 = segment(A, K) [color=gray]
W = intersect(bisector(B, K, A), Ω, same_side(A, line(B, C))) [layers=firstPair]
X = intersect(bisector(B, K, A), Ω, other(W)) [layers=firstPair]
Y = intersect(bisector(C, K, A), Ω, same_side(A, line(B, C))) [layers=secondPair]
Z = intersect(bisector(C, K, A), Ω, other(Y)) [layers=secondPair]
s_2 = segment(W, X) [color=teal, layers=firstPair]
s_3 = segment(Y, Z) [color=teal, layers=secondPair]
s_4 = segment(A, W) [color=purple, layers=ends]
s_5 = segment(A, Y) [color=purple, layers=ends]
s_6 = segment(A, X) [color=purple, layers=ends]
s_7 = segment(A, Z) [color=purple, layers=ends]

outerRing = circumcircle(A, B, C) [color=gray, layers=outer]
M = circumcenter(B, I, C) [color=blue, layers=outer]
P = intersect(line(A, K), outerRing, other(A)) [color=orange, layers=outer]
am = segment(A, M) [color=blue, dash=dashed, layers=outer]
ap = segment(A, P) [color=orange, layers=outer]

O = circumcenter(A, B, C) [color=gray, label_angle=355, label_dist=8, layers=second,other]
S = circumcenter(A, P, Y) [color=orange, layers=second]
secondRing = circle(S, A) [color=orange, layers=second]

c_OM = segment(O, M) [color=purple, layers=links]
c_OS = segment(O, S) [color=purple, layers=links]
c_MS = segment(M, S) [color=purple, layers=links]

N = intersect(line(M, S), secondRing, opposite_side(A, line(Y, Z))) [color=purple, label_angle=340, label_dist=6, layers=half]
sn = segment(S, N) [color=purple, layers=half]
an = segment(A, N) [color=purple, layers=half]
sp = segment(S, P) [color=orange, layers=half]
ay = segment(A, Y) [color=teal, layers=half]
az = segment(A, Z) [color=teal, layers=half]

T = circumcenter(A, P, W) [color=teal, layers=other]
thirdRing = circle(T, A) [color=teal, layers=other]
ot = segment(circumcenter(A, B, C), T) [color=purple, layers=other]
tm = segment(T, M) [color=purple, layers=other]
aw = segment(A, W) [color=teal, layers=other]
ax = segment(A, X) [color=teal, layers=other]

m_WAY = mark_angle(W, A, Y) [color=orange, layers=ends]
m_ZAX = mark_angle(Z, A, X) [color=purple, layers=ends]
