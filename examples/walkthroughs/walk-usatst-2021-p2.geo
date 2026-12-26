@version 2
@writeup "## USA TST 2021 P2\n\nPoints $A, V_1, V_2, B, U_2, U_1$ lie fixed on a circle $\\Gamma$, in that order, and such that $BU_2>AU_1>BV_2>AV_1$.\n\nLet $X$ be a variable point on the arc $V_1V_2$ of $\\Gamma$ not containing $A$ or $B$. Line $XA$ meets line $U_1V_1$ at $C$, while line $XB$ meets line $U_2V_2$ at $D$. Let $O$ and $\\rho$ denote the circumcenter and circumradius of $\\triangle XCD$, respectively.\n\nProve there exists a fixed point $K$ and a real number $c$, independent of $X$, for which $OK^2-\\rho^2=c$ always holds regardless of the choice of $X$.\n"
@title "USA TST 2021 P2 · Balancing powers with signed areas"
@layer powers [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer joined [visible=false]
@layer balance [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-powers,-first,-second,-joined,-balance,-result] [ask="For a variable point Z, subtract its power to Γ from its power to the circle XCD. Why is this difference affine in Z?"] [note="Call the difference f. In coordinates each power is a squared distance minus a constant, and the quadratic terms cancel. Since X lies on both circles, f(X) = 0. It will suffice to find a fixed K where f(K) is constant. Adding back its power to Γ then gives the requested c."]
@view step_2 [layers=main,powers,-first,-second,-joined,-balance,-result] [ask="The two chords through X give f(A) = AX·AC and f(B) = BX·BD. How can we express f(K) using triangle ABX?"] [note="C and D lie on the two chord segments by the cyclic order. For any K, affine interpolation gives f(K) = [KBX]f(A)/[ABX] + [AKX]f(B)/[ABX], with signed areas. The third term vanishes at X. We want the area ratios to cancel the moving lengths."]
@view step_3 [layers=main,powers,first,-second,-joined,-balance,-result] [ask="Draw AP parallel to U₁V₁ with P on Γ. Why is PX·AC constant, and where is P on the circle?"] [note="Parallel chords put P on the arc AU₁ nearest A. In angular coordinates increasing from A in the stated order, P has parameter (angle to V₁) − (angle from U₁ back to A), negative since AU₁ > AV₁. Here the relevant arc lengths have sum less than one turn, so the chord comparison gives the same order. Now PX = 2R sin ∠PAX for fixed radius R, and AC sin ∠PAX is the fixed distance from A to U₁V₁. Thus PX·AC is fixed."]
@view step_4 [layers=main,-powers,first,second,-joined,-balance,-result] [ask="Similarly take BQ parallel to U₂V₂, giving QX·BD constant. Which choice of K puts PX and QX into the area ratios?"] [note="The same chord comparison puts Q on arc BU₂. The order A,B,Q,P ensures BP and AQ meet inside Γ. Take K at that intersection. Both area ratios are positive because K is on the A side of BX and the B side of AX. Now compute each ratio using the angle at its fixed endpoint."]
@view step_5 [layers=main,-powers,first,second,joined,-balance,-result] [ask="For K on BP, why is [KBX]/[ABX] = BK·PX/(AB·AX)?"] [note="Cancel the common side BX in the area formulas. The result is BK sin ∠PBX divided by AB sin ∠ABX. On Γ these sines are PX/(2R) and AX/(2R). Similarly [AKX]/[ABX] = AK·QX/(AB·BX)."]
@view step_6 [layers=main,-powers,first,second,joined,balance,-result] [ask="Substitution gives f(K) = (BK·PX·AC + AK·QX·BD)/AB. Which factors can still vary?"] [note="The pairs PX·AC and QX·BD are fixed by the two parallels. All remaining lengths are fixed outright. Hence f(K) is independent of X. The key was to locate K using the extra chords, so each term could cancel separately."]
@view step_7 [layers=main,-powers,first,second,joined,-balance,result] [ask="Why does a constant difference of powers give exactly the desired relation involving O and ρ?"] [note="Power to XCD is OK² − ρ². It equals f(K) plus the fixed power of K to Γ. Taking their constant sum as c proves the assertion for every allowed X."]
# A moving point and the circumcircle of two intersections
# Source: https://web.evanchen.cc/exams/IMO-2021-TST.pdf

Γ = circle((0, 0), 4) [color=gray, label="Γ"]
A = on(Γ, 31)
V_1 = on(Γ, 77)
V_2 = on(Γ, 158)
B = on(Γ, 219)
U_2 = on(Γ, 296)
U_1 = on(Γ, 324)
X = on(Γ, 112)
xa = segment(X, A) [color=blue]
xb = segment(X, B) [color=blue]
u = segment(U_1, V_1) [color=teal]
v = segment(U_2, V_2) [color=teal]
C = intersect(line(X, A), line(U_1, V_1))
D = intersect(line(X, B), line(U_2, V_2))
cd = segment(C, D)
w = circumcircle(X, C, D) [color=purple]
O = center(w)
ρ = radius(w)
oc = segment(O, C) [color=purple, dash=dashed]
# Slide X along the arc between V_1 and V_2 that avoids A and B.

first_AC = segment(A, C) [color=orange, layers=powers]
first_AX = segment(A, X) [color=orange, layers=powers]
first_BD = segment(B, D) [color=orange, layers=powers]
first_BX = segment(B, X) [color=orange, layers=powers]

P = intersect(Γ, parallel(A, u), other(A)) [color=blue, layers=first]
side_AP = segment(A, P) [color=blue, layers=first]
side_PX = segment(P, X) [color=blue, layers=first]

Q = intersect(Γ, parallel(B, v), other(B)) [color=teal, layers=second]
side_BQ = segment(B, Q) [color=teal, layers=second]
side_QX = segment(Q, X) [color=teal, layers=second]

K = intersect(line(B, P), line(A, Q)) [color=orange, layers=joined]
cross_BP = segment(B, P) [color=orange, layers=joined]
cross_AQ = segment(A, Q) [color=orange, layers=joined]
cross_KX = segment(K, X) [color=orange, layers=joined]

total_AK = segment(A, K) [color=purple, layers=balance]
total_BK = segment(B, K) [color=purple, layers=balance]
total_AC = segment(A, C) [color=purple, layers=balance]
total_BD = segment(B, D) [color=purple, layers=balance]

power_OK = segment(O, K) [color=purple, layers=result]
