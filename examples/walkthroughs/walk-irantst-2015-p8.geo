@version 2
@writeup "## Iran TST 2015 P8\n\nPoint $D$ is the intersection point of the angle bisector of vertex $A$ with side $BC$ of triangle $ABC$, and point $E$ is the tangency point of the inscribed circle of triangle $ABC$ with side $BC$. $A_1$ is a point on the circumcircle of triangle $ABC$ such that $AA_1\\parallel BC$. If we denote by $T$ the second intersection point of line $EA_1$ with the circumcircle of triangle $AED$ and by $I$ the incenter of triangle $ABC$, prove that $IT=IA$.\n"
@title "Iran TST 2015 P8 · Why the line through the contact point matters"
@layer goal [visible=true]
@layer parallel [visible=false]
@layer pairOfSides [visible=false]
@layer offset [visible=false]
@layer second [visible=false]
@view read [layers=main,goal,-parallel,-pairOfSides,-offset,-second] [ask="To compare IA and IT, try putting A,I,T on another circle. Which angle of the blue circle tells us the direction to use?"] [note="Since A,I,D are collinear, ∠IAT = ∠DET modulo 180°. That is the turn from BC to line EA₁. Take the line through I parallel to BC."]
@view meet [layers=main,-goal,parallel,-pairOfSides,-offset,-second] [ask="Name its intersection with EA₁ point J. Why are A,I,T,J concyclic if J differs from T?"] [note="∠IJT equals that same turn. Equal directed angles subtend IT, so the four points lie on a circle. To make IA = IT we can now compare the angles at J."]
@view wish [layers=main,-goal,parallel,pairOfSides,-offset,-second] [ask="Where would J have to be for lines JA and JT to make equal angles with the horizontal?"] [note="It is enough that JA = JA₁ because JI ∥ AA₁. The two points A,A₁ have the same height on the circumcircle. Their perpendicular bisector is therefore the perpendicular bisector of BC. We have reduced the question to one horizontal coordinate."]
@view length [layers=main,-goal,-parallel,-pairOfSides,offset,-second] [ask="Set the midpoint of BC at the origin, with A = (x,h). Put a = BC, b = CA, c = AB. What are x and the horizontal coordinate e of E?"] [note="Subtract the squared sides to get 2ax = c²−b². Equal tangent lengths to the incircle give e = (c−b)/2. Thus ax = e(b+c). The reflected endpoint A₁ has coordinates (−x,h)."]
@view ratio [layers=main,-goal,parallel,-pairOfSides,offset,-second] [ask="What fraction of the way up from E to A₁ is J? Use the area of ABC twice."] [note="Its height is the inradius r. Since ah = r(a+b+c), the fraction is r/h = a/(a+b+c). Hence the horizontal coordinate of J is e−(e+x)a/(a+b+c) = 0 by ax = e(b+c)."]
@view angles [layers=main,-goal,-parallel,pairOfSides,-offset,second] [ask="Return to the new circle. Which two equal directed angles give equal chords?"] [note="JA and JA₁ are symmetric about the vertical. Thus the turn JA to JI equals the turn JI to JT modulo 180°. Hence ∠AJI = ∠IJT. The corresponding chords are AI and IT."]
@view close [layers=main,goal,parallel,pairOfSides,-offset,-second] [ask="What if T = J and we cannot draw a circle through four distinct points?"] [note="Then the first equality gives ∠IAT equal to the turn from JI to JA₁. By symmetry this equals ∠AJI = ∠ATI. The triangle itself is isosceles. In either case only the horizontal position of J required lengths."]
# A parallel chord and an incircle contact
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 1, problem 2.

# 2015 Team Selection Test, p. 21.

B = (-4, 0)
C = (4, 0)
A = (-3.875, 4.375)
abc = polygon(A, B, C)

I = incenter(A, B, C)
D = intersect(line(A, I), segment(B, C))
E = foot(I, line(B, C))
i = circle(I, E) [color=teal]
w = circumcircle(A, B, C) [color=gray]
A_1 = intersect(parallel(A, line(B, C)), w, other(A))
u = circumcircle(A, E, D) [color=blue]
T = intersect(line(E, A_1), u, other(E))
J = intersect(parallel(I, line(B, C)), line(E, A_1)) [color=orange]
aa = segment(A, A_1)
ea = segment(E, A_1) [color=blue]
ad = segment(A, D) [color=purple]
ie = segment(I, E) [color=gray, dash=dashed]
it = segment(I, T) [color=purple, layers=goal]

ij = parallel(I, line(B, C)) [color=orange, dash=dashed, layers=parallel]
jline = line(E, A_1) [color=blue, dash=dashed, layers=parallel]
at = segment(A, T) [color=purple, layers=parallel]

ja = segment(J, A) [color=orange, width=2, layers=pairOfSides]
ja1 = segment(J, A_1) [color=orange, width=2, layers=pairOfSides]
ji = segment(J, I) [color=purple, layers=pairOfSides]

axis = perp_bisector(B, C) [color=orange, dash=dashed, layers=offset]
left = segment(B, E) [color=teal, width=2, layers=offset]
right = segment(E, C) [color=purple, width=2, layers=offset]
height = segment(A, foot(A, B, C)) [color=orange, layers=offset]

otherCircle = circumcircle(A, I, T) [color=orange, layers=second]
jt = segment(J, T) [color=teal, layers=second]

claim IT = IA
claim dist(J, A) = dist(J, A_1)
claim AITJ cyclic
