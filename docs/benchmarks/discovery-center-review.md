# Independent check of seven center identifications

The second simulated reader marked seven center identifications for verification. The drawing and card numbers below use that reader’s list. All seven identifications hold in the supplied drawings. Each requires a nondegenerate, nonequilateral reference triangle.

## Positions and domains

Let $s$ denote the common leg length and $t$ the base length. Substituting the side lengths into the cyclic barycentric polynomials gives these weights in the vertex order shown.

| Drawing and cards | Center | Triangle | Weights    | Common factor $w$ |
| ----------------- | ------ | -------- | ---------- | ----------------- |
| 10, card 6        | X(115) | BCA      | $(w,w,0)$  | $(s^2-t^2)^2$     |
| 10, card 7        | X(116) | BCA      | $(w,w,0)$  | $t^2(s-t)^2$      |
| 10, card 9        | X(122) | BCA      | $(w,w,0)$  | $t^8(s^2-t^2)^2$  |
| 10, card 10       | X(123) | BCA      | $(w,w,0)$  | $t^7(s-t)^2$      |
| 15, card 6        | X(148) | KLM      | $(w,-w,w)$ | $(s^2-t^2)^2$     |
| 15, card 7        | X(149) | KLM      | $(w,-w,w)$ | $t(s-t)^2$        |
| 15, card 8        | X(150) | KLM      | $(w,-w,w)$ | $t^2(s-t)^2$      |

For $0<t<2s$ and $s\ne t$, every factor is positive. A single vanishing denominator in the trilinears is harmless after clearing denominators. At $s=t$ all three weights vanish, so none of these identifications extends to the equilateral case.

In drawing 10, $AB=AC=s$ and $BC=t$. Initially $s=4\sqrt{89}/5$ and $t=8$. Normalizing the weights gives $(B+C)/2=M$.

In drawing 15 put $h=BD/(AC+BD)$. The parallel lines give $K=(1-h)B+hA$, $L=(1-h)B+hC$, $M=(1-h)D+hC$ and $N=(1-h)D+hA$. Thus $KL=h\,AC=(1-h)BD=LM=s$, with $KM=t$. The initial chord directions give $\angle KLM=103.5^\circ$, excluding an equilateral triangle. The normalized weights give $K-L+M=N$.

## Independent checks

I compared [GeoGebra’s weights][gg] with [Reznik’s polynomials][rz] and symbolically checked equivalence to Geomira’s homogeneous formulas. Both search coordinates per index matched the repository’s [ETC reference values][keys] within $5\times10^{-14}$. Direct access to the original [ETC page][etc] returned HTTP 403.

At revision `93c1185aa7`, the kernel’s numeric test passed all seven originals and 896 fresh checks, 128 per claim with root seed `730183219`. No samples were discarded. I reconstructed the relevant points from the sampled rational inputs at 100 decimal digits. The largest distance between the polynomial center and the reconstructed target was below $2\times10^{-100}$ times the longest triangle side. I also applied the independent polynomials to the kernel vertices, keeping any floating-point differences between the legs. The results differed from the kernel centers by less than $3\times10^{-15}$ on the same scale.

All 252 equilateral, repeated-vertex and collinear checks returned undefined. Another 420 checks covered right, obtuse, nearly equilateral and scalene triangles, including reflections and all vertex permutations. Their largest relative discrepancy was below $6\times10^{-15}$.

## Rechecking the final panel

The [last simulated reader](discovery-panel-final.md) flagged the same seven entries on drawings 10 and 15. The source text, order and content of every card on each of those drawings matched the preceding panel exactly. The reviewer saw no formulas.

At `385ecb8`, the same check with root seed `912202667` accepted seven originals and 896 fresh placements. All 903 inputs were available. The largest discrepancy between the reconstructed center and target was below $3\times 10^{-100}$ times the longest side. Applying the polynomials to the kernel's own vertices gave an error below $3\times 10^{-15}$ on the same scale. The 252 singular controls returned undefined and the 420 remaining controls matched.

[gg]: https://github.com/geogebra/geogebra/blob/21392621861a6778d9c73acdcc25ae25f5cc21e7/source/shared/common/src/main/java/org/geogebra/common/kernel/barycentric/AlgoKimberlingWeights.java#L477-L635
[rz]: https://github.com/dan-reznik/ellipse-mounted-loci-p5js/blob/c0f5a73659bed07f0ba4e9f477545abbe3e1e08a/xn_1k.js#L1547-L2146
[keys]: https://github.com/youseng/geomira/blob/93c1185aa7af668776c9e81145516efdc2634937/packages/kernel/test/helpers/kimberling-reference.ts
[etc]: https://faculty.evansville.edu/ck6/encyclopedia/ETC.html
