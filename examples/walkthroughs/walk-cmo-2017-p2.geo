@version 2
@writeup "## CMO 2017 P2\n\nAs shown in the figure, in acute triangle $ABC$, $AB>AC$. Circles $O$ and $I$ are the circumcircle and incircle of $\\triangle ABC$, respectively. Circle $I$ is tangent to side $BC$ at $D$. Line $AO$ meets side $BC$ at $X$, and $AY$ is the altitude to side $BC$. The tangents to circle $O$ at $B$ and $C$ meet at $L$. The segment $PQ$ is a diameter of circle $O$ passing through $I$. Prove that $A,D,L$ are collinear if and only if $P,X,Y,Q$ are concyclic.\n"
@title "CMO 2017 P2 · Give two conditions the same scalar test"
@layer picture [visible=true]
@layer target [visible=true]
@layer diam [visible=false]
@layer pole [visible=false]
@layer contact [visible=false]
@layer chord [visible=false]
@layer baseLine [visible=false]
@view look [layers=main,picture,target,-diam,-pole,-contact,-chord,-baseLine] [ask="This drawing satisfies both conditions. How can we test an equivalence without assuming either one?"] [note="Work with an arbitrary acute triangle and find the same necessary and sufficient equation twice. Set B = (−1,0), C = (1,0), A = (u,v) with v > 0, and O = (0,o). Acuteness and AB > AC give 0 < u < 1 and o > 0."]
@view intercept [layers=main,picture,-target,-diam,pole,-contact,-chord,-baseLine] [ask="What is the horizontal intercept of LA? The tangent intersection is especially simple with these axes."] [note="The tangent at C gives L = (0,−1/o). From the circle, u²+v² = 1+2ov. Write t = 1+ov. Similar triangles or interpolation give the intercept u/t."]
@view sides [layers=main,picture,-target,-diam,-pole,contact,-chord,-baseLine] [ask="Let AB = s+d and AC = s−d. Interpret s and d geometrically. Which one is the abscissa of D?"] [note="Subtract the two squared lengths to get u = sd. Tangent lengths give BD = 1+d, CD = 1−d, so D = (d,0). Here d > 0 and s > 1. Thus A,D,L are collinear exactly when t = s."]
@view centre [layers=main,-picture,-target,diam,-pole,-contact,chord,-baseLine] [ask="A circle through the endpoints of a diameter PQ can have a different centre N. What must ON be perpendicular to?"] [note="It must be perpendicular to OI since O is the midpoint of PQ. Also its power at O must be −R² = −1−o². Conversely those two facts force both P and Q onto the circle by symmetry and power."]
@view choose [layers=main,-picture,-target,diam,-pole,-contact,chord,baseLine] [ask="Now prescribe a circle through X and Y with that power at O. Write X = (x,0). Where is its centre?"] [note="A circle through X and Y has equation ξ²+η²−(x+u)ξ−2nη+xu = 0. Setting its power at O to −1−o² gives 2o(n−o) = 1+xu. Its centre N is ((x+u)/2,n). This is the unique candidate."]
@view simplify [layers=main,picture,-target,-diam,pole,-contact,chord,-baseLine] [ask="Use x = −ou/(v−o). Which common factor drops out of (x+u, (1+xu)/o)?"] [note="We get x+u = u(v−2o)/(v−o) and 1+xu = (1+ov)(v−2o)/(v−o) since u²+v² = 1+2ov. Also v(v−2o) = 1−u² > 0. Thus ON is parallel to (u,t/o), precisely the direction LA."]
@view reduce [layers=main,picture,-target,diam,pole,-contact,-chord,-baseLine] [ask="We have reduced cyclicity to OI ⟂ LA. Express this using the inradius r. Can we remove all heights?"] [note="I = (d,r), so the dot product condition is duo+(r−o)t = 0. Multiply by v. The area formula gives r = v/(1+s). Adding the squared sides gives 2t = s²+d² and hence v² = (s²−1)(1−d²)."]
@view factor [layers=main,picture,-target,diam,pole,contact,-chord,-baseLine] [ask="Substitute u = sd, ov = t−1 and rv = (s−1)(1−d²). Which linear factor must appear?"] [note="The expression becomes sd²(t−1) + [(s−1)(1−d²)−(t−1)]t = (d²−t)(t−s). As t−d² = (s²−d²)/2 > 0, cyclicity holds exactly when t = s."]
@view close [layers=main,picture,target,diam,-pole,-contact,-chord,-baseLine] [ask="Why did the argument prove both directions? What was special about choosing P and Q on a diameter?"] [note="Both statements were converted by reversible steps to t = s. The diameter supplied a known midpoint and a prescribed power, turning four points on a circle into one perpendicularity. The pictured triangle was selected to satisfy that equation."]
# A diameter through the incenter and two tangents
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=59
# 32nd CMO, held in 2016. English translation from Chinese.

# This instance satisfies both conditions of the equivalence.
A = (2.35, 3.5)
B = (-3.7, -2.4)
b = 6
c = dist(A, B)
a = (b*b + c*c)/(b + c)
C = intersect(circle(A, b), circle(B, a), same_side(rotate(B, A, 90), line(A, B)))
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=225, label_dist=12]
I = incenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
u = incircle(A, B, C) [color=teal, layers=picture]
D = foot(I, B, C) [color=teal, label_angle=135, label_dist=7]
X = intersect(line(A, O), line(B, C))
Y = foot(A, B, C) [label_angle=240]
L = intersect(tangent(B, ω), tangent(C, ω))
P = intersect(line(O, I), ω, near(I))
Q = reflect(P, O)
ax = segment(A, X) [color=gray]
ay = segment(A, Y) [color=gray]
h = mark_right(A, Y, C) [color=gray]
lb = segment(L, B)
lc = segment(L, C)
pq = segment(P, Q) [color=blue, width=1.6]
al = segment(A, L) [color=purple, layers=target]
k = circumcircle(P, X, Y) [color=purple, dash=dashed, layers=target]

oi = segment(O, I) [color=orange, width=3, layers=diam]
ip = line(P, Q) [color=blue, dash=dashed, layers=diam]

ol = segment(O, L) [color=orange, layers=pole]
oc = segment(O, C) [color=orange, layers=pole]
la = segment(L, A) [color=purple, width=2, layers=pole]

id1 = segment(I, D) [color=teal, width=2, layers=contact]
bd = segment(B, D) [color=orange, width=2, layers=contact]
dc = segment(D, C) [color=teal, width=2, layers=contact]

N = center(k) [color=purple, layers=chord]
on1 = segment(O, N) [color=orange, width=2, layers=chord]
np = segment(N, P) [color=purple, layers=chord]
nq = segment(N, Q) [color=purple, layers=chord]

ny = segment(N, Y) [color=purple, layers=baseLine]
nx = segment(N, X) [color=purple, layers=baseLine]
xy = segment(X, Y) [color=orange, width=2, layers=baseLine]

claim collinear(A, D, L)
claim PXYQ cyclic
claim perpendicular(line(O, I), line(A, L))
claim parallel(line(O, N), line(A, L))
