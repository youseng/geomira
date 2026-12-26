@version 2
@writeup "## CMO 2015 P2\n\nAs shown in the figure, let $A,B,D,E,F,C$ be six points in this order on a circle, with $AB=AC$. Lines $AD$ and $BE$ meet at $P$, lines $AF$ and $CE$ at $R$, lines $BF$ and $CD$ at $Q$, lines $AD$ and $BF$ at $S$, and lines $AF$ and $CD$ at $T$. Point $K$ lies on segment $ST$ such that $\\angle SKQ=\\angle ACE$. Prove that\n\n$$\\frac{SK}{KT}=\\frac{PQ}{QR}.$$\n"
@title "CMO 2015 P2 · Read a ratio on a Pascal line"
@layer given [visible=true]
@layer beam [visible=true]
@layer parallelCue [visible=false]
@layer frameCue [visible=false]
@layer transversals [visible=false]
@layer guide [visible=false]
@layer other [visible=false]
@layer distanceCue [visible=false]
@view line [layers=main,given,beam,-parallelCue,-frameCue,-transversals,-guide,-other,-distanceCue] [ask="Before using the angle at K, draw the line joining P and R. Why is Q on it?"] [note="Try Pascal on the hexagon A,D,C,E,B,F in that order. Opposite sides give AD ∩ EB = P, DC ∩ BF = Q and CE ∩ FA = R. The right side is now an ordinary division ratio."]
@view second [layers=main,given,-beam,parallelCue,-frameCue,-transversals,-guide,-other,-distanceCue] [ask="Can another Pascal line suggest the direction of ST? Allow two consecutive vertices to coalesce."] [note="Take A,A,D,C,B,F. The tangent at A meets CB at infinity since AB = AC. The other intersections are S,T, so ST ∥ BC. We will obtain this again by calculation without needing the limiting version."]
@view frame [layers=main,-given,-beam,-parallelCue,frameCue,-transversals,-guide,-other,-distanceCue] [ask="Put A at the origin and take positive y down the symmetry axis. Scale to x²+y² = y. How can one number describe each ray AX?"] [note="Use t = x/y, so X(t) = (t,1)/(1+t²). Reflect the picture if necessary. The parameters for B,D,E,F,C are −b < d < e < f < b. Substitution shows that the chord with parameters u,v has equation (u+v)x + (1−uv)y = 1."]
@view level [layers=main,-given,-beam,-parallelCue,frameCue,transversals,-guide,-other,-distanceCue] [ask="Intersect x = dy with BF, and x = fy with CD. Which denominator appears twice?"] [note="In both cases it is 1+df+b(f−d). Thus S = (dh,h), T = (fh,h), where h is its reciprocal. Q lies on BF beyond S since the chord AD separates B from C and Q lies on CD. F is lower than S since (b−f)(f−d) > 0."]
@view angle [layers=main,given,-beam,-parallelCue,-frameCue,-transversals,guide,-other,-distanceCue] [ask="Now use ∠SKQ = ∠ACE. Which chord is parallel to KQ? Be careful about the direction of KS."] [note="KS points left and Q is below it. The tangent–chord theorem for AE gives the same angle between the leftward tangent at A and ray AE. Thus KQ ∥ AE, and its horizontal displacement per unit drop is e."]
@view firstRatio [layers=main,-given,-beam,-parallelCue,-frameCue,transversals,guide,-other,-distanceCue] [ask="Travel down from S, K and T to Q. Which three horizontal displacements per unit drop occur?"] [note="On BF, KQ and CD they are (1+bf)/(b−f), e and −(1−bd)/(b+d). Subtract and cancel the common drop. Writing U = 1−bd+(b+d)e and V = 1+bf−(b−f)e gives SK/KT = V(b+d)/[U(b−f)]."]
@view secondRatio [layers=main,-given,beam,-parallelCue,-frameCue,-transversals,-guide,other,-distanceCue] [ask="Where else do U and V occur? Find P = AD ∩ BE and R = AF ∩ CE by the same chord formula."] [note="P = (d,1)/U and R = (f,1)/V. Both denominators are positive since these are interior intersections. We need a linear function on PR vanishing at Q. Why can we just use the equation of CD?"]
@view height [layers=main,-given,beam,-parallelCue,-frameCue,-transversals,-guide,other,distanceCue] [ask="Take g(x,y) = (b+d)x+(1−bd)y−1. What do the signs of g(P) and g(R) tell you?"] [note="They are (b+d)(d−e)/U and (b−f)(e−d)/V. They have opposite signs and g(Q) = 0. By linear interpolation Q lies between P and R, with PQ/QR = −g(P)/g(R) = V(b+d)/[U(b−f)]."]
@view transfer [layers=main,given,beam,-parallelCue,-frameCue,-transversals,guide,-other,-distanceCue] [ask="What did the two ratios have in common? Which observation would still work with unequal chords AB and AC?"] [note="On ST we compared horizontal displacements at one fixed height. On PR we compared signed distances to CD. Pascal still gives collinearity without AB = AC. The parallel to the tangent at A is where that equality entered."]
# A ratio on two transversals of an inscribed hexagon
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=56
# 30th CMO, held in 2014. Day 1, Problem 2. English translation from Chinese.

O = (0, 0) [hidden]
γ = circle(O, 5) [color=blue]
A = on(γ, 90)
B = on(γ, 144)
C = reflect(B, line(A, O))
D = on(γ, 218)
E = on(γ, 257)
F = on(γ, 300)
ab = segment(A, B) [layers=given]
ac = segment(A, C) [layers=given]
ad = segment(A, D) [layers=given]
be = segment(B, E) [layers=given]
af = segment(A, F) [layers=given]
ce = segment(C, E) [layers=given]
bf = segment(B, F) [layers=given]
cd = segment(C, D) [layers=given]
P = intersect(ad, be) [color=teal, label_angle=180]
R = intersect(af, ce) [color=teal]
Q = intersect(bf, cd) [color=teal]
S = intersect(ad, bf)
T = intersect(af, cd)
st = segment(S, T) [color=purple, width=2]
g = rotate(parallel(Q, line(S, T)), Q, angle(A, C, E)) [hidden]
K = intersect(g, st) [color=purple]
qk = segment(Q, K) [color=purple, layers=given]
m = mark_angle(S, K, Q) [color=purple, layers=given]
n = mark_angle(A, C, E) [color=purple, layers=given]

pr = segment(P, R) [color=orange, width=2, layers=beam]

base = segment(B, C) [color=teal, width=2, layers=parallelCue]
tangentA = tangent(A, γ) [color=teal, dash=dashed, layers=parallelCue]

ao = line(A, O) [color=teal, dash=dashed, layers=frameCue]
tan = tangent(A, γ) [color=orange, layers=frameCue]
ea = segment(E, A) [color=orange, layers=frameCue]
bc = segment(B, C) [color=teal, layers=frameCue]

ad1 = segment(A, D) [color=blue, layers=transversals]
af1 = segment(A, F) [color=blue, layers=transversals]
bf1 = segment(B, F) [color=teal, layers=transversals]
dc1 = segment(D, C) [color=teal, layers=transversals]

ae = segment(A, E) [color=orange, width=2, layers=guide]
ta = tangent(A, γ) [color=orange, dash=dashed, layers=guide]
qk2 = segment(Q, K) [color=purple, width=2, layers=guide]

ad2 = segment(A, D) [color=blue, layers=other]
be2 = segment(B, E) [color=teal, layers=other]
af2 = segment(A, F) [color=blue, layers=other]
ec2 = segment(E, C) [color=teal, layers=other]

dc2 = line(D, C) [color=purple, layers=distanceCue]
hp = segment(P, foot(P, D, C)) [color=blue, width=2, layers=distanceCue]
hr = segment(R, foot(R, D, C)) [color=teal, width=2, layers=distanceCue]

claim SK·QR = KT·PQ
claim collinear(P, Q, R)
claim parallel(ST, BC)
claim parallel(QK, AE)
