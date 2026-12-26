@version 2
@writeup "## Malaysian Squad Selection Test 2023 P6\n\nGiven a cyclic quadrilateral $ABCD$ with circumcenter $O$, let the circle $(AOD)$ intersect the segments $AB$, $AC$, $DB$, $DC$ at $P$, $Q$, $R$, $S$ respectively. Suppose $X$ is the reflection of $D$ about $PQ$ and $Y$ is the reflection of $A$ about $RS$.\n\nProve that the circles $(AOD)$, $(BPX)$, $(CSY)$ meet at a common point.\n"
@title "Malaysian Squad Selection Test 2023 P6 · Reflect in two lines of centres"
@layer central [visible=false]
@layer cuts [visible=false]
@layer mirrors [visible=false]
@layer first [visible=false]
@layer other [visible=false]
@layer axes [visible=false]
@layer answer [visible=false]
@view read [layers=main,-central,-cuts,-mirrors,-first,-other,-axes,-answer] [ask="Call the centres of (AOD), (BPX), (CSY) respectively J,U,V. Which reflection sends P to the other common point of its circles?"] [note="Reflection across JU preserves each circle centred on that line. Thus it takes P to their second common point, possibly P itself at tangency. Similarly reflect S across JV. Our task is to show the two images agree."]
@view coordinates [layers=main,central,-cuts,-mirrors,-first,-other,-axes,-answer] [ask="In complex coordinates take the unit circle about O, with A=a, D=d and ad=1. For B=b,C=c and λ=a+d, how do we write (AOD)?"] [note="Rotate the axes to bisect arc AD. The four letters have modulus 1. Now d is the conjugate of a and λ is real, nonzero since A,O,D define a circle. The equation λ|z|²=z+z̄ holds at 0,a,d. Change coordinates to w=λz−1. This makes J the origin and (AOD) the unit circle."]
@view roots [layers=main,central,cuts,-mirrors,-first,-other,-axes,-answer] [ask="On AB we have z̄=(a+b−z)/(ab). Insert this in λ|z|²=z+z̄. One root is a. In w=λz−1 coordinates what is P?"] [note="The conjugation identity holds at a and b and is affine along their line. Substitution gives λz²−(λ(a+b)−ab+1)z+a+b=0 with product of roots (a+b)/λ. Thus P has z=(a+b)/(λa), giving w=db. Similarly Q=dc, R=ab, S=ac in the new coordinates, while A=a² and D=d²."]
@view images [layers=main,central,cuts,mirrors,-first,-other,-axes,-answer] [ask="In the new unit circle P=db, Q=dc, R=ab, S=ac, A=a², D=d². Reflect in chord pq by w↦p+q−pq w̄. What are X and Y?"] [note="The formula fixes p,q and is an orientation-reversing isometry since |pq|=1. Thus X=d(b+c)−bc and similarly Y=a(b+c)−bc. The new coordinate of B is λb−1, so B−P=a(b−d) and X−P=−c(b−d)."]
@view centre [layers=main,-central,-cuts,-mirrors,first,-other,-axes,-answer] [ask="Since X=d(b+c)−bc, we get X−P=−c(b−d) and B−P=a(b−d). How can the centre of 0,a,−c help find U?"] [note="The centre is H=ac/(c−a). Indeed H−a=a²/(c−a) and H+c=c²/(c−a), both of modulus |H|. Scaling back, U=db+(b−d)ac/(c−a)=(λbc−b−c)/(c−a). For V interchange a,d and b,c."]
@view ratio [layers=main,-central,-cuts,-mirrors,first,other,-axes,-answer] [ask="U=N/(c−a), V=N/(b−d) where N=λbc−b−c. What is the quotient of U/V by its complex conjugate?"] [note="N≠0 since otherwise conjugating λ=1/b+1/c gives b+c=a+d, forcing the same pair of unit points on a non-diametral chord. Now U/V=(b−d)/(c−a). Conjugate using unit moduli to get (U/V)/conj(U/V)=bd/(ac)=P/S."]
@view reflect [layers=main,central,-cuts,-mirrors,first,other,axes,-answer] [ask="We have (U/Ū)/(V/V̄)=P/S. How does reflection across JU act on the unit point P? What happens to S across JV?"] [note="As J is the origin, the reflections are (U/Ū)P̄=U/(ŪP) and (V/V̄)S̄=V/(V̄S). The ratio just obtained says these are equal. Thus one point belongs to all three circles."]
@view check [layers=main,central,-cuts,-mirrors,first,other,axes,answer] [ask="The reflected points coincide at T. Why did the change w=λz−1 preserve reflections and the circle incidences?"] [note="This transformation is a translation after a real dilation, possibly including a half-turn. It carries circles to circles, centres to centres and mirror lines to mirror lines. The common point in the new coordinates therefore gives one in the original diagram."]
# Three circles and reflections in two chords
# Source: https://artofproblemsolving.com/community/c6h3143380p28524874

# Day 2, August 27, 2023.

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 18)
B = on(w, 92)
C = on(w, 226)
D = on(w, 342)
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
db = segment(D, B) [color=gray]
u = circumcircle(A, O, D) [color=blue]
P = intersect(segment(A, B), u, other(A)) [label_angle=290, label_dist=12]
Q = intersect(ac, u, other(A))
R = intersect(db, u, other(D))
S = intersect(segment(D, C), u, other(D))
pq = segment(P, Q) [color=teal]
rs = segment(R, S) [color=purple]
X = reflect(D, line(P, Q)) [color=teal]
Y = reflect(A, line(R, S)) [color=purple]
v = circumcircle(B, P, X) [color=teal, layers=first]
z = circumcircle(C, S, Y) [color=purple, layers=other]

J = center(u) [color=orange, layers=central]
U = center(v) [color=teal, layers=first]
V = center(z) [color=purple, layers=other]

jp = segment(J, P) [color=orange, layers=cuts]
jq = segment(J, Q) [color=orange, layers=cuts]
claim JP = JQ

dx = segment(D, X) [color=teal, layers=mirrors]
ay = segment(A, Y) [color=purple, layers=mirrors]
claim perpendicular(DX, PQ)
claim perpendicular(AY, RS)

bpx = polygon(B, P, X) [color=teal, layers=first]
claim BP = PX

csy = polygon(C, S, Y) [color=purple, layers=other]
claim CS = SY

ju = line(J, U) [color=teal, layers=axes]
jv = line(J, V) [color=purple, layers=axes]

T = reflect(P, ju) [color=orange, layers=answer]
pt = segment(P, T) [color=teal, layers=answer]
st = segment(S, T) [color=purple, layers=answer]
claim T = reflect(S, jv)
claim on(T, u)
claim on(T, v)
claim on(T, z)
