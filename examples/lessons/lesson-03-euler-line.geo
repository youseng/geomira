@version 1
@title "Euler line"
@layer axis [visible=false]
@layer thirds [visible=false]
@view centres [layers=main,-axis,-thirds] [ask="What do you notice about O, G and H?"] [note="Drag A sideways. Name the three centres first. O is the circumcentre, G the centroid and H the orthocentre."]
@view line [layers=main,axis,-thirds] [note="Drag A higher. As long as O and H are distinct, the line through them also passes through G."]
@view askRatio [layers=main,axis,-thirds] [ask="How does G divide the segment OH?"] [note="Drag A down a little. Ask the class to compare OG with GH before placing a midpoint on GH."]
@view ratio [layers=main,axis,thirds] [note="Drag A to change the length of OH. T is the midpoint of GH. The ticks show OG = GT = TH, so GH is twice OG."]
A = (-3/2, 11/2) [color=blue]
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [color=blue]
G = centroid(A, B, C) [color=orange]
H = orthocenter(A, B, C) [color=green]
e = line(O, H) [color=blue, dash=dashed, layers=axis]
T = midpoint(G, H) [layers=thirds]
oh = segment(O, H) [color=orange, layers=thirds]
og = mark_segment(O, G) [color=orange, layers=thirds]
gt = mark_segment(G, T) [color=orange, layers=thirds]
th = mark_segment(T, H) [color=orange, layers=thirds]
