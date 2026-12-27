@version 2
@writeup "## IMO 2018 P1\n\nLet $\\Gamma$ be the circumcircle of acute-angled triangle $ABC$. Points $D$ and $E$ lie on segments $AB$ and $AC$, respectively, such that $AD = AE$. The perpendicular bisectors of $BD$ and $CE$ intersect the minor arcs $AB$ and $AC$ of $\\Gamma$ at points $F$ and $G$, respectively.\n\nProve that the lines $DE$ and $FG$ are parallel (or are the same line).\n"
@title "IMO 2018 P1 · Translate the angle bisector"
@layer axis [visible=false]
@layer base [visible=false]
@layer radii [visible=false]
@layer finish [visible=false]
@view read [layers=main,-axis,-base,-radii,-finish] [ask="AD = AE gives a simple perpendicular to DE. Which direction should be the mirror axis of the chord FG?"] [note="The internal bisector of ∠BAC is the perpendicular bisector of DE. The corresponding axis for FG must pass through the circumcentre O, so translate the direction of the first axis there."]
@view move [layers=main,axis,-base,-radii,-finish] [ask="Draw through O a parallel to the angle bisector. If it exchanges F and G by reflection, what more do we need?"] [note="Nothing else. Both chords will be perpendicular to parallel lines, which also covers the case of coincident supporting lines. Instead of reflecting the whole triangle, compare two components of the radius vectors."]
@view offsets [layers=main,-axis,base,-radii,-finish] [ask="Let M and N bisect AB and AC, and let K and L bisect BD and CE. Can you express MK and NL using the one given equality?"] [note="Along AB, AK = (AB + AD)/2 and AM = AB/2, so MK = AD/2 directed towards B. Likewise NL = AE/2 towards C. Make sure the class uses the signs as well as the lengths."]
@view radii [layers=main,-axis,base,radii,-finish] [ask="OF projects to MK along AB. What fixes its component perpendicular to AB? Repeat on the other side."] [note="O projects to M because OA = OB. F projects to K because FB = FD. The component normal to AB has magnitude √(R² − MK²). The acute triangle places O inside, while F is on the minor arc outside the side AB. Thus the component points outwards."]
@view reflect [layers=main,axis,-base,radii,-finish] [ask="The two radii have the same forward and outward components in the two side directions. Which reflection takes one to the other?"] [note="Reflection in the translated bisector swaps the direction from A to B with that from A to C, and the outer normal of AB with the outer normal of AC. Since MK = NL and OF = OG, it carries F to G."]
@view finish [layers=main,axis,-base,-radii,finish] [ask="Both segments are normal to the same direction. If a different crossing of one perpendicular bisector were used, what would fail?"] [note="DE and FG have parallel supporting directions, possibly the same line. Choosing the other crossing reverses the normal component of that radius. The length calculation alone would not detect that error."]
# Parallel or coincident lines

A = (-6/5, 11/2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
O = center(Γ)
D = on(segment(A, B), 7/20)
# Require 0 < AD < min(AB, AC) for both perpendicular bisectors.
E = intersect(segment(A, C), circle(A, D), near(A))
f = perp_bisector(B, D) [color=gray]
g = perp_bisector(C, E) [color=gray]
F = intersect(f, Γ, on_arc(A, B, not C))
G = intersect(g, Γ, on_arc(A, C, not B))
de = line(D, E) [color=teal]
fg = line(F, G) [color=teal]

bisa = bisector(B, A, C) [color=orange, dash=dashed, layers=axis]
saxis = parallel(O, bisa) [color=purple, dash=dashed, layers=axis]

M = midpoint(A, B) [layers=base]
N = midpoint(A, C) [layers=base]
K = midpoint(B, D) [layers=base]
L = midpoint(C, E) [layers=base]
mk = segment(M, K) [color=orange, layers=base]
nl = segment(N, L) [color=orange, layers=base]
om = segment(O, M) [color=purple, dash=dashed, layers=base]
onl = segment(O, N) [color=purple, dash=dashed, layers=base]

ofr = segment(O, F) [color=blue, layers=radii]
ogr = segment(O, G) [color=blue, layers=radii]

d1 = segment(D, E) [color=orange, layers=finish]
d2 = segment(F, G) [color=orange, layers=finish]

claim MK = NL
claim ∡(DE, FG) = 0
