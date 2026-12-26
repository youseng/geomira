@version 2
@writeup "## ISL 2009 G7\n\nLet $ABC$ be a triangle with incenter $I$ and let $X$, $Y$ and $Z$ be the incenters of the triangles $BIC$, $CIA$ and $AIB$, respectively. Let the triangle $XYZ$ be equilateral.\n\nProve that $ABC$ is equilateral too.\n"
@title "ISL 2009 G7 · Ordering the sides of the inner triangle"
@layer given [visible=true]
@layer rays [visible=false]
@layer feet [visible=false]
@layer compare [visible=false]
@layer extra [visible=false]
@view start [layers=main,given,-rays,-feet,-compare,-extra] [ask="Set α, β, γ equal to a quarter of the angles A,B,C. In the triangles around I, which angles now measure 45° + α?"] [note="As ∠BIC = 180° − 2β − 2γ = 90° + 2α, its bisector IX gives ∠BIX = ∠XIC = 45° + α. Similarly ∠CIY = ∠YIA = 45° + β and ∠AIZ = ∠ZIB = 45° + γ. Up to the final comparison we need no equality of lengths in XYZ."]
@view angles [layers=main,given,rays,-feet,-compare,-extra] [ask="Adding adjacent halves gives ∠ZIX = 135° − β and ∠YIZ = 135° − α. To compare ZX and ZY, how can we relate IX and IY?"] [note="Look at C. The rays CX and CY make equal angles γ with CI on opposite sides, so I is equidistant from the lines CX and CY. Express these two distances in triangles CXI and CYI."]
@view lengths [layers=main,given,rays,feet,-compare,-extra] [ask="∠CXI = 90° + β and ∠CYI = 90° + α. What proportionality follows from the equal distances from I?"] [note="For example ∠CXI = 180° − γ − (45° + α) = 90° + β. The distances to CX and CY are IX cos β and IY cos α. Equating them gives IX/cos α = IY/cos β. Cycling around the vertices also gives IZ/cos γ equal to this same positive scale."]
@view cosines [layers=main,given,rays,-feet,compare,-extra] [ask="Choose units so IX = cos α, IY = cos β and IZ = cos γ. Subtract the cosine laws for ZX² and ZY². What cancels?"] [note="The IZ² terms cancel. The result is ZX² − ZY² = cos²α − cos²β − 2 cos γ [cos α cos(135° − β) − cos β cos(135° − α)]. We want the sign of this difference, so try to factor out sin(α − β)."]
@view factor [layers=main,given,-rays,-feet,compare,-extra] [ask="The bracket simplifies to sin(β − α)/√2. Can you factor the difference using α + β + γ = 45°?"] [note="Expand cos(135° − t) = (sin t − cos t)/√2 to see the bracket. Also cos²α − cos²β = sin(α + β) sin(β − α). So ZX² − ZY² = [√2 cos γ − sin(α + β)] sin(α − β). Since γ = 45° − (α + β), the square bracket equals cos(α + β)."]
@view finish [layers=main,given,rays,-feet,-compare,-extra] [ask="ZX² − ZY² = cos(α + β) sin(α − β). Why does equilateral XYZ force equilateral ABC?"] [note="The cosine is positive because 0° < α + β < 45°. If ZX = ZY then sin(α − β) = 0, so α = β in the allowed range. Another equality of sides gives β = γ by the same calculation. All three angles of ABC are therefore 60°."]
@view transfer [layers=main,-given,-rays,-feet,-compare,extra] [ask="Now drop the equilateral condition. In this new example A is larger than B. Which side of XYZ should be longer, ZX or ZY?"] [note="The identity used only the incenter conditions, with an overall positive factor if we undo the chosen scale. The sign of ZX² − ZY² is the sign of α − β. As A > B, we obtain ZX > ZY."]

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60) [layers=given]
abc = polygon(A, B, C) [layers=given]
I = incenter(A, B, C) [layers=given]
s_1 = segment(A, I) [color=gray, layers=given]
s_2 = segment(B, I) [color=gray, layers=given]
s_3 = segment(C, I) [color=gray, layers=given]
X = incenter(B, I, C) [layers=given]
Y = incenter(C, I, A) [layers=given]
Z = incenter(A, I, B) [layers=given]
q = polygon(X, Y, Z) [color=teal, layers=given]

ix = segment(I, X) [color=orange, layers=rays]
iy = segment(I, Y) [color=orange, layers=rays]
iz = segment(I, Z) [color=orange, layers=rays]

cx = segment(C, foot(I, C, X)) [color=blue, layers=feet]
cy = segment(C, foot(I, C, Y)) [color=blue, layers=feet]
dx = segment(I, foot(I, C, X)) [color=purple, width=2, layers=feet]
dy = segment(I, foot(I, C, Y)) [color=purple, width=2, layers=feet]

zx = segment(Z, X) [color=purple, width=2, layers=compare]
zy = segment(Z, Y) [color=blue, width=2, layers=compare]

A_2 = (1.6, 4.8) [label="A", layers=extra]
tri = polygon(A_2, B, C) [layers=extra]
I_2 = incenter(A_2, B, C) [label="I", label_angle=325, label_dist=9, layers=extra]
a2i = segment(A_2, I_2) [color=gray, layers=extra]
b2i = segment(B, I_2) [color=gray, layers=extra]
c2i = segment(C, I_2) [color=gray, layers=extra]
X_2 = incenter(B, I_2, C) [label="X", layers=extra]
Y_2 = incenter(C, I_2, A_2) [label="Y", layers=extra]
Z_2 = incenter(A_2, I_2, B) [label="Z", layers=extra]
x2y = segment(X_2, Y_2) [color=teal, layers=extra]
z2x = segment(Z_2, X_2) [color=purple, width=2, layers=extra]
z2y = segment(Z_2, Y_2) [color=blue, width=2, layers=extra]
