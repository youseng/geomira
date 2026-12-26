@version 2
@writeup "## IMO 2002 P2\n\n$BC$ is a diameter of a circle center $O$. $A$ is any point on the circle with $\\angle AOC > 60^\\circ$. $EF$ is the chord which is the perpendicular bisector of $AO$. $D$ is the midpoint of the minor arc $AB$. The line through $O$ parallel to $AD$ meets $AC$ at $J$. Show that $J$ is the incenter of triangle $CEF$.\n"
@title "IMO 2002 P2"
# A chord on the perpendicular bisector of a radius

B = (-5, 0)
C = (5, 0)
O = midpoint(B, C)
ω = circle(O, B) [color=gray]
bc = segment(B, C)
A = on(ω, 140)
ao = segment(A, O) [color=gray]
m = perp_bisector(A, O) [hidden]
E = intersect(m, ω, along(-))
F = intersect(m, ω, other(E))
cef = polygon(C, E, F) [color=blue]
D = intersect(perp_bisector(A, B), ω, opposite_side(C, line(A, B)))
ad = segment(A, D) [color=teal]
ac = segment(A, C)
g = parallel(O, line(A, D)) [color=teal]
J = intersect(g, ac)

claim J = incenter(C, E, F)
