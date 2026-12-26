@version 2
@writeup "## IGO 2016 Advanced P5\n\nDo there exist six points $X_1,X_2,Y_1, Y_2,Z_1,Z_2$ in the plane such that all of the triangles $X_iY_jZ_k$ are similar for $1\\leq i, j, k \\leq 2$?\n"
@title "IGO 2016 Advanced P5 · Build eight shapes from one pattern of side lengths"
@layer trial [visible=true]
@layer seed [visible=false]
@layer flip [visible=false]
@layer inner [visible=false]
@layer six [visible=false]
@layer original [visible=false]
@layer other [visible=false]
@layer edges [visible=false]
@layer shift [visible=false]
@layer last [visible=false]
@layer compare [visible=false]
@view read [layers=main,trial,-seed,-flip,-inner,-six,-original,-other,-edges,-shift,-last,-compare] [ask="These six trial points give no guarantee. If side lengths are powers of a common base, how could you recognize similarity?"] [note="Similar triangles may permute the roles of their vertices. For powers of a base, the sorted triples of exponents need only differ by a common shift. Seek a construction where this happens for every choice."]
@view base [layers=main,-trial,seed,-flip,-inner,-six,original,-other,-edges,-shift,-last,-compare] [ask="Try squared lengths 1,q²,q³. For 2/3 < q < 1 why can we draw this triangle? Write Y₂=0, X₁=e, Z₂=e+f."] [note="Scale Y₂Z₂ to 1. Choose independent vectors with |e|²=q², |f|²=q³ and |e+f|=1. The only difficult triangle inequality is q+q√q>1, true already at 2/3. So 2e·f=1−q²−q³. We will select q by the last distance."]
@view half [layers=main,-trial,seed,flip,-inner,-six,original,other,-edges,-shift,-last,-compare] [ask="Half-turn the triangle around the midpoint of Y₂Z₂. We obtain X₂=f. How many side lengths now come for free?"] [note="The opposite edges of the resulting parallelogram agree. Two of the eight triangles already have the desired pattern. The remaining points should repeat the same trick by translation."]
@view weights [layers=main,-trial,seed,flip,inner,-six,-original,-other,edges,-shift,-last,-compare] [ask="Put Z₁=w=q³e+q²f. Use 2e·f=1−q²−q³. What are |w|², |w−e|² and |w−f|²?"] [note="The weights are the squared lengths of the opposite vectors. Expansion gives |w|²=q⁵(q³+q²+2e·f)=q⁵. Subtracting 2w·e and adding q² gives |w−e|²=q⁴. Similarly |w−f|²=q⁶."]
@view shift [layers=main,-trial,seed,flip,inner,six,-original,-other,edges,shift,-last,-compare] [ask="Set Y₁=w+f. Three distances are copies. What value should the last one, |Y₁−X₁|², take?"] [note="We get |Y₁−X₂|²=q⁵, |Y₁−Z₁|²=q³ and |Y₁−Z₂|²=q⁴. The triangle X₁Y₁Z₁ now wants exponents 1,3,4. Thus |w+f−e|² should be q. Expanding gives q⁵+3q³+q²+q⁴−q⁶−1."]
@view choose [layers=main,-trial,seed,flip,inner,six,-original,-other,-edges,-shift,last,-compare] [ask="Subtract q and factor. Why does choosing the root of q³+q=1 in (2/3,1) close the construction?"] [note="The difference is −(q³+q−1)(q³−q²−2q−1). The first factor increases and changes sign on the interval. The diagram constructs this root using the nonzero crossing of y=x² and x²+y²=x. Coefficients in the independent basis e,f distinguish all six points."]
@view table [layers=main,-trial,seed,flip,inner,six,-original,-other,-edges,-shift,last,compare] [ask="The squared-length exponent rows for XY are (1,2),(5,3), for YZ (3,4),(5,0), for XZ (4,3),(6,2). What about 121 and 212?"] [note="For 121 the three exponents are 2,5,4, and for 212 they are 5,4,2. Both sort to (2,4,5), just (0,2,3) shifted by 2. The order of vertices in the similarity is allowed to change."]
@view finish [layers=main,-trial,seed,flip,inner,six,original,other,-edges,-shift,-last,compare] [ask="All eight triples are shifted copies of (0,2,3). Why does that prove existence even when the vertex labels change roles?"] [note="For 111,112,121,122,211,212,221,222 the shifts are respectively 1,1,2,0,3,2,3,0. After square roots this multiplies all three lengths by the same factor for each triangle. SSS proves the required similarities and ensures none is degenerate."]

# The first view is a trial, separate from the exact construction in later views.
U_1 = (-3, 3) [label="X_1", layers=trial]
U_2 = (1, 5) [label="X_2", layers=trial]
V_1 = (5, 1) [label="Y_1", layers=trial]
V_2 = (4, -3) [label="Y_2", layers=trial]
W_1 = (-2, -4) [label="Z_1", layers=trial]
W_2 = (-5, 0) [label="Z_2", layers=trial]
ta = polygon(U_1, V_1, W_1) [color=blue, layers=trial]
tb = polygon(U_2, V_2, W_2) [color=teal, layers=trial]
Y_2 = (-5, 0) [layers=seed]
Z_2 = (5, 0) [layers=seed]
# In units of the base, intersect y=x² with x²+y²=x to get q³+q=1.
L = reflect(Z_2, Y_2) [hidden]
R = rotate(Z_2, Y_2, 90) [hidden]
aa = translate(L, Y_2, R) [hidden]
bb = translate(Z_2, Y_2, R) [hidden]
cc = translate(midpoint(Y_2, L), Y_2, divide(Y_2, R, 1/4)) [hidden]
dd = translate(midpoint(Y_2, Z_2), Y_2, divide(Y_2, R, 1/4)) [hidden]
par = conic(aa, cc, Y_2, dd, bb) [hidden]
Q = intersect(par, diameter_circle(Y_2, Z_2), near(Z_2)) [hidden]
d = dist(Y_2, Z_2)
q = dist(Y_2, foot(Q, Y_2, Z_2)) / d
s = q * q
t = q * s
X_1 = intersect(circle(Y_2, q*d), circle(Z_2, sqrt(t)*d), orient(+)) [layers=seed]
X_2 = reflect(X_1, midpoint(Y_2, Z_2)) [layers=flip]
Z_1 = translate(divide(Y_2, X_1, t), Y_2, divide(Y_2, X_2, s)) [layers=inner]
Y_1 = translate(Z_1, Y_2, X_2) [layers=six]

q122 = polygon(X_1, Y_2, Z_2) [color=blue, layers=original]

q222 = polygon(X_2, Y_2, Z_2) [color=teal, layers=other]

q121 = polygon(X_1, Y_2, Z_1) [color=blue, layers=edges]
q221 = polygon(X_2, Y_2, Z_1) [color=teal, layers=edges]

q211 = polygon(X_2, Y_1, Z_1) [color=orange, layers=shift]
q212 = polygon(X_2, Y_1, Z_2) [color=teal, layers=shift]

q111 = polygon(X_1, Y_1, Z_1) [color=blue, layers=last]
q112 = polygon(X_1, Y_1, Z_2) [color=purple, layers=last]

edge121 = polygon(X_1, Y_2, Z_1) [color=orange, layers=compare]
edge212 = polygon(X_2, Y_1, Z_2) [color=teal, layers=compare]
claim similar(X_1, Z_2, Y_2, Z_1, X_1, Y_1)
claim similar(X_1, Z_2, Y_2, Z_2, Y_1, X_1)
claim similar(X_1, Z_2, Y_2, Z_1, Y_2, X_1)
claim similar(X_1, Z_2, Y_2, X_2, Z_1, Y_1)
claim similar(X_1, Z_2, Y_2, Y_1, X_2, Z_2)
claim similar(X_1, Z_2, Y_2, Z_1, X_2, Y_2)
claim similar(X_1, Z_2, Y_2, X_2, Y_2, Z_2)
