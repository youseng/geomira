@version 2
@writeup "## IGO 2019 Advanced P5\n\nLet points $A, B$ and $C$ lie on the parabola $\\Delta$ such that the point $H$, orthocenter of triangle $ABC$, coincides with the focus of parabola $\\Delta$. Prove that by changing the position of points $A, B$ and $C$ on $\\Delta$ so that the orthocenter remain at $H$, inradius of triangle $ABC$ remains unchanged.\n"
@title "IGO 2019 Advanced P5 · Find a fixed point at equal distances from the sides"
@layer line [visible=false]
@layer vector [visible=false]
@layer other [visible=false]
@layer feet [visible=false]
@layer answer [visible=false]
@view read [layers=main,-line,-vector,-other,-feet,-answer] [ask="A prospective incentre must be equidistant from BC, CA and AB. Why are the vectors from H to the vertices useful normals?"] [note="Use H as origin. Orthogonality gives A·B=A·C and the cyclic versions. Write their common value as k. The line BC is A·X=k, with analogous equations for the other sides. We need its distance from a candidate point."]
@view focus [layers=main,line,-vector,-other,-feet,-answer] [ask="Put the directrix at y=−d. For A=(x,y) we have |A|=y+d. Which candidate on the axis would give distance d to BC?"] [note="Try I=(0,d). The distance is |dy−k|/|A|. If k=−d² the numerator is d(y+d), exactly what we need. This reduces the geometry to one dot product."]
@view parameter [layers=main,line,vector,-other,-feet,-answer] [ask="To prove k = −d², put A=d(a,(a²−1)/2) and use b,c at B,C. What does A·(B−C)=0 become?"] [note="The parametrization follows from x²+y²=(y+d)² and x=da. Cancel the nonzero factor d²(b−c)/4 to obtain (a²−1)(b+c)+4a=0. Two cyclic equations follow."]
@view sums [layers=main,-line,vector,other,-feet,-answer] [ask="Subtract the equation at B from that at A. Which symmetric expression remains after dividing by a−b?"] [note="The difference is (a−b)(ab+bc+ca+5). Thus ab+bc+ca=−5. Rewrite the equation at A as a(ab+bc+ca)−abc+5a−(a+b+c)=0 to get abc=−(a+b+c)."]
@view product [layers=main,-line,-vector,other,-feet,-answer] [ask="Now c(a+b)=−5−ab and c(ab+1)=−a−b. Can you eliminate c without dividing, then simplify 4A·B/d²?"] [note="Multiply the first relation by ab+1 and the second by a+b. This yields (a+b)²=(ab+5)(ab+1). But 4A·B/d² = (ab+1)²+4ab−(a+b)² = −4. Thus k=−d², including cases where a sum vanishes."]
@view inside [layers=main,line,-vector,-other,feet,-answer] [ask="I is distance d from each side line. Why does it lie on the same side of BC as A, excluding an excentre?"] [note="The signed expression A·X−k is positive at A, where it is |A|²+d². At I it is d(y+d)=d|A|>0. This holds for all three sides. Thus I is the incentre."]
@view finish [layers=main,line,-vector,-other,feet,answer] [ask="The radius is the focus-to-directrix distance d. As A slides along the parabola, which two features of the incircle stay fixed?"] [note="Both centre and radius stay fixed. The centre is one distance d from H along the positive axis, so H itself lies on this incircle. In the displayed coordinates d=2. Vary A only through positions for which three distinct vertices exist."]
# An inscribed triangle with its orthocenter at the focus

# Slide A along the parabola to move the triangle.
V = (0, 0) [hidden]
H = (0, 1) [label_angle=90, label_dist=14]
L = divide(H, rotate(V, H, -90), 2) [hidden]
R = reflect(L, H) [hidden]
S = translate(divide(V, H, 4), H, divide(H, L, 2)) [hidden]
T = reflect(S, line(V, H)) [hidden]
Δ = conic(V, L, R, S, T) [color=blue, label="Δ", label_angle=225, label_dist=10]
A = on(Δ, 10, 1)
l = perp(divide(V, H, 5), line(V, H)) [hidden]
U = foot(reflect(A, line(V, H)), l) [hidden]
m = perp(U, line(A, H)) [hidden]
B = intersect(m, Δ, along(-))
C = intersect(m, Δ, along(+))
abc = polygon(A, B, C)
h_1 = segment(A, foot(A, line(B, C))) [color=gray, dash=dashed]
h_2 = segment(B, foot(B, line(A, C))) [color=gray, dash=dashed]
h_3 = segment(C, foot(C, line(A, B))) [color=gray, dash=dashed]
w = incircle(A, B, C) [color=teal, layers=answer]

D = reflect(H, V) [color=orange, layers=line]
base = perp(D, line(H, V)) [color=orange, layers=line]
axis = line(V, H) [color=purple, dash=dashed, layers=line]
I = reflect(D, H) [color=teal, layers=line]
ai = segment(A, foot(A, base)) [color=orange, layers=line]
di = segment(D, I) [color=purple, layers=line]

ah = segment(A, H) [color=purple, layers=vector]
bc = segment(B, C) [color=purple, layers=vector]
ra = mark_right(H, foot(H, B, C), B) [color=purple, layers=vector]

bh = segment(B, H) [color=orange, layers=other]
ch = segment(C, H) [color=teal, layers=other]
ac = segment(A, C) [color=orange, layers=other]
ba = segment(B, A) [color=teal, layers=other]

ir = segment(I, foot(I, B, C)) [color=teal, layers=feet]
iside = segment(I, foot(I, A, C)) [color=teal, layers=feet]
it = segment(I, foot(I, A, B)) [color=teal, layers=feet]

claim on(H, w)
claim IH = HD
