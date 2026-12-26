@version 2
@writeup "## ISL 2017 G6\n\nLet $n\\ge3$ be an integer. Two regular $n$-gons $\\mathcal{A}$ and $\\mathcal{B}$ are given in the plane.\n\nProve that the vertices of $\\mathcal{A}$ that lie inside $\\mathcal{B}$ or on its boundary are consecutive.\n\n(That is, prove that there exists a line separating those vertices of $\\mathcal{A}$ that lie inside $\\mathcal{B}$ or on its boundary from the other vertices of $\\mathcal{A}$.)\n"
@title "ISL 2017 G6 · Which sides can exclude a vertex?"
@layer blue [visible=false]
@layer test [visible=false]
@layer next [visible=false]
@layer centers [visible=false]
@layer normals [visible=false]
@layer outside [visible=false]
@layer divide [visible=false]
@view start [layers=main,-blue,-test,-next,-centers,-normals,-outside,-divide] [ask="A vertex is outside the teal polygon if it fails at least one side test. What shape does one failed set have on the blue circle?"] [note="Orient each side with its unit normal pointing out of the teal polygon. Failure means lying in the open half-plane beyond that side. On a circle this selects one arc, possibly everything or nothing. So the blue vertices excluded by one side form one consecutive block in cyclic order."]
@view test [layers=main,blue,test,-next,-centers,-normals,-outside,-divide] [ask="The side B₃B₄ excludes A₁,A₂,A₃ here. Which one has the largest outward projection, and how can we find it in any example?"] [note="Here A₂ projects farthest out. In general write U and V for the blue and teal centers and uᵢ for the outward unit normal of side i. Pick a blue vertex Pᵢ maximizing (Pᵢ − U)·uᵢ. On a circle this is a vertex whose radius is closest in direction to uᵢ."]
@view rotate [layers=main,blue,test,next,-centers,-normals,-outside,-divide] [ask="Each side normal turns by 360°/n. How can we pick the maximizers Pᵢ so they run through the blue vertices in order?"] [note="Choose one maximizer for the first side, resolving a possible tie arbitrarily. Rotate it about U by 360°/n each time, following the order of the normals. This preserves the dot product. Hence h = (Pᵢ − U)·uᵢ is constant, and the chosen Pᵢ advance by exactly one vertex per side."]
@view distance [layers=main,blue,-test,next,centers,-normals,-outside,-divide] [ask="For outward unit normals uᵢ, h = (Pᵢ − U)·uᵢ is constant. If the side is at distance r from V, when does it exclude a vertex?"] [note="The largest projection from V is (Pᵢ − V)·uᵢ = h + (U − V)·uᵢ. At least one vertex is excluded by this side exactly when this maximum exceeds r. Call a side active if it excludes a vertex. Its maximizer then belongs to the excluded block for that side."]
@view arc [layers=main,blue,-test,-next,centers,normals,-outside,-divide] [ask="Active sides satisfy (U − V)·uᵢ > r − h. Why do their normals occur in a single cyclic block?"] [note="The unit normals sit on a circle. Their test is a single open half-plane cut on this circle, just like the first side test. The active directions are consecutive. If U = V then the left side is constant and every direction or no direction passes. Here the active sides are B₃B₄, B₄B₅ and B₅B₆."]
@view combine [layers=main,blue,-test,-next,centers,normals,outside,-divide] [ask="The chosen maximizers for active sides are consecutive. Why can the union of all the excluded blocks have no gaps?"] [note="Think of neighboring vertices as joined by edges. The chosen maximizers give a connected chain and each excluded block is connected and contains its chosen maximizer. Their union is connected. The union consists precisely of the outside vertices since the teal polygon is the intersection of its closed side half-planes."]
@view finish [layers=main,-blue,-test,-next,-centers,-normals,outside,divide] [ask="The remaining vertices are one block too. Where can we draw a separating line? What happens to vertices on the boundary?"] [note="An empty or full block allows a line outside the figure. Otherwise join the midpoints of the two blue sides where membership changes. The line cuts the convex polygon there, placing the two chains strictly on opposite sides. A blue vertex on the teal boundary never lies beyond a side, so it stays in the inside block."]
# Two overlapping regular polygons

# Two regular heptagons.
U = (-1.5, 0) [layers=blue]
V = (2, 1) [label_angle=326, label_dist=10, layers=centers]
A_1 = (-1, 4)
A_2 = rotate(A_1, U, 360/7)
A_3 = rotate(A_1, U, 720/7)
A_4 = rotate(A_1, U, 1080/7)
A_5 = rotate(A_1, U, 1440/7)
A_6 = rotate(A_1, U, 1800/7)
A_7 = rotate(A_1, U, 2160/7)
a = polygon(A_1, A_2, A_3, A_4, A_5, A_6, A_7) [color=blue]
B_1 = (6.3, 1.8)
B_2 = rotate(B_1, V, 360/7)
B_3 = rotate(B_1, V, 720/7)
B_4 = rotate(B_1, V, 1080/7)
B_5 = rotate(B_1, V, 1440/7) [label_angle=240, label_dist=9]
B_6 = rotate(B_1, V, 1800/7)
B_7 = rotate(B_1, V, 2160/7)
b = polygon(B_1, B_2, B_3, B_4, B_5, B_6, B_7) [color=teal]

ring = circle(U, A_1) [color=blue, dash=dashed, layers=test]
t3 = line(B_3, B_4) [color=orange, layers=test]
part1 = segment(A_1, A_2) [color=orange, width=3, layers=test]
part2 = segment(A_2, A_3) [color=orange, width=3, layers=test]

t4 = line(B_4, B_5) [color=purple, layers=next]
r2 = segment(U, A_2) [color=orange, layers=next]
r3 = segment(U, A_3) [color=purple, layers=next]

uv = segment(U, V) [color=teal, width=2, layers=centers]

n3 = segment(V, midpoint(B_3, B_4)) [color=orange, width=2, layers=normals]
n4 = segment(V, midpoint(B_4, B_5)) [color=orange, width=2, layers=normals]
n5 = segment(V, midpoint(B_5, B_6)) [color=orange, width=2, layers=normals]
r = circle(V, midpoint(B_3, B_4)) [color=orange, dash=dashed, layers=normals]

run1 = segment(A_1, A_2) [color=orange, width=3, layers=outside]
run2 = segment(A_2, A_3) [color=orange, width=3, layers=outside]
run3 = segment(A_3, A_4) [color=orange, width=3, layers=outside]
run4 = segment(A_4, A_5) [color=orange, width=3, layers=outside]

cut = line(midpoint(A_7, A_1), midpoint(A_5, A_6)) [color=purple, dash=dashed, layers=divide]
left = segment(A_6, A_7) [color=teal, width=3, layers=divide]
