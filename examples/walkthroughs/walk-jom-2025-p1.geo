@version 2
@writeup "## JOM 2025 P1\n\nLet $ABC$ be a triangle with $AB<AC$ and with its incircle touching the sides $AB$ and $BC$ at $M$ and $J$ respectively. A point $D$ lies on the extension of $AB$ beyond $B$ such that $AD=AC$. Let $O$ be the midpoint of $CD$. Prove that the points $J$, $O$, $M$ are collinear.\n"
@title "JOM 2025 P1 · Compare two triangles at a contact point"
@layer contact [visible=false]
@layer middle [visible=false]
@layer compare [visible=false]
@layer target [visible=false]
@view start [layers=main,-contact,-middle,-compare,-target] [ask="What lengths become equal if we mark the missing incircle contact on AC? Which of those lengths will cancel in AC−AB?"] [note="Call the contact T. Equal tangents give AT=AM, CT=CJ and BM=BJ. Since A,B,D occur in order with AD=AC, we can write BD=AC−AB."]
@view lengths [layers=main,contact,-middle,-compare,-target] [ask="Using AT=AM, CT=CJ and BM=BJ, how can you write BD using only BC and BJ?"] [note="BD=(AT+TC)−(AM+MB)=CJ−BJ=BC−2BJ. The difference is positive, so J lies on the B side of the midpoint of BC."]
@view midpoint [layers=main,contact,middle,-compare,-target] [ask="Let H bisect BC. Why is JH=BD/2? What segment of triangle BCD has this same length?"] [note="JH=BC/2−BJ=BD/2. Since O bisects CD, HO is a midsegment of triangle BCD, giving HO=BD/2 and HO ∥ BD. Thus JH=HO."]
@view scale [layers=main,-contact,middle,compare,-target] [ask="We have BJ=BM and HJ=HO. What happens to M under the dilation centred at J sending B to H?"] [note="B and H are on opposite rays from J. The dilation has ratio −JH/JB. It sends vector BM to a vector from H of length JH pointing opposite BA. The midsegment HO has exactly this length and direction, so M goes to O."]
@view finish [layers=main,-contact,middle,-compare,target] [ask="The dilation sends M to O. Why does this imply collinearity, and which point lies in the middle?"] [note="A dilation keeps every line through its centre fixed as a line. Its negative ratio puts M and O on opposite rays from J, so M,J,O lie on one line with J in the middle."]
@view check [layers=main,-contact,-middle,compare,target] [ask="Where did the strict inequality AB<AC matter? What would collapse if AB=AC?"] [note="It ensures BD>0, hence B,J,H occur in that order and the dilation has nonzero ratio. If AB=AC then D=B, J=H and O=H. The segment HO would have length zero."]
# Two incircle contacts and a midpoint
# Source: https://artofproblemsolving.com/community/c6h3487818p33838038

A = (-3, 5)
B = (-4, 0)
C = (4, 0)
bc = segment(B, C)
w = incircle(A, B, C) [color=teal]
I = center(w) [hidden]
M = foot(I, A, B) [label_angle=195, label_dist=9]
J = foot(I, B, C)
assume AB < AC
D = intersect(ray(A, B), circle(A, C), along(+))
ad = segment(A, D) [color=blue]
ac = segment(A, C) [color=blue]
u = mark_segment(A, D) [color=blue]
v = mark_segment(A, C) [color=blue]
cd = segment(C, D)
O = midpoint(C, D) [label_angle=250, label_dist=8]
c = mark_segment(C, O, 2) [color=gray]
d = mark_segment(D, O, 2) [color=gray]
mo = segment(M, O) [color=purple, layers=target]

T = foot(I, A, C) [layers=contact]
at = mark_segment(A, T, 3) [color=orange, layers=contact]
am = mark_segment(A, M, 3) [color=orange, layers=contact]
ct = mark_segment(C, T, 2) [color=teal, layers=contact]
cj = mark_segment(C, J, 2) [color=teal, layers=contact]

H = midpoint(B, C) [layers=middle]
ho = segment(H, O) [color=orange, width=2, layers=middle]
jh = segment(J, H) [color=orange, width=2, layers=middle]

bm = segment(B, M) [color=purple, width=2, layers=compare]
bj = segment(B, J) [color=purple, width=2, layers=compare]
m1 = mark_segment(B, M) [color=purple, layers=compare]
m2 = mark_segment(B, J) [color=purple, layers=compare]

claim J, O, M collinear
