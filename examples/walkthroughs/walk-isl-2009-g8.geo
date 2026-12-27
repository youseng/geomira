@version 2
@writeup "## ISL 2009 G8\n\nLet $ABCD$ be a circumscribed quadrilateral. Let $g$ be a line through $A$ which meets the segment $BC$ in $M$ and the line $CD$ in $N$. Denote by $I_1$, $I_2$, and $I_3$ the incenters of $\\triangle ABM$, $\\triangle MNC$, and $\\triangle NDA$, respectively.\n\nShow that the orthocenter of $\\triangle I_1I_2I_3$ lies on $g$.\n"
@title "ISL 2009 G8 · Checking the order of the intersections"
@layer initial [visible=true]
@layer lines [visible=false]
@layer foot [visible=false]
@layer ends [visible=false]
@layer heights [visible=false]
@layer good [visible=false]
@layer other [visible=false]
@layer alternate [visible=false]
@view start [layers=main,initial,-lines,-foot,-ends,-heights,-good,-other,-alternate] [ask="The line CD is unrestricted. First take A,M,N and D,C,N in that order. Which bisectors make I₁,M,I₂ and I₂,N,I₃ collinear?"] [note="At M the two triangles use vertically opposite angles, so their internal bisectors form a line. At N the triangles MNC and NDA have the same angle. We will locate where the altitudes meet g in this order, then test the other order allowed by the wording."]
@view contacts [layers=main,initial,lines,-foot,-ends,-heights,-good,-other,-alternate] [ask="Use g as the x-axis with A = 0, M = m, N = n. For triangle MNC let t,u,v be tangent lengths from M,N,C. Where is I₂?"] [note="Write each center as (xᵢ,yᵢ). Its x-coordinate is the contact abscissa on g. Thus x₂ = m + t = n − u and |y₂| is the inradius. Also MN = t + u, MC = t + v and NC = u + v. In particular v = (MC + CN − MN)/2."]
@view slopes [layers=main,initial,lines,foot,-ends,-heights,-good,-other,-alternate] [ask="The slopes a of I₁I₂ and b of I₂I₃ are y₂/t and −y₂/u. What is ab by Heron’s formula?"] [note="The semiperimeter of MNC is s = t + u + v. Its squared area is stuv by Heron and also s²y₂². Therefore y₂² = tuv/s and ab = −v/s = −v/(n − m + v). This is the only slope combination we will need."]
@view pitot [layers=main,initial,-lines,foot,ends,-heights,-good,-other,-alternate] [ask="ab = −v/(n − m + v). How does AB + CD = BC + AD give x₁ − x₃ = v?"] [note="Equal tangents in ABM and NDA give 2x₁ = AM + AB − BM and 2x₃ = AN + AD − DN. In their difference use AB − AD = BC − CD, which follows by equal tangent lengths in ABCD. Since BC = BM + MC and CD = DN − CN, we get 2(x₁ − x₃) = MC + CN − MN = 2v."]
@view intercepts [layers=main,initial,lines,-foot,ends,heights,-good,-other,-alternate] [ask="The two altitudes cut g at x₁ + b y₁ and x₃ + a y₃. Use y₁ = a(x₁ − m) and y₃ = b(x₃ − n). Why do these agree?"] [note="The altitude from I₁ has slope −1/b, giving the first intercept. The altitude from I₃ has slope −1/a. Their intercept difference is x₁ − x₃ + ab(x₁ − x₃ + n − m) = v + ab(v + n − m) = 0. The common intercept is the orthocenter."]
@view order [layers=main,initial,-lines,-foot,-ends,heights,good,-other,-alternate] [ask="So H lies on g for A,M,N. The printed statement allows N,A,M too. Which alignment at M would fail?"] [note="If N lies beyond A, rays MN and MA now coincide, while MC and MB are still opposite. The angles at M become supplementary and their internal bisectors perpendicular. This invalidates the slope formula for I₁I₂. A failed argument alone would not disprove the claim, so test an exact example."]
@view example [layers=main,-initial,-lines,-foot,-ends,-heights,-good,other,-alternate] [ask="Take A=(0,0), B=(20,−21), C=(20,24), D=(0,9) and g horizontal. Check N=(−12,0) and the incircle (10,4) of radius 10."] [note="The side turns have positive cross products 900, 900, 180, 180, so the quadrilateral is convex. Its inward distances are (21x + 20y)/29, 20 − x, (3x − 4y + 36)/5 and x. At (10,4) each is 10, with contact fractions 4/29, 5/9, 4/5, 5/9 along successive sides. The horizontal line meets BC at M=(20,0), and CD at N=(−12,0) beyond D. Thus all printed incidences hold."]
@view verdict [layers=main,-initial,-lines,-foot,-ends,-heights,-good,other,alternate] [ask="The right triangles give centers (14,−6), (12,8), (−3,3). Check H = (114/11,54/11). What extra order is needed?"] [note="For ABM, MNC and NDA the leg pairs are (20,21), (24,32), (9,12), giving inradii 6, 8, 3. The three centers shown are noncollinear. The altitudes from I₁ and I₃ have equations 3x + y = 36 and −x + 7y = 24. Their intersection has y = 54/11, off g. Thus the claim fails as printed. Requiring M between A and N gives the valid result established earlier."]

# The numerical discussion uses the opening coordinates.
# Drag A or M to move and scale both configurations together.
command sample(x: number, y: number, A, M)
  result Q = translate(divide(A, M, x/20), A, rotate(divide(A, M, y/20), A, 90))
end
A = (0, 0)
M = (20, 0)
B = sample(20, -21, A, M)
g = line(A, M) [color=gray]
w = circle(sample(10, 4, A, M), dist(A, M)/2) [color=gray, dash=dashed]
I_1 = incenter(A, B, M)
w_1 = incircle(A, B, M) [color=blue]

C = sample(20, 9, A, M) [layers=initial]
D = sample(0, 24, A, M) [layers=initial]
N = intersect(g, line(C, D)) [layers=initial]
q = polygon(A, B, C, D) [layers=initial]
cn = segment(C, N) [color=gray, layers=initial]
I_2 = incenter(M, N, C) [label_angle=20, label_dist=5, layers=initial]
I_3 = incenter(N, D, A) [layers=initial]
w_2 = incircle(M, N, C) [color=teal, layers=initial]
w_3 = incircle(N, D, A) [color=purple, layers=initial]
tri = polygon(I_1, I_2, I_3) [color=gray, dash=dashed, layers=initial]

a = line(I_1, I_2) [color=orange, layers=lines]
b = line(I_2, I_3) [color=orange, layers=lines]

ft = segment(I_2, foot(I_2, g)) [color=teal, width=2, layers=foot]
t = segment(M, foot(I_2, g)) [color=orange, width=2, layers=foot]

f1 = segment(I_1, foot(I_1, g)) [color=blue, width=2, layers=ends]
f3 = segment(I_3, foot(I_3, g)) [color=purple, width=2, layers=ends]

j = perp(I_1, line(I_2, I_3)) [color=blue, layers=heights]
l = perp(I_3, line(I_1, I_2)) [color=purple, layers=heights]

H = orthocenter(I_1, I_2, I_3) [color=orange, label_angle=100, label_dist=9, layers=good]

C_2 = sample(20, 24, A, M) [label="C", layers=other]
D_2 = sample(0, 9, A, M) [label="D", layers=other]
N_2 = intersect(g, line(C_2, D_2)) [label="N", layers=other]
q2 = polygon(A, B, C_2, D_2) [layers=other]
nd2 = segment(D_2, N_2) [color=gray, layers=other]
I_4 = incenter(M, N_2, C_2) [label="I_2", label_angle=0, label_dist=9, layers=other]
I_5 = incenter(N_2, D_2, A) [label="I_3", label_angle=120, label_dist=16, layers=other]
w_4 = incircle(M, N_2, C_2) [color=teal, layers=other]
w_5 = incircle(N_2, D_2, A) [color=purple, layers=other]
tri2 = polygon(I_1, I_4, I_5) [color=gray, dash=dashed, layers=other]

j2 = perp(I_1, line(I_4, I_5)) [color=blue, layers=alternate]
l2 = perp(I_5, line(I_1, I_4)) [color=purple, layers=alternate]
H_2 = orthocenter(I_1, I_4, I_5) [label="H", color=orange, label_angle=210, label_dist=9, layers=alternate]
gap = segment(H_2, foot(H_2, g)) [color=orange, width=2, layers=alternate]
