@version 2
@writeup "## IGO 2021 Intermediate P1\n\nLet $ABC$ be a triangle with $AB = AC$. Let $H$ be the orthocenter of $ABC$. Point $E$ is the midpoint of $AC$ and point $D$ lies on the side $BC$ such that $3CD = BC$. Prove that $BE \\perp HD$.\n"
# Explore with A. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2021 Intermediate P1 · Finding a second triangle for the orthocentre"
@layer axis [visible=false]
@layer centre [visible=false]
@layer compare [visible=false]
@layer altitude [visible=false]
@layer finish [visible=false]
@view start [layers=main,-axis,-centre,-compare,-altitude,-finish] [ask="BE is a median, and D divides BC in thirds. Where else do thirds appear when we draw a second median?"] [note="A triangle’s centroid divides every median in the ratio 2 to 1 from the vertex. Let M be the midpoint of BC. Since AB = AC, the median AM is also an altitude. It therefore contains both the centroid and H."]
@view thirds [layers=main,axis,centre,-compare,-altitude,-finish] [ask="Let G be the intersection of AM and BE. Compare BG/BE and BD/BC. What does this suggest in triangle BEC?"] [note="Because G is the centroid, BG/BE = 2/3. Because CD is one third of BC, BD/BC = 2/3 as well. The same dilation about B sends E to G and C to D. Thus GD ∥ EC."]
@view parallel [layers=main,axis,centre,compare,-altitude,-finish] [ask="GD ∥ EC, so GD ∥ AC. Which altitude of ABC also serves as an altitude of BGD? Where must it pass?"] [note="The altitude from B in ABC passes through H and is perpendicular to AC. Hence it is perpendicular to GD as well. It is the altitude from B in the smaller triangle BGD."]
@view second [layers=main,axis,centre,compare,altitude,-finish] [ask="The altitude from B passes through H. Which line through G is perpendicular to BD? What is H for triangle BGD?"] [note="The axis AM is perpendicular to BC and hence to BD. It contains G and H, so H is on the altitude from G as well. Thus H is the orthocentre of BGD and lies on the third altitude, from D."]
@view finish [layers=main,axis,centre,compare,-altitude,finish] [ask="DH is perpendicular to BG, which gives DH ⟂ BE. Does this still work if the original triangle is equilateral or obtuse?"] [note="In the equilateral case H = G. The altitude from G is still the axis AM, and GD is perpendicular to BG. For an obtuse triangle the altitude lines simply meet outside ABC. None of the steps requires H to be inside."]
# An orthocenter and a trisection point

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 7/10)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
E = midpoint(A, C) [label_angle=250]
D = divide(C, B, 1/3)
be = segment(B, E) [color=blue]
hd = segment(H, D) [color=teal, layers=finish]
a = mark_angle(A, B, C)
b = mark_angle(B, C, A)
c = mark_segment(A, E, 2) [color=teal]
d = mark_segment(E, C, 2) [color=teal]

M = midpoint(B, C) [color=orange, layers=axis]
am = line(A, M) [color=orange, dash=dashed, layers=axis]
be2 = segment(B, E) [color=blue, width=2, layers=axis]

G = intersect(am, be) [color=orange, layers=centre]
bg = segment(B, G) [color=blue, width=3, layers=centre]
bd = segment(B, D) [color=teal, width=3, layers=centre]

bgd = polygon(B, G, D) [color=purple, layers=compare]
gd = segment(G, D) [color=purple, width=2, layers=compare]
ec = segment(E, C) [color=purple, width=2, layers=compare]

J = foot(B, line(A, C)) [color=orange, layers=altitude]
bj = line(B, H) [color=orange, layers=altitude]
right = mark_right(B, J, C) [color=orange, layers=altitude]

hd2 = line(H, D) [color=teal, width=2, layers=finish]
R = foot(D, be) [color=teal, layers=finish]
drr = mark_right(D, R, B) [color=teal, layers=finish]
