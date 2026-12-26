@version 2
@writeup "## USA TSTST 2019 P9\n\nLet $ABC$ be a triangle with incenter $I$. Points $K$ and $L$ are chosen on segment $BC$ such that the incircles of $\\triangle ABK$ and $\\triangle ABL$ are tangent at $P$, and the incircles of $\\triangle ACK$ and $\\triangle ACL$ are tangent at $Q$. Prove that $IP=IQ$.\n"
@title "USA TSTST 2019 P9 · Pair the ratios of four incentres"
@layer given [visible=true]
@layer left [visible=false]
@layer right [visible=false]
@layer centres [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@view read [layers=main,given,-left,-right,-centres,-first,-second] [ask="Assume the order B,K,L,C. Where do the four smaller incentres lie relative to BI and CI?"] [note="Write X,Y for the incentres of ABK,ABL and Z,W for ACK,ACL. The angle bisectors give X,Y on BI and Z,W on CI. All are interior to those segments since their circles fit in ABC with strictly smaller radii."]
@view odds [layers=main,-given,-left,-right,centres,first,-second] [ask="In triangle ABI, AX cuts BI at X. Write x=BX/BI. Which sine quotient gives x/(1−x)?"] [note="Areas of ABX and AIX give BX/XI=(AB/AI) sin∠BAX/sin∠XAI. Those angles equal half ∠BAK and half ∠KAC. The corresponding calculation for Z interchanges the two half-angles."]
@view product [layers=main,-given,-left,-right,centres,first,second] [ask="Define y=BY/BI, z=CZ/CI, w=CW/CI and f(t)=t/(1−t). Why is f(x)f(z)=f(y)f(w)?"] [note="The half-angle sines cancel for K, giving f(x)f(z)=AB·AC/AI². Replacing K by L gives the same value. Since the sine quotient increases as the ray turns from AB to AC, x<y and w<z."]
@view touch [layers=main,given,-left,-right,centres,-first,-second] [ask="Keep f(y)/f(x)=f(z)/f(w) in mind. For ρ the inradius of ABC, what does tangency at P say about y−x and BP?"] [note="The small radii are xρ and yρ by similarity at B. Tangency is external, since distinct circles in the same wedge cannot touch internally. Thus (y−x)BI=(x+y)ρ. Also XP=xρ, so BP=xBI+xρ=2xy·BI/(x+y)."]
@view ratio [layers=main,-given,left,-right,centres,-first,-second] [ask="Substitute BP=2xy·BI/(x+y) and (y−x)BI=(x+y)ρ. Can you write IP/ρ using only t=f(y)/f(x)?"] [note="IP/ρ=(x+y−2xy)/(y−x). Split the numerator as y(1−x)+x(1−y) and the denominator as their difference. Their ratio is (t+1)/(t−1), with t>1."]
@view same [layers=main,-given,left,right,centres,-first,-second] [ask="At C the smaller fraction is w and the larger is z. Why do we get the very same value for IQ/ρ?"] [note="The analogous formula uses f(z)/f(w)=f(y)/f(x)=t. Hence IQ/ρ=(t+1)/(t−1)=IP/ρ. The ordering assumption costs nothing, since interchanging K,L leaves both tangencies unchanged."]
# Two pairs of tangent incircles on a common base
# Source: https://web.evanchen.cc/exams/TSTST-2019.pdf

A = (-0.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
a = dist(B, C)
b = dist(A, C)
c = dist(A, B)
s = (a+b+c)/2
y = s-b
z = s-c
α = sin(angle(C, B, A)/2)
β = sin(angle(A, C, B)/2)
u_1 = (1-α)/(1+α)
v_1 = (1-β)/(1+β)
h = a/s
d = h*u_1*(1-v_1)
e = 1+h*u_1-v_1*(u_1+h)
f = 1-v_1
p = (e-sqrt(e*e-4*d*f))/(2*d)
q = (1-u_1*p)/(1-h*u_1*p)
K = divide(B, C, (z+y*u_1*p-z*q)/a) [label_angle=60, label_dist=7]
L = divide(B, C, (z+y*p-z*v_1*q)/a) [label_angle=75, label_dist=14]
ak = segment(A, K)
al = segment(A, L)
u = incircle(A, B, K) [color=blue, layers=given]
v = incircle(A, B, L) [color=blue, layers=given]
w = incircle(A, C, K) [color=teal, layers=given]
r = incircle(A, C, L) [color=teal, layers=given]
P = divide(center(u), center(v), u_1/(1+u_1))
Q = divide(center(w), center(r), 1/(1+v_1))
ip = segment(I, P) [color=purple, layers=left]
iq = segment(I, Q) [color=purple, layers=right]

X = center(u) [color=blue, layers=centres]
Y = center(v) [color=blue, layers=centres]
Z = center(w) [color=teal, layers=centres]
W = center(r) [color=teal, layers=centres]
bi = segment(B, I) [color=blue, layers=centres]
ci = segment(C, I) [color=teal, layers=centres]
claim collinear(X, P, Y)
claim collinear(W, Q, Z)
claim IP = IQ

ax = segment(A, X) [color=orange, layers=first]
az = segment(A, Z) [color=orange, layers=first]
ai = segment(A, I) [color=purple, layers=first]

ay = segment(A, Y) [color=blue, layers=second]
aw = segment(A, W) [color=blue, layers=second]
