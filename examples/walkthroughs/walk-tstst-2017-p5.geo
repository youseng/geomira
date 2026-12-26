@version 2
@writeup "## USA TSTST 2017 P5\n\nLet $ABC$ be a triangle with incenter $I$. Let $D$ be a point on side $BC$ and let $\\omega_B$ and $\\omega_C$ be the incircles of $\\triangle ABD$ and $\\triangle ACD$, respectively. Suppose that $\\omega_B$ and $\\omega_C$ are tangent to segment $BC$ at points $E$ and $F$, respectively. Let $P$ be the intersection of segment $AD$ with the line joining the centers of $\\omega_B$ and $\\omega_C$. Let $X$ be the intersection point of lines $BI$ and $CP$ and let $Y$ be the intersection point of lines $CI$ and $BP$. Prove that lines $EX$ and $FY$ meet on the incircle of $\\triangle ABC$.\n"
@title "USA TSTST 2017 P5 · Compose a negative and a positive homothety"
@layer given [visible=true]
@layer centres [visible=false]
@layer crossing [visible=false]
@layer result [visible=false]
@layer feet [visible=false]
@layer radii [visible=false]
@layer top [visible=false]
@view read [layers=main,given,-centres,-crossing,-result,-feet,-radii,-top] [ask="Let J and K be the two small incentres. What is special about the ratio PJ/PK where JK crosses AD?"] [note="Write r and s for the radii at J and K. The perpendicular distances to AD are r and s on opposite sides. Similar right triangles therefore give PJ/PK=r/s."]
@view negative [layers=main,-given,centres,-crossing,-result,feet,-radii,-top] [ask="PJ/PK=r/s. Which homothety maps the circle at J onto the circle at K?"] [note="A homothety of centre P and ratio −s/r maps J to K and scales the radius correctly. The minus sign records that AD separates the two centres."]
@view positive [layers=main,-given,centres,-crossing,-result,-feet,radii,-top] [ask="Now send the circle at K onto the large incircle. Why is a positive homothety centred at C available?"] [note="Both centres lie on CI and both circles touch CA and CB. Their radii are proportional to their distances from C. Thus the ratio is R/s for R the large inradius."]
@view compose [layers=main,given,centres,crossing,-result,-feet,-radii,-top] [ask="The composition has ratio −R/r. Why must its centre be X=CP∩BI?"] [note="It sends J to I, so its centre lies on JI=BI. Each homothety preserves line CP. Their composition has ratio different from one, so its unique centre lies on this invariant line too. Thus the centre is X."]
@view antipode [layers=main,-given,centres,crossing,-result,-feet,-radii,top] [ask="Draw the upper point Z of the incircle opposite its BC contact. Under the negative homothety at X, where does E go?"] [note="The radius JE is perpendicular to BC on the lower side of J. Its image points in the opposite direction from I with length R. Thus E goes to Z, forcing E,X,Z to be collinear."]
@view swap [layers=main,-given,-centres,-crossing,result,-feet,-radii,top] [ask="The first line EX contains Z. Which two homotheties show that the second line FY contains exactly the same point?"] [note="Now map the circle at K to that at J by the negative homothety at P, then to the incircle by a positive one at B. The composite centre lies on BP and KI=CI, hence is Y. It sends F to Z. Thus EX and FY meet at Z on the incircle."]
# Incircle contacts for two triangles with a common side
# Source: https://web.evanchen.cc/exams/TSTST-2017.pdf

A = (-2.75, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
w = incircle(A, B, C)
D = on(segment(B, C), 39/100)
ad = segment(A, D)
ω_B = incircle(A, B, D) [color=teal]
ω_C = incircle(A, C, D) [color=blue, label="ω_C"]
J = center(ω_B) [color=teal, layers=centres]
K = center(ω_C) [color=blue, layers=centres]
E = foot(J, B, C)
F = foot(K, B, C)
name = text(rotate(E, J, 180), "ω_B") [color=teal, label_angle=72, label_dist=15, layers=given]
jk = segment(J, K) [color=gray, dash=dashed]
P = intersect(ad, line(J, K)) [label_angle=330, label_dist=16]
X = intersect(line(B, I), line(C, P))
Y = intersect(line(C, I), line(B, P))
bi = segment(B, I) [color=gray, layers=crossing]
ci = segment(C, I) [color=gray, layers=result]
cx = segment(C, X) [color=gray, layers=crossing]
by = segment(B, Y) [color=gray, layers=result]
ex = line(E, X) [color=purple, layers=result]
fy = line(F, Y) [color=purple, layers=result]

jt = segment(J, foot(J, A, D)) [color=teal, layers=feet]
ku = segment(K, foot(K, A, D)) [color=blue, layers=feet]

kf = segment(K, F) [color=blue, layers=radii]
iw = segment(I, foot(I, B, C)) [color=purple, layers=radii]
ck = segment(C, I) [color=orange, layers=radii]
claim collinear(C, K, I)

Z = reflect(foot(I, B, C), I) [color=orange, layers=top]
iz = segment(I, Z) [color=orange, layers=top]
je = segment(J, E) [color=teal, layers=top]
claim on(Z, w)
claim on(Z, ex)
claim on(Z, fy)
