@version 2
@writeup "## CMO 2022 P5\n\nAs we know, only two kinds of one-dimensional geometric objects occur in straightedge and compass constructions, namely circles and straight lines. Suppose that only two points at distance $1$ from each other are marked on a sheet of paper. Prove that one can construct on this sheet, using straightedge and compass, a straight line and two points on it at distance $\\sqrt{2021}$ from each other, so that the total number of distinct circles and straight lines appearing in the construction does not exceed $10$.\n\nNote that the solution must give explicit construction steps and number the circles and straight lines in order of appearance.\n"
@title "CMO 2022 P5"
# A straightedge and compass construction from two unit-separated points
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=70
# 37th CMO, held in 2021. English translation from Chinese.

A = (0, 0) [label=""]
B = on(circle(A, 1), 0) [label=""]
