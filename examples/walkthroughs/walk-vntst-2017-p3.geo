@version 2
@writeup "## Vietnam TST 2017 P3\n\nTriangle $ABC$ with incircle $(I)$ touches the sides $AB$, $BC$, $AC$ at $F$, $D$, $E$, respectively. $I_b$, $I_c$ are $B$- and $C$-excenters of $ABC$. $P$, $Q$ are midpoints of $I_bE$, $I_cF$. $(PAC)\\cap AB=\\{A,R\\}$, $(QAB)\\cap AC=\\{A,S\\}$.\n\na. Prove that $PR$, $QS$, $AI$ are concurrent.\n\nb. $DE$, $DF$ cut $I_bI_c$ at $K$, $J$, respectively. $EJ\\cap FK=\\{M\\}$. $PE$, $QF$ cut $(PAC)$, $(QAB)$ at $X$, $Y$ respectively. Prove that $BY$, $CX$, $AM$ are concurrent.\n"
@title "Vietnam TST 2017 P3 · Use unit vectors along the sides"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer axes [visible=false]
@layer right [visible=false]
@layer first [visible=false]
@layer pole [visible=false]
@layer centre [visible=false]
@layer secants [visible=false]
@layer final [visible=false]
@view read [layers=main,part_a,-part_b,-axes,-right,-first,-pole,-centre,-secants,-final] [ask="Choose unit vectors along AB,AC as oblique axes, A as origin, and AE=AF=1. With BF=y, CE=z, how do we write distances?"] [note="Let b=AC=1+z and c=AB=1+y. Then BC=y+z and g=cos A=1−2yz/(bc) by the cosine rule. For coordinates (u,v) the squared norm is N(u,v)=u²+v²+2guv. E=(0,1), F=(1,0), and AI has equation u=v."]
@view excentre [layers=main,part_a,-part_b,axes,-right,-first,-pole,-centre,-secants,-final] [ask="Put ρ=bc/(2y). Why is I_b=(−ρ,ρ)? Find P and its squared norm."] [note="Signed area weights for the B-excentre are (y+z,−b,c), summing to 2y. Thus P=(−ρ,ρ+1)/2. Expanding its norm gives 4N(P)=1+2ρ(ρ+1)(1−g)=1+2z(ρ+1)."]
@view circle [layers=main,part_a,-part_b,axes,right,-first,-pole,-centre,-secants,-final] [ask="A circle through A,C,R has equation N(u,v)=ru+bv if R=(r,0). Substitute P. What is the line PR?"] [note="Substituting gives −2ρr+2b(ρ+1)=1+2z(ρ+1), hence r=1+1/(2ρ). The line through P,R is ρu+(ρ+1)v=ρ+1/2."]
@view common [layers=main,part_a,-part_b,-axes,-right,first,-pole,-centre,-secants,-final] [ask="Which point of AI lies on PR independently of ρ? Why does QS contain it too?"] [note="The point T=(1/2,1/2) is the midpoint of EF. Interchanging B and C reflects the coordinates and swaps y,z in the equation. The same point therefore belongs to QS, as claimed."]
@view switch [layers=main,-part_a,part_b,-axes,-right,-first,pole,-centre,-secants,-final] [ask="Now D=(cz,by)/(y+z) by BD:DC=y:z. Where do DE and DF intersect the line u+v=0 of the two excentres?"] [note="On DE write E+t(D−E). Its coordinate sum vanishes for t=−(y+z)/(2yz), giving K=(−c,c)/(2y). Similarly J=(b,−b)/(2z). Thus EJ has equation (1+2z/b)u+v=1 and FK has equation u+(1+2y/c)v=1."]
@view target [layers=main,-part_a,part_b,-axes,-right,-first,-pole,centre,-secants,-final] [ask="Subtracting gives v/u=cz/(by) on AM. Can we obtain X directly by the power of E in (PAC)?"] [note="Write X=E+t(P−E). The directed product EA·EC equals −z, and |P−E|²=[1+2z(ρ−1)]/4. So t=−4z/d with d=1+2z(ρ−1)>0. Thus X=(2zρ,1)/d."]
@view secant [layers=main,-part_a,part_b,-axes,-right,-first,-pole,-centre,secants,-final] [ask="Substitute X into αu+v/b=1 for CX. Why does subtracting 1/c from α give a simple expression?"] [note="We find α=(bd−1)/(2bzρ)=1−(1+2z)/(2bρ), so α−1/c=yz²/(cb²). Likewise BY is u/c+βv=1 with β−1/b=zy²/(bc²). Both differences are positive, so the two lines have a unique meeting point."]
@view check [layers=main,-part_a,part_b,-axes,-right,-first,-pole,centre,secants,final] [ask="The two equations have right side 1. What does their difference say about U=BY∩CX? How is AM related to AD?"] [note="At U we have (α−1/c)u=(β−1/b)v, so v/u=cz/(by) exactly as on AM. Since this ratio is the reciprocal of the one for AD, the two lines reflect into one another across AI."]
# Contacts of an incircle and two excenters
# Source: https://artofproblemsolving.com/community/c6h1411302p7929735

# Day 1, problem 3.

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0)
C = (4, 0)
A = (-0.875, 8)
abc = polygon(A, B, C)
I = incenter(A, B, C)
w = incircle(A, B, C) [color=gray]
F = foot(I, line(A, B)) [label_angle=120, label_dist=11]
D = foot(I, line(B, C))
E = foot(I, line(A, C))
I_b = excenter(B, C, A)
I_c = excenter(C, A, B)
ib = segment(I_b, E) [color=gray, dash=dashed]
ic = segment(I_c, F) [color=gray, dash=dashed]
P = midpoint(I_b, E)
Q = midpoint(I_c, F) [label_angle=290]
u = circumcircle(P, A, C) [color=blue]
v = circumcircle(Q, A, B) [color=teal]
R = intersect(u, line(A, B), other(A)) [label_angle=180, label_dist=12, layers=part_a]
S = intersect(v, line(A, C), other(A)) [layers=part_a]
pr = line(P, R) [color=blue, layers=part_a]
qs = line(Q, S) [color=teal, layers=part_a]
ai = line(A, I) [color=purple, layers=part_a]
bc = segment(I_b, I_c) [color=gray, layers=part_b]
K = intersect(line(D, E), line(I_b, I_c)) [layers=part_b]
J = intersect(line(D, F), line(I_b, I_c)) [layers=part_b]
dk = segment(D, K) [color=gray, layers=part_b]
dj = segment(D, J) [color=gray, layers=part_b]
ej = segment(E, J) [color=gray, layers=part_b]
fk = segment(F, K) [color=gray, layers=part_b]
M = intersect(line(E, J), line(F, K)) [layers=part_b]
X = intersect(line(P, E), u, other(P)) [layers=part_b]
Y = intersect(line(Q, F), v, other(Q)) [layers=part_b]
ex = segment(E, X) [color=gray, dash=dashed, layers=part_b]
fy = segment(F, Y) [color=gray, dash=dashed, layers=part_b]
by = line(B, Y) [color=teal, layers=part_b]
cx = line(C, X) [color=blue, layers=part_b]
am = line(A, M) [color=purple, layers=centre]
T = intersect(pr, qs) [color=purple, layers=first]
U = intersect(by, cx) [color=purple, layers=final]

exAxis = line(I_b, I_c) [color=orange, layers=axes]
claim perpendicular(exAxis, ai)

ac = segment(A, C) [color=blue, layers=right]
ar = segment(A, R) [color=blue, layers=right]

ef = segment(E, F) [color=orange, layers=first]
claim on(T, ai)
claim ET = FT
claim on(T, ef)

ad = segment(A, D) [color=orange, layers=pole]

ce = segment(C, E) [color=blue, layers=secants]
bf = segment(B, F) [color=teal, layers=secants]

ad1 = segment(A, D) [color=orange, layers=final]
claim on(U, am)
claim angle(B, A, M) = angle(D, A, C)
