@version 2
@writeup "## RMM 2025 P5\n\nLet $ABC$ be an acute triangle with $AB< AC$, and let $H$ and $O$ be its orthocentre and circumcentre, respectively. Let $\\Gamma$ be the circumcircle of triangle $BOC$. Circle $\\Gamma$ intersects line $AO$ at points $O$ and $A^{\\prime}$, and $\\Gamma$ intersects the circle of radius $AO$ with centre $A$ at points $O$ and $F$. Prove that the circle which has diameter $AA^{\\prime}$, the circumcircle of triangle $AFH$ and $\\Gamma$ pass through a common point.\n"
@title "RMM 2025 P5 · Invert the diameter and the orthocentre"
@layer original [visible=true]
@layer image [visible=false]
@layer centre [visible=false]
@layer mirror [visible=false]
@layer height [visible=false]
@layer inverse [visible=false]
@layer join [visible=false]
@layer goal [visible=false]
@view read [layers=main,original,-image,-centre,-mirror,-height,-inverse,-join,-goal] [ask="Invert about A with radius R = AO. Which points stay fixed? What do the two circles through A become?"] [note="O and F stay fixed. Write a star for an image. The diameter circle becomes the line through A′* perpendicular to AO, and (AFH) becomes FH*. Since A is outside Γ, its image Γ* is a circle through O,F and A′*. We need a point on both lines and this circle."]
@view diameter [layers=main,-original,image,-centre,-mirror,-height,-inverse,-join,-goal] [viewport=0,2.45,28] [frame=370,420] [ask="Take T* opposite O on Γ*. Why does T* lie on the perpendicular through A′*? Which other right angle comes for free?"] [note="Both A′* and F lie on the circle of diameter OT*. The first gives T*A′* perpendicular to AO, since A′* lies on AO. The second puts T* on the perpendicular through F to OF. It remains to place H* on that perpendicular."]
@view mirror [layers=main,original,-image,centre,mirror,-height,-inverse,-join,-goal] [ask="Reflect O in A to get D. Since OD is a diameter of the grey circle, FD ⟂ FO. Which line through A is parallel to FD?"] [note="Let S be the centre of Γ. The two circles with centres S and A have common chord OF, so AS is perpendicular to OF. Hence FD is parallel to AS. We want H* on FD."]
@view height [layers=main,original,-image,centre,-mirror,height,-inverse,-join,-goal] [ask="Let N be the midpoint of BC. How do AH and ON compare as directed vectors? Can you express OS using R and ON?"] [note="With O as vector origin the orthocentre is A+B+C, since B+C is perpendicular to BC and cyclically. Thus AH as a vector equals 2ON. Since SB=SO, expanding |B−S|²=|S|² gives 2S·B=R². The vector S is along ON, so it points towards N and 2OS·ON=R² in lengths."]
@view parallel [layers=main,original,-image,centre,mirror,-height,inverse,-join,-goal] [ask="Now AH·OS=R² and AH points along OS. Why is DH* parallel to AS?"] [note="Inversion gives AH*=OS as vectors. Also D=2A−O, so H*−D=A+(S−O)−(2A−O)=S−A. Thus H* belongs to the line through D parallel to AS, namely DF."]
@view meet [layers=main,-original,image,-centre,-mirror,-height,inverse,join,-goal] [viewport=0,2.45,28] [frame=370,420] [ask="The perpendicular to FO at F contains both H* and T*. What happens to this common point T* when we invert again?"] [note="It lies on Γ*, on the line through A′* perpendicular to AO, and on FH*. Its inverse T therefore belongs to Γ, the diameter circle of AA′ and (AFH), as required. If T*=F, that point already lies on FH*. This proof presumes the named circles are defined, as in the statement."]
@view finish [layers=main,original,-image,-centre,-mirror,-height,-inverse,-join,goal] [ask="Why was the radius AO particularly helpful? Check which two unrelated products became R²."] [note="The given circle makes AO·AO=AF·AF=R², fixing both shared points. The orthocentre relation gives AH·OS=R², turning a length calculation into a translate of OS. Also A is outside Γ because the acute triangle places O between A’s level and BC, while S is opposite A from O."]
# A diameter circle and two circumcircles

A = (-3.1, 6.3)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C) [label_angle=300, label_dist=14]
O = circumcenter(A, B, C) [label_angle=75, label_dist=20]
Γ = circumcircle(B, O, C) [color=blue, label="Γ", layers=original]
l = line(A, O) [color=gray]
A' = intersect(Γ, l, other(O)) [layers=original]
u = circle(A, O) [color=gray, dash=dashed, layers=original]
F = intersect(Γ, u, other(O)) [label_angle=170, label_dist=15]
M = midpoint(A, A') [hidden]
v = diameter_circle(A, A') [color=teal, layers=goal]
w = circumcircle(A, F, H) [color=purple, layers=goal]

inv = inversion(u) [layers=image]
J = apply(inv, A') [label="A′*", color=teal, label_angle=75, label_dist=20, layers=image]
img = circumcircle(O, F, J) [color=blue, layers=image]
U = reflect(O, center(img)) [label="T*", color=orange, label_angle=150, label_dist=14, layers=image]
oj = segment(O, U) [color=orange, layers=image]
line1 = perp(J, l) [color=teal, layers=image]
fo = segment(F, O) [color=blue, layers=image]
fu = segment(F, U) [color=purple, layers=image]
claim on(U, line1)

S = center(Γ) [color=blue, layers=centre]

D = reflect(O, A) [color=orange, layers=mirror]
df = line(D, F) [color=purple, layers=mirror]
as0 = segment(A, S) [color=teal, layers=mirror]
of0 = segment(O, F) [color=blue, layers=mirror]
claim parallel(df, as0)

N = midpoint(B, C) [layers=height]
os = segment(O, S) [color=blue, layers=height]
sb = segment(S, B) [color=blue, layers=height]
ah = segment(A, H) [color=orange, layers=height]
ob = segment(O, B) [color=teal, layers=height]

W = apply(inv, H) [label="H*", color=purple, layers=inverse]
aw = segment(A, W) [color=orange, layers=inverse]
claim on(W, df)
claim dist(A, W) = dist(O, S)

fh = line(F, W) [color=purple, layers=join]
claim on(U, fh)

T = apply(inv, U) [color=orange, layers=goal]
claim on(T, v)
claim on(T, w)
claim on(T, Γ)
