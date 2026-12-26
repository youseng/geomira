@version 2
@writeup "## USAMO 2015 P2\n\nQuadrilateral $APBQ$ is inscribed in circle $\\omega$ with $\\angle P = \\angle Q = 90^\\circ$ and $AP = AQ < BP$. Let $X$ be a variable point on segment $\\overline{PQ}$. Line $AX$ meets $\\omega$ again at $S$ (other than $A$). Point $T$ lies on arc $AQB$ of $\\omega$ such that $\\overline{XT}$ is perpendicular to $\\overline{AX}$. Let $M$ denote the midpoint of chord $\\overline{ST}$. As $X$ varies on segment $\\overline{PQ}$, show that $M$ moves along a circle.\n"
@title "USAMO 2015 P2 · Find a circle from one dot product"
@layer center1 [visible=false]
@layer frame [visible=false]
@layer chord [visible=false]
@layer radius [visible=false]
@layer locate [visible=false]
@layer result [visible=false]
@view start [layers=main,-center1,-frame,-chord,-radius,-locate,-result] [ask="Let O be the center and H the foot of P on AB. With A as origin, which dot product stays constant as X moves?"] [note="The right angles give AB as a diameter, so O bisects AB. The two equal distances AP,AQ place A on the perpendicular bisector of PQ, which also contains O. Hence PQ ⟂ AB and X·B = AH·AB is fixed."]
@view slide [layers=main,center1,frame,-chord,-radius,-locate,-result] [ask="Can we replace B by S in X·B? Use the right angle coming from the diameter AB."] [note="Since S belongs to the diameter circle, S·(S−B) = 0. Vector X is parallel to S because A,X,S are collinear. Therefore X·S = X·B."]
@view orthogonal [layers=main,center1,frame,chord,-radius,-locate,-result] [ask="Now XT ⟂ AX. What does that say about the dot product S·T?"] [note="We have (T−X)·S = 0, so S·T = X·S = X·B = AH·AB. We have a constant that involves both ends of the moving chord."]
@view middle [layers=main,center1,-frame,-chord,radius,-locate,-result] [ask="Use OM ⟂ ST to show (M−O)·M = (M−O)·S. How does the constant S·T enter?"] [note="The vector M−S is parallel to ST. Now M = (S+T)/2 and O = B/2. Thus (M−O)·S = (|S|²+S·T−B·S)/2 = S·T/2 by the diameter identity. This computation still holds when M = O."]
@view complete [layers=main,center1,-frame,-chord,radius,locate,-result] [ask="So |M|²−O·M = AH·AB/2. Which point U becomes the center when you complete the square?"] [note="Take U halfway from A to O. Adding |O|²/4 gives |M−U|² = AU²+AH·AB/2. Both terms are fixed and their sum is positive. This is the required circle."]
@view finish [layers=main,center1,frame,-chord,-radius,locate,result] [ask="Did choosing T on the specified arc affect the circle equation?"] [note="Only XT ⟂ AX entered the dot product, and both S,T are on the original circle. The calculation applies to every allowed T. It proves that the locus lies on the displayed circle without requiring the entire circle to be traversed."]
# A moving perpendicular and the midpoint of a chord
# Source: https://web.evanchen.cc/exams/USAMO-2015-notes.pdf#page=2

A = (-4, 0)
B = (4, 0)
ω = diameter_circle(A, B) [color=blue, label="ω"]
P = on(ω, 137)
Q = reflect(P, line(A, B))
q = polygon(A, P, B, Q)
pq = segment(P, Q) [color=gray]
X = on(pq, 7/20)
S = intersect(line(A, X), ω, other(A))
T = intersect(perp(X, line(A, X)), ω, same_side(Q, line(A, B)))
ax = segment(A, S) [color=teal]
xt = segment(X, T) [color=teal]
st = segment(S, T) [color=purple]
M = midpoint(S, T)
a = mark_right(A, P, B)
b = mark_right(A, Q, B)
c = mark_right(A, X, T)
# Slide X along PQ to follow M.

O = midpoint(A, B) [color=teal, layers=center1]

H = foot(P, A, B) [color=orange, layers=frame]
ab = segment(A, B) [color=orange, layers=frame]
right = mark_right(P, H, B) [color=orange, layers=frame]

bs = segment(B, S) [color=orange, layers=chord]
r = mark_right(A, S, B) [color=orange, layers=chord]

om = segment(O, M) [color=teal, layers=radius]
os = segment(O, S) [color=orange, layers=radius]
ot1 = segment(O, T) [color=orange, layers=radius]

U = midpoint(A, O) [color=purple, layers=locate]
um = segment(U, M) [color=purple, layers=locate]
au = segment(A, U) [color=purple, layers=locate]

target = circle(U, sqrt(dist(A,U)*dist(A,U)+dist(A,H)*dist(A,B)/2)) [color=purple, layers=result]
