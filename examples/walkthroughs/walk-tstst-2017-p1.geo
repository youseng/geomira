@version 2
@writeup "## USA TSTST 2017 P1\n\nLet $ABC$ be a triangle with circumcircle $\\Gamma$, circumcenter $O$, and orthocenter $H$. Assume that $AB \\neq AC$ and $\\angle A \\neq 90^\\circ$. Let $M$ and $N$ be the midpoints of $\\overline{AB}$ and $\\overline{AC}$, respectively, and let $E$ and $F$ be the feet of the altitudes from $B$ and $C$ in $\\triangle ABC$, respectively. Let $P$ be the intersection point of line $MN$ with the tangent line to $\\Gamma$ at $A$. Let $Q$ be the intersection point, other than $A$, of $\\Gamma$ with the circumcircle of $\\triangle AEF$. Let $R$ be the intersection point of lines $AQ$ and $EF$. Prove that $\\overline{PR} \\perp \\overline{OH}$.\n"
@title "USA TSTST 2017 P1 · Recognise two points of an unseen radical axis"
@layer feet [visible=true]
@layer cut [visible=false]
@layer result [visible=false]
@layer nine [visible=false]
@layer small [visible=false]
@view read [layers=main,feet,-cut,-result,-nine,-small] [ask="We want a line perpendicular to OH. Which circle through M,N,E,F has its centre on OH?"] [note="The nine-point circle ν of ABC passes through all four points. Its centre J is the midpoint of OH. This suggests comparing powers in Γ and ν at the two given points P and R."]
@view point [layers=main,-feet,cut,-result,nine,-small] [ask="For R on AQ and EF, which circle already gives a product linking Γ and the nine-point circle ν?"] [note="On (AEF), the two chords along RA and RE give directed products RA·RQ=RE·RF. The first is the power of R in Γ, the second its power in ν. Thus R lies on their radical axis."]
@view tangent [layers=main,feet,-cut,-result,-nine,-small] [ask="At P we have power PA² in Γ. To get PM·PN too, what smaller circle could also be tangent to PA at A?"] [note="Look for the circle through A,M,N. The midpoints are perpendicular feet from O to AB,AC. Hence they lie on the circle with diameter AO, and its tangent at A is again PA."]
@view balance [layers=main,-feet,-cut,-result,nine,small] [ask="The diameter circle gives PA²=PM·PN. Why is P on the same radical axis as R?"] [note="Its power at P equals PA² by tangency and PM·PN by the secant through M,N. These are precisely the two powers in Γ and ν."]
@view finish [layers=main,-feet,-cut,result,nine,-small] [ask="Thus PR is perpendicular to OJ and hence OH. How could you also check that P and R are distinct?"] [note="B,C,E,F lie on the circle with diameter BC. Thus the product RE·RF also gives the power in this circle, forcing R onto its radical axis BC with Γ. If B or C is a right angle, R is that vertex directly. Since P lies on the parallel midline, P≠R. The assumption AB≠AC keeps O and H distinct."]
# A midpoint line, two altitude feet and a tangent
# Source: https://web.evanchen.cc/exams/TSTST-2017.pdf

A = (-2.25, 6.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
O = center(Γ) [label_angle=225]
H = orthocenter(A, B, C)
M = midpoint(A, B)
N = midpoint(A, C)
E = foot(B, A, C)
F = foot(C, A, B)
be = segment(B, E) [color=gray, dash=dashed, layers=feet]
cf = segment(C, F) [color=gray, dash=dashed, layers=feet]
P = intersect(line(M, N), tangent(A, Γ))
pn = segment(P, N) [color=teal]
pa = segment(P, A) [color=teal]
w = circumcircle(A, E, F) [color=blue, layers=cut]
Q = intersect(Γ, w, other(A))
R = intersect(line(A, Q), line(E, F))
ar = segment(A, R)
er = segment(E, R)
pr = segment(P, R) [color=purple, layers=result]
oh = segment(O, H) [color=purple, layers=result]

J = midpoint(O, H) [color=orange, layers=nine]
v = circle(J, M) [color=orange, layers=nine]
claim on(N, v)
claim on(E, v)
claim on(F, v)

k = circle(midpoint(A, O), A) [color=teal, layers=small]
ao = segment(A, O) [color=teal, layers=small]
claim on(M, k)
claim on(N, k)
claim perpendicular(pr, oh)
claim collinear(B, C, R)
