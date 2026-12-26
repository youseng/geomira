@version 2
@writeup "## China TST 2019 P1\n\n$ABCDE$ is a cyclic pentagon, with circumcentre $O$. $AB=AE=CD$. $I$ midpoint of $BC$. $J$ midpoint of $DE$. $F$ is the orthocentre of $\\triangle ABE$, and $G$ the centroid of $\\triangle AIJ$.$CE$ intersects $BD$ at $H$, $OG$ intersects $FH$ at $M$. Show that $AM\\perp CD$.\n"
@title "China TST 2019 P1 · A second orthocentre behind the centroid"
@layer medians [visible=true]
@layer equal [visible=false]
@layer sum [visible=false]
@layer cross [visible=false]
@layer average [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,medians,-equal,-sum,-cross,-average,-goal] [ask="Put A = 1 on the complex unit circle. If B=b and C=c, how do the equal chords determine D and E?"] [note="Take the cyclic order counterclockwise. The arcs AB, CD, EA have equal angles θ since a major one would leave too little room for the other two equal chords. Thus D=bc, E=1/b and 0 < θ < 120°. Lower-case letters denote complex coordinates."]
@view step_2 [layers=main,medians,equal,-sum,-cross,-average,-goal] [ask="Let U be the orthocentre of ACD. What are f and u? Can you write 6g using just these two numbers?"] [note="An orthocentre on the unit-circle model has coordinate equal to the sum of the vertices. Indeed the sum of two unit vectors is orthogonal to their difference. Thus f = 1+b+1/b = 1+2cos θ > 0 and u = 1+c+bc. Doubling the centroid sum gives 6g = 2+b+c+bc+1/b = f+u."]
@view step_3 [layers=main,medians,-equal,sum,-cross,-average,-goal] [ask="We already have AU ⟂ CD. To place M on AU, try to connect H with U. What equations describe BD and CE?"] [note="A chord of unit endpoints x,y has equation z+xy z* = x+y, where * means conjugation. At H we obtain h+b²c h* = b+bc and h+(c/b)h* = c+1/b. We are looking for a real multiple of u."]
@view step_4 [layers=main,medians,-equal,sum,cross,-average,-goal] [ask="Eliminate h*. How does the factor b²+b+1 in the denominator relate to f?"] [note="Multiply the second equation by b³ then subtract the first. This gives (b³−1)h = b(b−1)(1+c+bc). Since b ≠ 1 and b³ ≠ 1, we have h = b(1+c+bc)/(b²+b+1) = u/f. Thus O,H,U are collinear with u = fh."]
@view step_5 [layers=main,medians,-equal,-sum,cross,average,-goal] [ask="Since 6g=f+u=f+fh, what point lies on FH and on OG simultaneously?"] [note="The weighted average m = (f+fh)/(1+f) of F and H lies on FH because f is positive real. It also equals 6g/(1+f), hence lies on OG. Thus it is the named intersection M."]
@view step_6 [layers=main,medians,-equal,-sum,-cross,average,goal] [ask="Subtract the coordinate 1 of A. What is the direction of AM? What happens if the picture is symmetric about OA?"] [note="We get m−1 = (u−1)/(1+f) = (c+bc)/(1+f). This is perpendicular to bc−c, the vector CD. In the symmetric case OG and FH may coincide with OA, so every choice on that common line distinct from A gives the same perpendicularity."]
# Two midpoints, an orthocenter and a centroid in a cyclic pentagon
# Source: https://artofproblemsolving.com/community/c6h1804203p11992841
# Test 1, Day 1, Problem 1.

O = (0, 0)
ω = circle(O, 5) [color=blue]
A = on(ω, 90) [label_angle=25, label_dist=12]
B = on(ω, 174)
C = on(ω, 205)
D = rotate(C, O, angle(A, O, B))
E = reflect(B, line(A, O))
p = polygon(A, B, C, D, E)
I = midpoint(B, C) [label_angle=315]
J = midpoint(D, E)
be = segment(B, E) [color=gray]
F = orthocenter(A, B, E) [color=teal]
G = centroid(A, I, J) [color=teal]
ai = segment(A, I) [color=gray, dash=dashed, layers=medians]
aj = segment(A, J) [color=gray, dash=dashed, layers=medians]
ij = segment(I, J) [color=gray, dash=dashed, layers=medians]
ce = segment(C, E)
bd = segment(B, D)
H = intersect(ce, bd)
M = intersect(line(O, G), line(F, H)) [color=purple, label_angle=0, layers=goal]
om = segment(O, M) [color=teal, layers=goal]
fh = segment(F, H) [color=teal]
am = segment(A, M) [color=purple, width=2, layers=goal]

len_AB = segment(A, B) [color=orange, layers=equal]
len_CD = segment(C, D) [color=orange, layers=equal]
len_EA = segment(E, A) [color=orange, layers=equal]

U = orthocenter(A, C, D) [color=orange, layers=sum]
sum_AU = segment(A, U) [color=orange, layers=sum]
sum_OU = segment(O, U) [color=orange, layers=sum]
sum_OF = segment(O, F) [color=orange, layers=sum]

int_BD = segment(B, D) [color=teal, layers=cross]
int_CE = segment(C, E) [color=teal, layers=cross]
int_OH = segment(O, H) [color=teal, layers=cross]

avg_FH = segment(F, H) [color=orange, layers=average]
avg_OG = segment(O, G) [color=orange, layers=average]
