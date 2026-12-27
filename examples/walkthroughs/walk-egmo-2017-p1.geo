@version 2
@writeup "## EGMO 2017 P1\n\nLet $ABCD$ be a convex quadrilateral with $\\angle DAB=\\angle BCD=90^{\\circ}$ and $\\angle ABC>\\angle CDA$. Let $Q$ and $R$ be points on segments $BC$ and $CD$, respectively, such that line $QR$ intersects lines $AB$ and $AD$ at points $P$ and $S$, respectively. It is given that $PQ=RS$. Let the midpoint of $BD$ be $M$ and the midpoint of $QR$ be $N$. Prove that the points $M, N, A$ and $C$ lie on a circle.\n"
@title "EGMO 2017 P1 · Two reflections of the same line"
@layer outer [visible=false]
@layer axis [visible=false]
@layer halves [visible=false]
@layer turn [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-outer,-axis,-halves,-turn,-goal] [ask="The two right angles put A and C on the circle with diameter BD. Why does ∠ABC > ∠CDA matter for the order on QR?"] [note="They sum to 180°, so ∠ABC is obtuse. Use coordinates C = (0,0), B = (b,0), D = (0,d), with b,d positive. Then A has x-coordinate a > b, by the obtuse angle at B. Convexity puts A above BC. We will use this to justify that N also bisects PS."]
@view step_2 [layers=main,outer,-axis,-halves,-turn,-goal] [ask="Write Q = (q,0), where q > 0 for now. Why is q ≤ x(P) ≤ b? What bound does PQ = RS then give for x(S)?"] [note="At x = q the line AB is on or below BC, while at x = b the line QR is on or below BC. Thus they cross with q ≤ x(P) ≤ b. Equal lengths on the same line have equal absolute projections. Since x(R) = 0, we get |x(S)| = x(P) − q ≤ b."]
@view step_3 [layers=main,outer,axis,-halves,-turn,-goal] [ask="If 0 < x(S) ≤ b < a, where would S lie on AD? Why does this force S to be on the R end of QR?"] [note="That would put S strictly inside side AD, impossible since the line through Q,R exits the convex quadrilateral at those sides. Thus x(S) ≤ 0. The order is P,Q,R,S with possible equal endpoints, so PQ = RS gives N as the midpoint of PS. If q = 0, Q = C and the line is CD, with S = D and P below C. This gives the same order directly."]
@view step_4 [layers=main,-outer,-axis,halves,-turn,-goal] [ask="Now N bisects PS and QR. Why is AN the reflection of the direction of PS in AB?"] [note="Triangle APS is right at A, hence NA = NP. In isosceles ANP, reflecting the line PN across PA gives AN, by the equal base angles. At C, right triangle CQR gives NC = NQ and the same reflection rule with CB. If Q = C or R = C, the reflected line at C is the line itself, so the direction rule still holds."]
@view step_5 [layers=main,-outer,-axis,halves,turn,-goal] [ask="AN and CN are reflections of the same direction in AB and CB. What is ∠ANC modulo 180°?"] [note="Reflection of a line of direction t in one of direction u gives direction 2u − t modulo 180°. Subtracting the two results cancels t, so ∠ANC = 2∠ABC in directed angles. This explains why finding a shared midpoint was decisive."]
@view step_6 [layers=main,outer,-axis,-halves,-turn,goal] [ask="Why is ∠AMC also twice ∠ABC? How does this settle the circle through M,N,A,C?"] [note="M is the centre of the circle with diameter BD. The central angle on AC equals twice the inscribed angle, modulo 180°. Thus ∠ANC = ∠AMC and the points are concyclic. The strict inequality excludes AC as a diameter. If N = M the incidence is automatic."]
# Equal end segments across a right-angled quadrilateral

B = (-5, 0)
D = (5, 0)
M = midpoint(B, D)
ω = circle(M, B) [hidden]
A = on(ω, 151)
C = on(ω, 271)
q = polygon(A, B, C, D)
d = segment(B, D) [color=gray]
# A line in direction u cuts equal end segments when its two chord midpoints agree.
θ = param(-90, 90, 15)
u = rotate(line(B, D), B, θ) [hidden]
a = reflect(parallel(A, u), line(A, B)) [hidden]
c = reflect(parallel(C, u), line(C, B)) [hidden]
J = intersect(a, c) [hidden]
l = parallel(J, u) [hidden]
P = intersect(l, line(A, B))
Q = intersect(l, segment(B, C))
R = intersect(l, segment(C, D))
S = intersect(l, line(A, D))
N = midpoint(Q, R)
s = segment(P, S) [color=blue]
v = segment(B, P) [color=gray, dash=dashed]
w = segment(D, S) [color=gray, dash=dashed]

old = circle(M, B) [color=teal, layers=outer]
c_MA = segment(M, A) [color=teal, layers=outer]
c_MC = segment(M, C) [color=teal, layers=outer]

axis_CB = segment(C, B) [color=orange, layers=axis]
axis_CD = segment(C, D) [color=orange, layers=axis]

half_AN = segment(A, N) [color=orange, layers=halves]
half_CN = segment(C, N) [color=orange, layers=halves]
half_NP = segment(N, P) [color=orange, layers=halves]
half_NQ = segment(N, Q) [color=orange, layers=halves]

turn_AP = segment(A, P) [color=purple, layers=turn]
turn_CQ = segment(C, Q) [color=purple, layers=turn]

result = circumcircle(A, C, M) [color=orange, layers=goal]
end_AN = segment(A, N) [color=orange, layers=goal]
end_CN = segment(C, N) [color=orange, layers=goal]
