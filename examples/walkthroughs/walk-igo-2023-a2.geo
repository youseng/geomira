@version 2
@writeup "## IGO 2023 Advanced P2\n\nLet $ABC$ be a triangle with incenter $I$. The lines $BI,CI$ intersect the sides $AC,AB$ at $X,Y$, respectively. Let $M$ be the midpoint of the arc $BAC$ of the circumcircle of $ABC$. Suppose that the quadrilateral $MXIY$ is cyclic. Prove that the area of the quadrilateral $MBIC$ equals the area of the pentagon $BCXIY$.\n"
@title "IGO 2023 Advanced P2 · Rotating two directions into one"
@layer heights [visible=false]
@layer spokes [visible=false]
@layer rotation [visible=false]
@layer compare [visible=false]
@view start [layers=main,-heights,-spokes,-rotation,-compare] [ask="Add the area of BIC to each target. Which three triangles with a common base remain?"] [note="On the left we get [MBC]. On the right, triangles BCX and BCY together cover the pentagon, with BIC counted twice. Thus we want [MBC] = [BCX]+[BCY]. It suffices to prove that the height of M is the sum of the heights of X and Y."]
@view heights [layers=main,heights,-spokes,-rotation,-compare] [ask="Write β = B/2, γ = C/2 and θ = β+γ. Why are the base angles of MBC both θ?"] [note="The inscribed angle BMC equals BAC. Since M is the midpoint of the arc, MB = MC. Thus the base angles equal (180°−A)/2 = θ. This also gives the directions of BM and CM relative to BC."]
@view turn [layers=main,-heights,spokes,-rotation,-compare] [ask="How does cyclicity of MXIY make a rotation through θ useful? Put A above BC with B on the left."] [note="The lines IX and IY have directions β and −γ modulo 180°. Thus the directed turn from MX to MY equals ∠XIY = −θ modulo 180°. Rotating MY counterclockwise by θ aligns it with MX."]
@view rotate [layers=main,-heights,spokes,rotation,-compare] [ask="Rotate C and Y about M through θ to C′ and Y′. Where do MC and CY point after the rotation?"] [note="Vector MC has direction −θ. Its image points horizontally right. CY has direction 180°−γ, so C′Y′ has direction 180°+β, opposite to BX. This produces a linear relation among the lengths we need."]
@view vectors [layers=main,-heights,-spokes,rotation,compare] [ask="Let a = MB, b = BX, c = CY. Use unit vectors e,u,v in directions 0°,β,θ. Why are bu−av and ae−cu parallel?"] [note="They are exactly the vectors MX and MY′. Their determinant is zero. Expanding gives −ab sin β + a² sin θ − ac sin γ = 0, since the turn from v to u is −γ."]
@view finish [layers=main,heights,-spokes,-rotation,compare] [ask="Divide by a. What do the three terms in a sin θ = b sin β + c sin γ measure?"] [note="These are the positive heights of M,X,Y above BC. Multiplication by BC/2 gives the needed area equality of the three triangles. Subtracting [BIC] recovers the original areas."]
@view check [layers=main,-heights,-spokes,rotation,-compare] [ask="Would the argument require M,X,Y′ to occur in a particular order?"] [note="No. The determinant detects parallel directions, including opposite senses. The final heights are measured from BC and are positive regardless of the order on MX."]
# Two angle bisectors and a cyclic quadrilateral

B = (-4, 0)
C = (4, 0)
# A is a numerical position. After dragging, M can leave the circle through X, I and Y.
# Guided lesson for igo-2023-a2
# Move A such that M lies on circle XIY
A = (-2, 5.069822272768111)
abc = polygon(A, B, C)
I = incenter(A, B, C)
X = intersect(line(B, I), segment(A, C))
Y = intersect(line(C, I), segment(A, B))
bx = segment(B, X) [color=blue]
cy = segment(C, Y) [color=blue]
ω = circumcircle(A, B, C) [color=gray]
M = intersect(ω, perp_bisector(B, C), same_side(A, line(B, C)))
u = circumcircle(X, I, Y) [color=teal]
mb = segment(M, B) [color=purple]
mc = segment(M, C) [color=purple]

hm = segment(M, foot(M, B, C)) [color=orange, width=2, layers=heights]
hx = segment(X, foot(X, B, C)) [color=blue, width=2, layers=heights]
hy = segment(Y, foot(Y, B, C)) [color=teal, width=2, layers=heights]

mx = segment(M, X) [color=blue, layers=spokes]
my = segment(M, Y) [color=teal, layers=spokes]

C' = rotate(C, M, angle(M, B, C)) [color=orange, layers=rotation]
Y' = rotate(Y, M, angle(M, B, C)) [color=teal, layers=rotation]
mc1 = segment(M, C') [color=orange, layers=rotation]
cy1 = segment(C', Y') [color=teal, layers=rotation]
my1 = line(M, Y') [color=teal, dash=dashed, layers=rotation]

mx1 = segment(M, X) [color=blue, width=2, layers=compare]
mb1 = segment(M, B) [color=purple, width=2, layers=compare]
bx1 = segment(B, X) [color=blue, width=2, layers=compare]
