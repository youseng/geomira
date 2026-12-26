@version 2
@writeup "## USA TSTST 2024 P8\n\nLet $ABC$ be a scalene triangle, and let $D$ be a point on side $BC$ satisfying $\\angle BAD = \\angle DAC$. Suppose that $X$ and $Y$ are points inside $ABC$ such that triangles $ABX$ and $ACY$ are similar and quadrilaterals $ACDX$ and $ABDY$ are cyclic. Let lines $BX$ and $CY$ meet at $S$ and lines $BY$ and $CX$ meet at $T$. Prove that lines $DS$ and $AT$ are parallel.\n"
@title "USA TSTST 2024 P8 · Compare two sine products before chasing angles"
@layer arcs [visible=true]
@layer sides [visible=true]
@layer target [visible=false]
@layer alongS [visible=false]
@layer alongT [visible=false]
@layer combX [visible=false]
@layer combY [visible=false]
@layer top [visible=false]
@layer bottom [visible=false]
@view read [layers=main,arcs,sides,-target,-alongS,-alongT,-combX,-combY,-top,-bottom] [ask="Write ∠BAD=α and ∠DAX=θ. Which angle at A also equals θ, and which two base angles do the circles give?"] [note="The interior points X,Y lie on the arcs AD opposite C,B respectively. Indeed the part of each circle in its own triangle is just the vertices. Similarity implies ∠BAX=∠CAY=α−θ, hence ∠DAY=θ. The cyclic quadrilaterals give ∠BCX=∠CBY=θ."]
@view ceva [layers=main,-arcs,sides,-target,-alongS,-alongT,combX,-combY,-top,-bottom] [ask="Write φ=∠ABX=∠ACY and β=∠ABC, γ=∠ACB. What product of sines expresses concurrence of AX, BX and CX?"] [note="Trigonometric Ceva gives sin(α−θ) sin(β−φ) sin(γ−θ) = sin(α+θ) sinφ sinθ. One way to recall the formula is to multiply the three ratios of adjacent subtriangle areas."]
@view compare [layers=main,-arcs,sides,-target,-alongS,-alongT,-combX,combY,-top,-bottom] [ask="For X we got sin(α−θ) sin(β−φ) sin(γ−θ)=sin(α+θ) sinφ sinθ. Which terms switch for Y?"] [note="Read Ceva from C towards B. It interchanges β and γ. Cancelling common factors and subtracting gives sin(β−φ)sin(γ−θ)−sin(γ−φ)sin(β−θ)=sin(β−γ)sin(φ−θ)=0. Since β≠γ we get φ=θ."]
@view upper [layers=main,-arcs,sides,-target,-alongS,alongT,-combX,-combY,top,-bottom] [ask="Now φ=θ. Take BC horizontal with A above. The directions CX,BY are −θ,θ. What makes A,X,T,Y cyclic?"] [note="Use line directions modulo 180°. The angle from TX to TY is 2θ, matching ∠XAY. Also the direction of BX is β−θ and that of AX is β+α−θ, so ∠BXA=α. Set aside coincident intersections for the last check."]
@view lower [layers=main,arcs,-sides,-target,alongS,-alongT,-combX,-combY,-top,bottom] [ask="AXTY is cyclic. Directions BX,CY are β−θ,−γ+θ. Can you find a second circle by comparing ∠XSY with ∠XDY?"] [note="The first angle equals 2α+2θ modulo 180° since β+γ=180°−2α. The given circles give DX direction −α−θ from ∠CDX=∠CAX and DY direction α+θ from ∠BDY=∠BAY. Their difference matches, proving XSYD cyclic."]
@view chase [layers=main,-arcs,sides,target,-alongS,-alongT,-combX,-combY,top,bottom] [ask="Use both circles. Split ∠T Y X at YD. Can you turn the resulting sum into the angle from DS to AX?"] [note="∠TAX=∠TYX=∠BYD+∠DYX=∠BAD+∠DSX=∠BXA+∠DSX. Since SX is BX, this is the angle from DS to AX. Therefore AT and DS are parallel."]
@view limit [layers=main,-arcs,sides,target,-alongS,-alongT,combX,combY,-top,-bottom] [ask="We have parallel lines. What if BX and BY coincide, so one of the final circles loses a vertex?"] [note="Here β=2θ and S=Y,T=X. AX has direction β+α−θ=α+θ, exactly that of DY. If CX=CY instead, γ=2θ and S=X,T=Y. AY has direction β+α+θ≡−α−θ, that of DX. The two coincidences cannot occur together since β≠γ."]
# Similar triangles and the circles through an angle bisector
# Source: https://web.evanchen.cc/exams/TSTST-2024.pdf

A = (-2.25, 7.25) [label_angle=137, label_dist=17]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = intersect(segment(B, C), bisector(B, A, C)) [label_angle=245, label_dist=16]
ad = segment(A, D) [color=gray, dash=dashed]
u = circumcircle(A, B, D) [color=teal, layers=arcs]
v = circumcircle(A, C, D) [color=blue, layers=arcs]
w = reflect(homothety(u, A, dist(A, B)/dist(A, C)), line(A, D)) [hidden]
X = intersect(v, w, other(A))
Y = homothety(reflect(X, line(A, D)), A, dist(A, C)/dist(A, B))
ax = segment(A, X) [color=blue, layers=sides]
ay = segment(A, Y) [color=teal, layers=sides]
S = intersect(line(B, X), line(C, Y)) [label_angle=172, label_dist=9]
T = intersect(line(B, Y), line(C, X))
bs = segment(B, S) [color=blue, layers=alongS]
cs = segment(C, S) [color=teal, layers=alongS]
by = segment(B, Y) [layers=alongT]
cx = segment(C, X) [layers=alongT]
ds = line(D, S) [color=purple, layers=target]
at = line(A, T) [color=purple, layers=target]

bx = segment(B, X) [color=blue, layers=combX]
cxx = segment(C, X) [color=blue, layers=combX]

cy = segment(C, Y) [color=teal, layers=combY]
byy = segment(B, Y) [color=teal, layers=combY]

ut = circumcircle(A, X, Y) [color=teal, layers=top]
xy = segment(X, Y) [color=orange, layers=top]
claim on(T, ut)

vs = circumcircle(D, X, Y) [color=blue, layers=bottom]
dx = segment(D, X) [color=orange, layers=bottom]
dy = segment(D, Y) [color=orange, layers=bottom]
claim on(S, vs)
claim DS ∥ AT
