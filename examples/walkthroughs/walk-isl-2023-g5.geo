@version 2
@writeup "## ISL 2023 G5\n\nLet $ABC$ be an acute-angled triangle with circumcircle $\\omega$ and circumcentre $O$. Points $D\\ne B$ and $E\\ne C$ lie on $\\omega$ such that $BD\\perp AC$ and $CE\\perp AB$. Let $CO$ meet $AB$ at $X$, and $BO$ meet $AC$ at $Y$.\n\nProve that the circumcircles of triangles $BXD$ and $CYE$ have an intersection on line $AO$.\n"
@title "ISL 2023 G5 · Reflecting a circle onto itself"
@layer axis [visible=false]
@layer pair [visible=false]
@layer image [visible=false]
@layer blue [visible=false]
@layer green [visible=false]
@view mirror [layers=main,-axis,-pair,-image,-blue,-green] [ask="Focus on chord BD. Which mirror through O swaps its endpoints and therefore preserves every circle through B and D?"] [note="The mirror is the perpendicular bisector of BD, parallel to AC. Every circle through B and D has its centre on this line. Thus reflection keeps the circle through B, X and D fixed as a set."]
@view rays [layers=main,axis,-pair,-image,-blue,-green] [ask="The mirror is parallel to AC. Since OA = OC, what happens to the line AO under reflection?"] [note="The perpendicular bisector of AC swaps A and C. Our mirror is perpendicular to that bisector at O, so its reflection differs by a half-turn. It sends line AO to CO, the line through X. This lets us test a point of AO on the easier line CO."]
@view candidate [layers=main,axis,pair,-image,-blue,-green] [ask="The mirror sends AO to CO. Where could we choose Z on AO symmetrically in B and C? Try the circle BOC."] [note="Take its other intersection Z with AO. The tangent at O to this circle is parallel to BC. Since O is inside ABC, ray OA points away from the circle and Z is on the opposite ray. Reflect Z to P on ray OC. Then C and X are on opposite sides of O, so P differs from X."]
@view turn [layers=main,axis,pair,image,-blue,-green] [ask="Reflect Z, the second crossing of AO with circle BOC, to P. Which angle of the circle BOC equals ∠DPX?"] [note="Use directed angles modulo 180°. The line PX is PO. Reflection reverses turns, so ∠DPX = ∠DPO = ∠OZB. On circle BOC this is ∠OCB. We want to compare with ∠DBX to put P on circle BXD."]
@view compare [layers=main,axis,pair,image,blue,-green] [ask="We need ∠OCB = ∠DBX. How does each relate to ∠BAC?"] [note="Orient ABC counterclockwise. Since OB = OC and ∠BOC = 2∠BAC, ∠OCB is 90° − ∠BAC. Turning from BD to BA gives the same angle since BD ⟂ AC and X lies on AB. Thus ∠DPX = ∠DBX and P lies on circle BXD."]
@view return [layers=main,axis,pair,-image,blue,-green] [ask="P lies on circle BXD. What happens when we reflect back, and why can we repeat the argument?"] [note="The circle is invariant under this reflection, so it contains Z. Exchanging B and C also exchanges D with E, X with Y, and the mirror with the line through O parallel to AB. The circle BOC and the candidate Z stay unchanged."]
@view check [layers=main,-axis,pair,-image,blue,green] [ask="The same Z lies on both circles and on AO. Why was a single symmetric candidate more useful than two separate intersections?"] [note="The mirrored argument puts Z on circle CYE as well. Choosing Z from the unchanged circle BOC avoids any need to match branches when each target circle cuts AO twice."]
# Two altitudes and the circumcentre

A = (-1.6, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω"]
O = center(ω)
D = intersect(perp(B, line(A, C)), ω, other(B))
E = intersect(perp(C, line(A, B)), ω, other(C))
X = intersect(line(C, O), line(A, B))
Y = intersect(line(B, O), line(A, C))
s_1 = segment(B, D) [color=blue]
s_2 = segment(C, X) [color=blue]
s_3 = segment(C, E) [color=teal]
s_4 = segment(B, Y) [color=teal]
u = circumcircle(B, X, D) [color=blue, layers=blue]
v = circumcircle(C, Y, E) [color=teal, layers=green]
m = line(A, O) [color=purple, layers=pair]

l = parallel(O, line(A, C)) [color=orange, dash=dashed, layers=axis]

w = circumcircle(B, O, C) [color=orange, layers=pair]
Z = intersect(w, m, other(O)) [color=purple, layers=pair]

P = reflect(Z, l) [color=orange, layers=image]
xp = segment(X, P) [color=blue, layers=image]
pd = segment(P, D) [color=blue, layers=image]
zb = segment(Z, B) [color=teal, layers=image]
