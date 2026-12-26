@version 2
@writeup "## IGO 2016 Elementary P5\n\nLet $ABCD$ be a convex quadrilateral with these properties: $\\angle ADC = 135^\\circ$ and $\\angle ADB - \\angle ABD = 2\\angle DAB = 4\\angle CBD$.\nIf $BC = \\sqrt2 CD$, prove that $AB = BC + AD$.\n"
@title "IGO 2016 Elementary P5"
# An angle difference in a convex quadrilateral

D = (-4, 0)
B = (4, 0)
θ = angle((3, 0), (0, 0), (3, 1))
A = intersect(rotate(ray(D, B), D, 90 + θ), rotate(ray(B, D), B, 3 * θ - 90))
C = intersect(rotate(ray(D, B), D, θ - 45), rotate(ray(B, D), B, θ))
q = polygon(A, B, C, D)
s = segment(D, B) [color=teal]
u = angle(A, D, C) [show, digits=0, color=teal]

claim BC + AD = AB
