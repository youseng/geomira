@version 2
@writeup "## IMO 2006 P1\n\nLet $ABC$ be a triangle with incentre $I$. A point $P$ in the interior of the triangle satisfies\n\n$$\n\\angle PBA + \\angle PCA = \\angle PBC + \\angle PCB.\n$$\n\nShow that $AP \\geq AI$, and that equality holds if and only if $P = I$.\n"
@title "IMO 2006 P1 · The nearest point on an arc"
@layer bisect [visible=false]
@layer locus [visible=false]
@layer outer [visible=false]
@layer radii [visible=false]
@layer link [visible=false]
@view split [layers=main,-bisect,-locus,-outer,-radii,-link] [ask="Let x = ∠PBC + ∠PCB. What do you get by adding the two halves of the given equality?"] [note="P is interior, so the four pieces add to ∠ABC + ∠BCA. Thus 2x = 180° − ∠A. Turn this information into one angle at the moving vertex P."]
@view fixed [layers=main,bisect,-locus,-outer,-radii,-link] [ask="Now ∠BPC = 90° + ∠A/2. Which familiar point sees BC at this same angle?"] [note="I does, by the angle bisectors at B and C. As P and I are on the same side of BC, P lies on the arc BIC through I of the circle through B, I and C. The case P = I already gives equality."]
@view center [layers=main,bisect,locus,-outer,-radii,-link] [ask="Which point on AI could be equidistant from B, I and C? Try extending AI to the circumcircle of ABC."] [note="Call the second intersection M. It bisects the arc BC away from A, so MB = MC. Show that triangle MIC is isosceles to locate the centre of the moving arc."]
@view radius [layers=main,-bisect,locus,outer,radii,-link] [ask="Compare ∠MCI and ∠CIM. How does this turn the variable distance AP into a triangle inequality?"] [note="∠MCI = ∠MCB + ∠BCI = ∠A/2 + ∠C/2, also the exterior angle ∠CIM of AIC. Thus MI = MC = MB = MP. The fixed centre M sits beyond I on ray AI."]
@view distance [layers=main,-bisect,locus,-outer,radii,link] [ask="AP + PM ≥ AM = AI + IM, so AP ≥ AI. Could the second crossing of line AI with the moving circle give equality?"] [note="Equality requires P on segment AM. Since I lies between A and M and MI is the radius, I is the only point of that circle on AM. The antipode lies beyond M."]
@view return [layers=main,bisect,locus,-outer,-radii,link] [ask="What makes the distance bound sharp? Check that the proposed point really satisfies the starting condition."] [note="At P = I each of the two angles at B and C is halved, which verifies the condition term by term. The nearest point on a circle can solve a constrained minimisation problem only if it belongs to the allowed part of the locus."]
# An interior point and a sum of angles

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
# θ and (β+γ)/2−θ must both fit between their corresponding sides.
# The half-width is half the smaller base angle. The sign σ follows reflection.
t = param(-1, 1, -0.54657358236611731)
β = angle(A, B, C)
γ = angle(B, C, A)
α = (β+γ)/2
m = (β+γ-sqrt((β-γ)*(β-γ)))/2
θ = (β+t*m)/2
σ = cos(angle(A, B, rotate(C, B, 90)))/sin(β)
P = intersect(rotate(ray(B, C), B, σ*θ), rotate(ray(C, B), C, σ*(θ-α)))
s_1 = segment(P, B) [color=teal]
s_2 = segment(P, C) [color=teal]
s_3 = segment(A, P) [color=blue]
s_4 = segment(A, I) [color=purple]

bi = segment(B, I) [color=orange, layers=bisect]
ci = segment(C, I) [color=orange, layers=bisect]

loc = circumcircle(B, I, C) [color=teal, dash=dashed, layers=locus]

big = circumcircle(A, B, C) [color=gray, dash=dashed, layers=outer]

M = intersect(line(A, I), circumcircle(A, B, C), other(A)) [color=purple, layers=radii]
mb = segment(M, B) [color=purple, layers=radii]
mc = segment(M, C) [color=purple, layers=radii]
mi = segment(M, I) [color=purple, layers=radii]

mp = segment(M, P) [color=orange, layers=link]
am = segment(A, M) [color=purple, dash=dashed, layers=link]

claim on(P, loc)
claim MB = MC
claim MI = MB
claim PM = IM
