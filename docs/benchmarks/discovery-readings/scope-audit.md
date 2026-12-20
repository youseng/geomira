# Scope of two findings

All three statements hold in the saved drawings. The incidence at I and the segment placement depend on the configuration.

## isl-2016-g4, cards 9 and 10

The kernel defines `bisector` as the full internal bisector line. The perpendicular line is `ext_bisector`. The checker rejected both external alternatives in the saved drawing, where A = (0, 4) and β = ∠ABC = 45°.

- **Card 9** · `on(C, bisector(J, D, B))`. Reflection in AC takes ray DB through I to ray DJ. The angle JDB is 135°. Ray DC makes 112.5° with each arm, placing C on the backward extension of the internal bisector ray. That extension belongs to the same line.
- **Card 10** · `on(C, bisector(J, I, E))`. Ray IC makes 67.5° with each arm. With BC horizontal and A above it, the slopes of ID and ED are tan(β/2) and cot β. Hence E lies below I for β < 60°, coincides with I at 60° and lies above I for β > 60°. Reversing IE interchanges the bisectors. Moving A to (0, 8) made card 10 false and its external alternative true. Card 9 still held.

## isl-2024-g6, card 9

`on(Y, s_2)` checks the bounds of segment LX as well as collinearity. The order is L–Y–X, with LY ≈ 15.040930 and LX ≈ 22.771933. Moving X from 55° to the former position of Y at about 159.728151° exchanges X with Y and U with V. The ratio LY/LX rises from 0.660503 to 1.513998. The checker then rejects Y on segment LX and accepts X on segment LY. Both orders satisfy the stated assumptions.

## Independent checks

Each statement passed on the saved drawing and 1,024 fresh local perturbations using `drawSample` and `decideSample` with seed 314159 split by statement and draw. All 3,072 local decisions used the numerical rung. A separate reconstruction from the sampled inputs at 70 decimal digits checked unit vector sums for the bisectors and power of L for the secant. The base angles ranged from 40.55° to 49.67° and LY/LX from 0.53749 to 0.77665.
