/**
 * The grammar of the text format (ADR-0009) in EBNF, as data: docs/language.md shows it,
 * and the ADR copies it. ISO-style EBNF: `{ x }` repetition, `[ x ]` option, `|` choice,
 * `(* … *)` comments. The lexical rules (names, the `*` rule, numbers) come first.
 */
export const GRAMMAR = `(* ---- lexical ---- *)
file          = { line , newline } , [ line ] ;
line          = { space } , [ statement ] , { space } , [ comment ] ;
comment       = "#" , { any character } ;                  (* kept: it belongs to the next statement *)
space         = " " | tab ;                                 (* a trailing CR is dropped *)

pointName     = upper , [ digit , { digit }
                        | "_" , ( digit , { digit } | letter | "{" , alnum , { alnum } , "}" ) ] ,
                { "'" } , { "*" } ;                         (* glued stars always belong to it *)
otherName     = ( lower | greek ) , { letter | digit | "_" | greek } , { "'" } , [ stars ] ;
stars         = "*" , { "*" } ;     (* part of otherName iff the next character is NOT a letter,
                                       digit, "_", "(" or "\\"; a starred name followed by
                                       whitespace and an operand is an error *)
greek         = "α" … "ω" | "Α" … "Ω" | "\\" , greekWord ;  (* \\alpha … \\omega, \\Gamma … \\Omega *)
name          = pointName | otherName ;
number        = digit , { digit } , [ "." , digit , { digit } | "/" , digit , { digit } ] , [ "°" ] ;
                                    (* exact; glued; a leading "-" glued to it makes it negative *)
float         = [ "-" ] , digit , { digit } , [ "." , digit , { digit } ] ,
                [ ( "e" | "E" ) , [ "+" | "-" ] , digit , { digit } ] ;   (* attributes, @viewport *)
string        = '"' , { character | "\\\\" , ( '"' | "\\\\" | "n" | "t" | "r" | "u{" , hex , "}" ) } , '"' ;
symbol escapes: "\\angle" = "∠", "\\measuredangle" = "∡", "\\cdot" = "·", "\\neq" = "\\ne" = "≠";
                "−" = "-", "⋅" = "·", "!=" = "≠", "<=" = "≤", ">=" = "≥", "||" = "∥", "\\cap" = "∩".

(* ---- statements: one per line ---- *)
statement     = definition | claimStmt | assumeStmt | triangleStmt | styleStmt | labelStmt
              | conditionalPoint | directive | commandHead | resultStmt | repeatStmt | "end" ;
commandHead   = "command" , otherName , "(" , input , { "," , input } , ")" , [ string ] ;
                                    (* its steps follow, one definition per line, then "end" (ADR-0279) *)
input         = pointName , [ ":" , "point" ]
              | name , ":" , inputKind , [ "=" , number ] ;  (* a default: numbers only, after the others *)
inputKind     = "point" | "line" | "ray" | "segment" | "circle" | "conic" | "polygon" | "triangle"
              | "number" ;
resultStmt    = "result" , definition ;                     (* only between commandHead and "end" *)
repeatStmt    = "repeat" , integer ;                        (* between them: repeats the steps up to its own "end" *)
conditionalPoint = pointName , [ "lies on" , location ] , "such that" , locusCondition , { "," , choice } ;
location      = [ "segment" | "ray" | "line" | "circle" ] , expr ;
locusCondition: PA = PE, PA = 3, PA = BC, PA = k·PB, PA/PB = k, ∠APB = θ, ∠ABP = ∠XYZ,
                PA ∥ BC, PA ⟂ BC, or collinear(A, P, B). On BC, angle APB = angle APC is also supported.
choice        : closest to B, near(B), PB < PC, along(+/-), orient(+/-), or show locus.
definition    = name , "=" , expr , { attrGroup } ;        (* keys: style keys, layers *)
claimStmt     = "claim" , claim , { attrGroup } ;           (* key: name *)
assumeStmt    = "assume" , condition ;
triangleStmt  = "triangle" , pointName , pointName , pointName , { attrGroup } ;
                                    (* keys: acute, scalene, obtuse_at_<vertex> *)
styleStmt     = "style" , name , { attrGroup } ;           (* style keys; images too: style A* … *)
labelStmt     = "label" , name , string ;
directive     = "@version" , digit , { digit }
              | "@title" , string | "@author" , string
              | "@layer" , name , [ "=" , "image" , "(" , name , "," , name , ")" ] , { attr }
                                    (* keys: main, visible, locked, opacity, order;
                                       derived: suffix, exclude *)
              | "@view" , name , { attr }                   (* keys: layers, viewport, frame, ask, note *)
              | "@viewport" , float , float , float         (* centre x, centre y, zoom *)
              | "@stroke" , string , float , float , float , { float , float } ;
                                    (* hex colour, width in pixels, one or more figure x y pairs *)

(* ---- attributes ---- *)
attr          = attrGroup | attrItem ;                      (* bare items in directives only *)
attrGroup     = "[" , [ attrItem , { "," , attrItem } ] , "]" ;
attrItem      = key , [ "=" , value , { "," , value } ] ;   (* a list (exclude, layers, viewport, frame)
                                                               takes the rest of its group *)
value         = float | number | name | "-" , name | string | stars ;
style keys    : color=word|string, width=float, dash=solid|dashed|dotted, hidden[=true|false],
                noimage[=true|false], label=string, z=float, label_angle=float (degrees),
                label_dist=float (pixels, >= 0), show[=true|false],
                digits=integer (0 to 10), box[=true|false], font=sans|serif|mono,
                size=float (pixels, 6 to 96), fill=word|string,
                box_width=float (pixels, 40 to 2000).

(* ---- expressions ---- *)
expr          = sum , [ "∩" , sum ] ;                    (* intersect with normal selector checks *)
sum           = product , { ( "+" | "-" ) , product } ;
product       = factor , { ( "*" | "·" | "/" ) , factor } ;
factor        = unary | number , pointName , pointName ;    (* glued: 3OG = 3 * dist(O, G) *)
unary         = "-" , number                                (* glued: a negative literal *)
              | "-" , unary | primary ;
primary       = number | name | call | "angle" , pointName , pointName , pointName
              | "(" , expr , ")" | "(" , expr , "," , expr , ")" ;
                                                            (* (x, y) is point(x, y) *)
call          = tool , "(" , [ args ] , ")" ;               (* tool: a registry name, a command of the
                                                               figure, or command.step for one of
                                                               its steps *)
args          = arg , { "," , arg } , { "," , selector } | selector , { "," , selector } ;
arg           = expr | string ;                             (* on(obj) gets an explicit parameter;
                                                               a string only as a whole argument:
                                                               text(P, "…") (ADR-0011) *)
selector      = ( "same_side" | "opposite_side" ) , "(" , expr , "," , expr , ")"
              | "on_arc" , "(" , expr , "," , expr , "," , [ "not" ] , expr , ")"
              | "between" , "(" , expr , "," , expr , ")"
              | ( "inside" | "outside" ) , "(" , expr , ")"
              | ( "other" | "near" | "far_from" ) , "(" , expr , ")"     (* other(P): one argument *)
              | "other" , "(" , expr , "," , expr , "," , expr , ")"   (* conic ∩ conic, ADR-0043 *)
              | ( "along" | "orient" ) , "(" , ( "+" | "-" ) , ")" ;

(* ---- claims (kinds of ADR-0008) ---- *)
claim         = kind , "(" , expr , { "," , expr } , ")"    (* every kind by name *)
              | scaledLength , "=" , scaledLength                             (* length *)
              | segment , "/" , segment , "=" , segment , "/" , segment      (* ratio *)
              | segment , "/" , segment , "=" , number                       (* ratio_value *)
              | segment , ( "·" | "*" ) , segment , "=" , segment , ( "·" | "*" ) , segment
                                    (* length_product (ADR-0051) *)
              | segment , "+" , segment , "=" , segment
              | segment , "=" , segment , "+" , segment                       (* length_sum *)
              | [ number , [ "·" | "*" ] ] , dangle , "=" , dangle           (* dangle *)
              | "∡" , "(" , expr , "," , expr , ")" , "=" , number           (* dangle_lines *)
              | angle , "=" , number                                         (* ordinary angle, ADR-0105 *)
              | angle , "=" , angle                                          (* angle_eq *)
              | angle , ( "+" | "-" ) , angle , "=" , number                 (* angle_sum, angle_diff *)
              | angleSide , "=" , angleSide                         (* two angles in all, ADR-0301 *)
              | "harmonic" , "(" , expr , "," , expr , ";" , expr , "," , expr , ")"
                                    (* harmonic, or harmonic_lines on four lines (ADR-0040) *)
              | "cross_ratio" , "(" , expr , "," , expr , [ "," | ";" ] , expr , "," , expr , ")" ,
                "=" , number        (* cross_ratio, or cross_ratio_lines on four lines *)
              | expr , "=" , expr ;                                          (* equal *)
scaledLength  = [ number , ( "·" | "*" ) ] , segment | number , pointName , pointName ;
                                                                  (* adjacent: 3OG *)
angleSide     = [ "-" ] , angleTerm , [ ( "+" | "-" ) , angleTerm ] ;
angleTerm     = number | [ number , [ "·" | "*" ] ] , angle , [ "/" , number ] ;
                                                                  (* nonzero factors and divisors *)
segment       = pointName , pointName                       (* glued: AB *)
              | "dist" , "(" , expr , "," , expr , ")" ;
angle         = ( "∠" | "angle" ) , pointName , pointName , pointName  (* ∠ABC or angle ABC *)
              | "∠" , "(" , expr , "," , expr , "," , expr , ")"
              | "angle" , "(" , expr , "," , expr , "," , expr , ")" ;
dangle        = "∡" , pointName , pointName , pointName
              | "∡" , "(" , expr , "," , expr , "," , expr , ")" ;

(* ---- assumptions (open conditions) ---- *)
condition     = kind , "(" , expr , { "," , expr } , ")"
              | measure , ( "<" | ">" | "≠" ) , measure
              | expr , "inside" , expr
              | expr , { "," , expr } , "in" , "order" , "on" , expr ;
measure       = scaledLength | angle | number | expr ;`;
