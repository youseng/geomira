@version 2
@writeup "## Vietnam TST 2021 P3\n\nLet $ABC$ be a triangle and $N$ be a point that differs from $A,B,C$. Let $A_b$ be the reflection of $A$ through $NB$, and $B_a$ be the reflection of $B$ through $NA$. Similarly, we define $B_c, C_b, A_c, C_a$. Let $m_a$ be the line through $N$ and perpendicular to $B_cC_b$. Define similarly $m_b, m_c$.\n\na) Assume that $N$ is the orthocenter of $\\triangle ABC$, show that the respective reflection of $m_a, m_b, m_c$ through the bisector of angles $\\angle BNC, \\angle CNA, \\angle ANB$ are the same line.\n\nb) Assume that $N$ is the nine-point center of $\\triangle ABC$, show that the respective reflection of $m_a, m_b, m_c$ through $BC, CA, AB$ concur.\n"
@title "Vietnam TST 2021 P3 · Track line directions through two reflections"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer core [visible=true]
@layer common [visible=false]
@layer reflections [visible=false]
@layer angle [visible=false]
@layer euler [visible=false]
@layer contact [visible=false]
@layer solution [visible=false]
@layer demo [visible=false]
@view read [layers=main,part_a,-part_b,core,-common,-reflections,-angle,-euler,-contact,-solution,-demo] [ask="Use the unit circumcircle, h=a+b+c, q=ab+bc+ca, r=abc. Why is N=h and how does reflection in NC act?"] [note="Since h−c=a+b is perpendicular to a−b, and cyclically, h is the orthocentre. Write σ(d)=d/d̄ for a line direction. Reflection in a line with this direction acts on vectors by z↦σ(d)z̄. For NC the ratio is ab, giving B_c=h+ab(1/b−h̄)=a+c−ab/c."]
@view normal [layers=main,part_a,-part_b,core,-common,-reflections,angle,-euler,-contact,-solution,-demo] [ask="Hence B_c−C_b=(c−b)q/(bc). What is the direction ratio of m_a? How does the angle bisector reflect it?"] [note="Perpendicularity changes the sign of σ. Using q=r h̄ gives σ(m_a)=a q/h. Reflection across the bisector divides σ(NB)σ(NC) by σ(m_a), as the two sides are exchanged. This gives (ac)(ab)h/(aq)=h/h̄."]
@view euler [layers=main,part_a,-part_b,core,common,-reflections,-angle,euler,-contact,-solution,-demo] [ask="All three images have direction h/h̄ and pass through h. What happens if h=0?"] [note="The common line is the Euler line through the circumcentre O. If h=0 then q=0, and each pair of reflected points coincides. The required perpendicular is undefined. We work throughout with defined lines."]
@view switch [layers=main,-part_a,part_b,core,-common,-reflections,-angle,-euler,-contact,-solution,-demo] [ask="Now N=h/2. Set u=2a−h,v=2b−h,w=2c−h and k=a²+b²+c². How does B_c−C_b simplify?"] [note="Reflect the vectors v/2 and w/2 in the opposite directions. Their difference after reflection is (w v̄²−v w̄²)/(2v̄w̄)=(c−b)k̄/(v̄w̄). To check, expand v=b−a−c,w=c−a−b and use ā=1/a and cyclically. Thus defined lines require k≠0."]
@view ratios [layers=main,-part_a,part_b,core,-common,reflections,-angle,-euler,contact,-solution,-demo] [ask="Let p=uvw and c₀=rk p̄/(k̄p). What are the direction ratio and a point of the reflected line in BC?"] [note="Reflection across BC divides (bc)² by the ratio of m_a. This gives bc k v̄w̄/(k̄vw)=c₀u/(2−ah̄), with |c₀|=1. The image of N is D=b+c−bc h̄/2=−r ū/(2a). The line equation is (2−ah̄)(z−D)=c₀u(z̄−D̄)."]
@view linear [layers=main,-part_a,part_b,core,-common,reflections,-angle,-euler,-contact,-solution,-demo] [ask="Set f=h²−4q. How does the cubic with roots a,b,c turn au² into af+4r? Can we group the line by powers of a?"] [note="Use a³=ha²−qa+r to obtain au²=af+4r, so ū²=f̄+4a/r. Put W=4c₀−rf̄. Twice the constant side (2−ah̄)D−c₀uD̄ becomes −r ū²+c₀au²/r=W−ac₀W̄. Thus with Z=4z+2c₀hz̄−W the equation is Z=ac₀Z̄."]
@view solution [layers=main,-part_a,part_b,core,-common,reflections,-angle,-euler,-contact,solution,-demo] [ask="The other lines use b,c in Z=ac₀Z̄. Why is concurrence equivalent to Z=0? When is there a unique solution?"] [note="Subtracting two equations forces Z=0, which satisfies all three. The real-linear map z↦4z+2c₀hz̄ has determinant 16−4|h|². Thus the construction works when the nine-point centre is off the unit circle."]
@view counter [layers=main,-part_a,-part_b,-core,-common,-reflections,-angle,-euler,-contact,-solution,demo] [ask="Can N lie on the unit circle? Set h=2 so N=1. Are the three lines still concurrent?"] [note="Now q=2r, p=8(1−r), k=4(1−r), so c₀=r and W=8. Each line has equation z+rz̄=2(1−ar)/(1−a), and cyclically. They are distinct parallels since r≠1. For example use a=(4+3i)/5 and b,c=(6−3i)(1±i√11/3)/10. The diagram scales these coordinates by five. Part b needs a parallel exception."]
# Reflections in three lines through a variable center
# Source: https://artofproblemsolving.com/community/c6h2511194p21256221

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0) [layers=core]
C = (4, 0) [layers=core]
A = (-1.75, 2.875) [label_angle=105, label_dist=7, layers=core]
abc = polygon(A, B, C) [layers=core]

# Each pair of reflected points shares a color with its perpendicular.
# The purple lines are the reflections of those perpendiculars.
N = orthocenter(A, B, C) [layers=part_a]
O = circumcenter(A, B, C) [hidden]
N' = midpoint(O, N) [label="N", label_angle=75, label_dist=11, layers=part_b]

B_c = reflect(B, line(N, C)) [label="B_c", color=blue, layers=part_a]
C_b = reflect(C, line(N, B)) [label="C_b", color=blue, layers=part_a]
p_a = segment(B_c, C_b) [color=blue, dash=dashed, layers=part_a]
m_a = perp(N, line(B_c, C_b)) [color=blue, layers=part_a]
r_a = reflect(m_a, bisector(B, N, C)) [color=purple, layers=common]

C_a = reflect(C, line(N, A)) [label="C_a", color=teal, layers=part_a]
A_c = reflect(A, line(N, C)) [label="A_c", color=teal, layers=part_a]
p_b = segment(C_a, A_c) [color=teal, dash=dashed, layers=part_a]
m_b = perp(N, line(C_a, A_c)) [color=teal, layers=part_a]
r_b = reflect(m_b, bisector(C, N, A)) [color=purple, layers=common]

A_b = reflect(A, line(N, B)) [label="A_b", color=orange, label_angle=135, layers=part_a]
B_a = reflect(B, line(N, A)) [label="B_a", color=orange, layers=part_a]
p_c = segment(A_b, B_a) [color=orange, dash=dashed, layers=part_a]
m_c = perp(N, line(A_b, B_a)) [color=orange, layers=part_a]
r_c = reflect(m_c, bisector(A, N, B)) [color=purple, layers=common]

B_c' = reflect(B, line(N', C)) [label="B_c", color=blue, label_angle=75, label_dist=9, layers=part_b]
C_b' = reflect(C, line(N', B)) [label="C_b", color=blue, layers=part_b]
p_a' = segment(B_c', C_b') [color=blue, dash=dashed, layers=part_b]
m_a' = perp(N', line(B_c', C_b')) [color=blue, layers=part_b]
r_a' = reflect(m_a', line(B, C)) [color=purple, layers=reflections]

C_a' = reflect(C, line(N', A)) [label="C_a", color=teal, label_angle=200, label_dist=10, layers=part_b]
A_c' = reflect(A, line(N', C)) [label="A_c", color=teal, label_angle=165, label_dist=14, layers=part_b]
p_b' = segment(C_a', A_c') [color=teal, dash=dashed, layers=part_b]
m_b' = perp(N', line(C_a', A_c')) [color=teal, layers=part_b]
r_b' = reflect(m_b', line(C, A)) [color=purple, layers=reflections]

A_b' = reflect(A, line(N', B)) [label="A_b", color=orange, label_angle=255, label_dist=14, layers=part_b]
B_a' = reflect(B, line(N', A)) [label="B_a", color=orange, layers=part_b]
p_c' = segment(A_b', B_a') [color=orange, dash=dashed, layers=part_b]
m_c' = perp(N', line(A_b', B_a')) [color=orange, layers=part_b]
r_c' = reflect(m_c', line(A, B)) [color=purple, layers=reflections]

Y = reflect(foot(N, line(B_c, C_b)), bisector(B, N, C)) [hidden]
X = intersect(r_a', r_b') [color=purple, layers=solution]

O0 = (0, 0) [hidden]

nb = segment(N, B) [color=teal, layers=angle]
nc = segment(N, C) [color=teal, layers=angle]
bis = bisector(B, N, C) [color=gray, dash=dashed, layers=angle]

O1 = circumcenter(A, B, C) [label="O", color=orange, layers=euler]
w1 = circle(O1, A) [color=gray, layers=euler]
claim on(O1, r_a)
claim on(O1, r_b)
claim on(O1, r_c)

D = reflect(N', line(B, C)) [color=blue, layers=contact]
nd = segment(N', D) [color=blue, layers=contact]
claim on(D, r_a')

claim on(X, r_c')

A0 = (4, 3) [label="A", layers=demo]
N0 = (5, 0) [label="N", layers=demo]
u0 = circle(O0, N0) [color=gray, layers=demo]
B0 = intersect(perp_bisector(O0, reflect(A0, N0)), u0, near(A0)) [label="B", label_angle=195, label_dist=9, layers=demo]
C0 = intersect(perp_bisector(O0, reflect(A0, N0)), u0, other(B0)) [label="C", layers=demo]
tri0 = polygon(A0, B0, C0) [layers=demo]
ra0 = reflect(perp(N0, line(reflect(B0, line(N0, C0)), reflect(C0, line(N0, B0)))), line(B0, C0)) [color=blue, layers=demo]
rb0 = reflect(perp(N0, line(reflect(C0, line(N0, A0)), reflect(A0, line(N0, C0)))), line(C0, A0)) [color=teal, layers=demo]
rc0 = reflect(perp(N0, line(reflect(A0, line(N0, B0)), reflect(B0, line(N0, A0)))), line(A0, B0)) [color=orange, layers=demo]
claim parallel(ra0, rb0)
claim parallel(rb0, rc0)
claim on(N0, u0)
