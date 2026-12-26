@version 2
@writeup "## Iran TST 2016 P7\n\nLet $ABC$ be an acute triangle and let $M$ be the midpoint of $AC$. A circle $\\omega$ passing through $B$ and $M$ meets the sides $AB$ and $BC$ at points $P$ and $Q$ respectively. Let $T$ be the point such that $BPTQ$ is a parallelogram. Suppose that $T$ lies on the circumcircle of $ABC$. Determine all possible values of $\\frac{BT}{BM}$.\n"
@title "Iran TST 2016 P7 · Read two circles as dot products"
@layer large [visible=false]
@layer small [visible=false]
@layer lengths [visible=false]
@layer demo [visible=false]
@layer both [visible=false]
@layer mainFig [visible=true]
@view read [layers=main,-large,-small,-lengths,-demo,-both,mainFig] [ask="Place B at the origin. Write A=a, C=c, P=ua and Q=vc. What are the vectors for T and M?"] [note="The parallelogram gives T=ua+vc. The midpoint is M=(a+c)/2. The two circles both pass through the origin, which suggests using their centre vectors."]
@view first [layers=main,large,-small,-lengths,-demo,-both,mainFig] [ask="If O is the centre of (ABC), any point Z on it satisfies |Z|²=2O·Z. What does this give at T?"] [note="Expand |Z−O|²=|O|² to obtain the formula. Then |T|²=2O·(ua+vc)=u|a|²+v|c|² by the same formula at A,C."]
@view other [layers=main,-large,small,-lengths,-demo,-both,mainFig] [ask="Call the centre of ω U. How do P,Q on ω tell you 2U·a and 2U·c?"] [note="Substituting P=ua gives u²|a|²=2uU·a. Thus 2U·a=u|a|² and likewise 2U·c=v|c|². The side factors are nonzero since the intersections differ from B."]
@view ratio [layers=main,large,small,lengths,-demo,-both,mainFig] [ask="Apply the second circle equation at M. Which expression from the first circle reappears?"] [note="We obtain |M|²=2U·M=(u|a|²+v|c|²)/2=|T|²/2. Therefore BT/BM=√2 is the only possible value. We still need to show that it occurs."]
@view example [layers=main,-large,-small,-lengths,demo,-both,-mainFig] [ask="Try |a|=|c|=1 and u=v=1/√2. What cosine of ∠ABC places T on the first circle?"] [note="Here |T|²=1+a·c. The required value u+v=√2 gives a·c=√2−1. This defines an acute isosceles triangle. The displayed example scales these lengths by six."]
@view check [layers=main,-large,-small,-lengths,demo,both,-mainFig] [ask="Why does the same example also place M on the circle through B,P,Q?"] [note="At T the equation of (ABC) holds by construction. For the centre U of (BPQ), 2U·M=(u+v)/2=1/√2 and |M|²=(1+a·c)/2=1/√2 in unit lengths. Thus all hypotheses are realised."]
# A cyclic point completing a parallelogram
# Source: https://artofproblemsolving.com/community/c6h1268843p6622159

# Test 2, day 1, problem 1.

B = (-4, 0) [layers=mainFig]
C = (4, 0) [layers=mainFig]
A = (2.625, 11.625) [layers=mainFig]
abc = polygon(A, B, C) [layers=mainFig]

M = midpoint(A, C) [layers=mainFig]
w = circumcircle(A, B, C) [color=gray, layers=mainFig]
T = intersect(w, circle(B, rotate(B, M, 90)), near(C)) [layers=mainFig]
P = intersect(parallel(T, line(B, C)), segment(A, B)) [label_angle=110, label_dist=11, layers=mainFig]
Q = intersect(parallel(T, line(B, A)), segment(B, C)) [layers=mainFig]
u = circumcircle(B, P, Q) [color=blue, label="ω", layers=mainFig]
pt = segment(P, T) [color=teal, layers=mainFig]
qt = segment(Q, T) [color=teal, layers=mainFig]
bt = segment(B, T) [color=purple, layers=lengths]
bm = segment(B, M) [color=purple, layers=lengths]

V0 = (3, 5) [hidden]

O = center(w) [color=orange, layers=large]
ob = segment(O, B) [color=orange, layers=large]
ot = segment(O, T) [color=orange, layers=large]
claim OB = OT

U = center(u) [color=blue, layers=small]
ub = segment(U, B) [color=blue, layers=small]
um = segment(U, M) [color=blue, layers=small]
claim UB = UM

A0 = (6, 0) [label="A", layers=demo]
B0 = (0, 0) [label="B", layers=demo]
C0 = intersect(perp(divide(B0, A0, sqrt(2)-1), line(B0, A0)), circle(B0, A0), near(V0)) [label="C", layers=demo]
P0 = divide(B0, A0, 1/sqrt(2)) [label="P", layers=demo]
Q0 = divide(B0, C0, 1/sqrt(2)) [label="Q", layers=demo]
T0 = translate(P0, B0, Q0) [label="T", layers=demo]
M0 = midpoint(A0, C0) [label="M", layers=demo]
tri0 = polygon(A0, B0, C0) [layers=demo]
pt0 = segment(P0, T0) [color=teal, layers=demo]
qt0 = segment(Q0, T0) [color=teal, layers=demo]
w0 = circumcircle(A0, B0, C0) [color=gray, layers=demo]
claim on(T0, w0)

u0 = circumcircle(B0, P0, Q0) [color=blue, layers=both]
bm0 = segment(B0, T0) [color=purple, layers=both]
claim on(M0, u0)
