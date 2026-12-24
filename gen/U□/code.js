// 29bac95c78d6a667dd12d14b857310ab9be357c6 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v32, v33) => {return v34(1, v35(v32, "□", v33))}, v1f = made(v1, 2)   // content
const v2 = (v36) => {return v37(v38(v36), "stuck")}, v2f = made(v2, 1)   // is_unknown
const v3 = (v39) => {if (v6(v39) !== false) {return v4(v39)} else {return list("code", v39)}}, v3f = made(v3, 1)   // code_value
const v4 = (v40) => {return v34(1, v34(1, v40))}, v4f = made(v4, 1)   // unknown_in
const v5 = (v41) => {return (v37(v42(v41), "list") !== false ? v37(v43(v41), 2) : false)}, v5f = made(v5, 1)   // is_pair
const v6 = (v44) => {return (v5(v44) !== false ? v37(v45(v44), v46("$")) : false)}, v6f = made(v6, 1)   // is_splice
const v7 = (v47) => {return ((() => {const v48 = v6(v47); if (v48 !== false) {return v48} else {return (v5(v47) !== false ? v7(v45(v47)) : false)}})())}, v7f = made(v7, 1)   // from_splice
const v8 = (v49) => {if (v6(v49) !== false) {return list(v49)} else {return v50(v8(v45(v49)), v51(v49))}}, v8f = made(v8, 1)   // spine
const v9 = (v52) => {return ((() => {const v53 = v11(v52); if (v53 !== false) {return v53} else {return (v54(v6(v52)) !== false ? v54(v55(made((v56) => {return v54(v9(v56))}, 1), v52)) : false)}})())}, v9f = made(v9, 1)   // all_known
const v10 = (v57) => {return (v37(v42(v57), "list") !== false ? (v37(v43(v57), 3) !== false ? v37(v58(v45(v57)), "%λ") : false) : false)}, v10f = made(v10, 1)   // is_λ
const v11 = (v59) => {return ((() => {const v60 = v54(v37(v42(v59), "list")); if (v60 !== false) {return v60} else {return ((() => {const v61 = v62(v59); if (v61 !== false) {return v61} else {return ((() => {const v63 = v37(v58(v45(v59)), "%from"); if (v63 !== false) {return v63} else {return v37(v58(v45(v59)), "%constant")}})())}})())}})())}, v11f = made(v11, 1)   // is_atom
const v12 = (v64, v65) => {if (v11(v64) !== false) {return v64} else {if (v6(v64) !== false) {const v66 = v67(v34(1, v64), v65); if (v2(v66) !== false) {return list(v45(v64), v68(v66))} else {return v34(1, v66)}} else {if (v7(v64) !== false) {return v13(v12(v45(v64), v65), v12(v34(1, v64), v65))} else {return (true !== false ? v69(made((v70) => {return v12(v70, v65)}, 1), v64) : undefined)}}}}, v12f = made(v12, 2)   // filled
const v13 = (v71, v72) => {if (v10(v71) !== false) {return v14(made((v73, v74) => {return v68(v73)}, 2), v34(2, v71), (v75 ??= value(symbol("far"))), list(list(v45(v34(1, v71)), v72)))} else {return list(v71, v72)}}, v13f = made(v13, 2)   // fill
const v14 = (v76, v77, v78, v79) => {if (v37(v42(v77), "symbol") !== false) {return v15(v79, v77)} else {if (v11(v77) !== false) {return v77} else {if (v6(v77) !== false) {return list(v45(v77), direct(direct(v76)(v4(v77)))(v78))} else {if (v10(v77) !== false) {const v80 = v81(v82("x", v83(v78))); return v84(v80, v14(v76, v34(2, v77), v85(v78, 1), v86(list(v45(v34(1, v77)), v80), v79)))} else {return (true !== false ? v69(made((v87) => {return v14(v76, v87, v78, v79)}, 1), v77) : undefined)}}}}}, v14f = made(v14, 4)   // renamed
const v15 = (v88, v89) => {if (v62(v88) !== false) {return v89} else {if (v37(v34(0, v45(v88)), v89) !== false) {return v34(1, v45(v88))} else {return v15(v51(v88), v89)}}}, v15f = made(v15, 2)   // lookup
const v16 = (v90, v91) => {return v92(v90, v91, "", made((v93) => {return v94(((() => {const v95 = v96(v91); return v19(v90, v95)})()), list("□", v93))}, 1))}, v16f = made(v16, 2)   // box_rule
const v17 = (v97, v98) => {return v92(v97, v98, "", made((v99) => {return v94(((() => {const v100 = v96(v98); return list(v46("$"), v100)})()), v1(v97, v99))}, 1))}, v17f = made(v17, 2)   // splice_rule
const v18 = (v101, v102) => {return v92(v101, v102, "U", made((v103) => {return v94(((() => {const v104 = v96(v102); return v105(list("□", v104))})()), list("U", v103))}, 1))}, v18f = made(v18, 2)   // code_type
const v19 = (v106, v107) => {v108(v106, v14(made((v109, v110) => {return list()}, 2), v20(v21(v106, v107, list(), list())), 0, list())); return list(v46("box"), v107)}, v19f = made(v19, 2)   // boxed
const v20 = (v111) => {if (v6(v111) !== false) {return "$"} else {if (v11(v111) !== false) {return v111} else {return v69((v112 ??= value(symbol("without_splices"))), v111)}}}, v20f = made(v20, 1)   // without_splices
const v21 = (v113, v114, v115, v116) => {if ((v6(v114) !== false ? v55(made((v117) => {return v118(v117, v34(1, v114))}, 1), v116) : false) !== false) {return v119(v113, "$ can't use a variable of the code around it")} else {if ((v5(v114) !== false ? v37(v45(v114), v46("box")) : false) !== false) {v21(v113, v34(1, v114), list(), v116); return v114} else {if (((() => {const v121 = (v55(made((v122) => {return v37(v34(0, v122), v114)}, 1), v123(v113)) !== false ? v54(v55(direct((v124 ??= value(symbol("=="))))(v114), v115)) : false); if (v121 !== false) {return v121} else {return (v55(direct((v124 ??= value(symbol("=="))))(v114), v116) !== false ? v54(v55(direct((v124 ??= value(symbol("=="))))(v114), v115)) : false)}})()) !== false) {return v119(v113, v82(v125(v58(v114)), " is not code, so box can't use it"))} else {if (((() => {const v126 = v11(v114); if (v126 !== false) {return v126} else {return v6(v114)}})()) !== false) {return v114} else {return (true !== false ? v69(made((v127) => {if (v10(v114) !== false) {return v21(v113, v127, v50(v115, v34(1, v114)), v50(v116, v34(1, v114)))} else {return v21(v113, v127, v115, v116)}}, 1), v114) : undefined)}}}}}, v21f = made(v21, 4)   // closed
const v22 = (v128, v129, v130) => {((() => {const v140 = (v37(v43(v130), 2) !== false ? v37(v58(v45(v130)), "box") : false); if (v140 !== false) {return v140} else {return v119(v128, v82("a pattern for ", v82(v141(v129), " is a name or (box p)")))}})()); const v131 = v123(v128); const v132 = v142(v128); const v133 = v142(v132); v143(v132, v81("%holes"), list()); v144(v133, v81("%unbound"), direct((v145 ??= value(symbol("hole"))))(v132)); v144(v133, v81("_"), direct((v145 ??= value(symbol("hole"))))(v132)); const v134 = v146(v133, v51(v130)); const v135 = v147((v37(v38(v148(v128, v134)), "hole") !== false ? v149(v133, v1(v128, v129), v134) : v134)); (v118((v150 ??= value(symbol("unknown_hole"))), v135) !== false ? v119(v128, "can't tell the type of a variable in this pattern") : false); ((() => {const v151 = v37(v38(v148(v128, v134)), "hole"); if (v151 !== false) {return v151} else {return v27(v132, v1(v128, v129), v148(v128, v134))}})()); v21(v128, v135, list(), list()); const v136 = v152(v132, v81("%holes")); (v55(made((v153) => {return v54(v55(made((v154) => {return v37(v34(0, v154), v34(1, v45(v153)))}, 1), v136))}, 1), v23(v135)) !== false ? v119(v128, "only a name can stand for code in a pattern, not $") : false); (v55(made((v155) => {return v55(made((v156) => {return v54(v37(v42(v156), "symbol"))}, 1), v51(v155))}, 1), v23(v135)) !== false ? v119(v128, "a name in this pattern would be for code of only some variables") : false); v143(v132, v81("%locals"), v50(v131, v136)); const v137 = v69(made((v157) => {return list(v45(v157), list())}, 1), v136); const v138 = (v6(v135) !== false ? "x" : list("other", list(v46("match_code"), v68(v135)), list(), list(list("anything else", 0)))); const v139 = (v6(v135) !== false ? v45(v137) : list(list(v46("box"), v135), v137)); return list(v132, v138, v69(direct((v159 ??= value(symbol("take"))))(1), v136), v139, list())}, v22f = made(v22, 3)   // code_pattern
const v23 = (v160) => {if (v7(v160) !== false) {return list(v8(v160))} else {if (v11(v160) !== false) {return list()} else {return v161(v69((v162 ??= value(symbol("holes"))), v160))}}}, v23f = made(v23, 1)   // holes
const v24 = (v163, v164, v165) => {return list(v94((v150 ??= value(symbol("unknown_hole"))), list("hole", made((v166, v167) => {return v25(v163, v45(v165), v166, v167)}, 2))), v51(v165))}, v24f = made(v24, 3)   // hole
const v25 = (v168, v169, v170, v171) => {(v118("hole", v175((v176 ??= value(symbol("type"))), v171, 0)) !== false ? v119(v170, "can't tell the type of a variable in this pattern") : false); const v172 = v69(made((v177) => {return list(v34(0, v177), v175((v176 ??= value(symbol("type"))), v34(1, v177), 0))}, 1), v178(v43(v123(v168)), v123(v170))); const v173 = v179(v169); const v174 = list("□", v152(v170, v180(v172, v175((v176 ??= value(symbol("type"))), v171, 0)))); v181(v168, (v37(v58(v169), "_") !== false ? v173 : v169), v173, v174, v182(v174, v173)); v143(v168, v81("%holes"), v50(v152(v168, v81("%holes")), list(list(v173, v174)))); return v94(v26(list(v46("$"), v173), v69((v183 ??= value(symbol("head"))), v172)), v171)}, v25f = made(v25, 4)   // filled_hole
const v26 = (v184, v185) => {if (v62(v185) !== false) {return v184} else {return v26(list(v184, v45(v185)), v51(v185))}}, v26f = made(v26, 2)   // give_code
const v27 = (v186, v187, v188) => {if ((v37(v38(v187), "made") !== false ? (v37(v38(v188), "made") !== false ? v37(v34(1, v187), v34(1, v188)) : false) : false) !== false) {return v189(v186, v34(2, v187), v34(2, v188))} else {return v190(v186, (v176 ??= value(symbol("type"))), v187, v188)}}, v27f = made(v27, 3)   // agree
const v28 = (v191, v192) => {if (v2(v192) !== false) {return "stuck"} else {return v29(v191, v14(made((v193, v194) => {return v68(v193)}, 2), v34(1, v192), (v75 ??= value(symbol("far"))), list()), list())}}, v28f = made(v28, 2)   // match_code
const v29 = (v195, v196, v197) => {if (v7(v195) !== false) {return v30(v69(direct((v198 ??= value(symbol("lookup"))))(v197), v51(v8(v195))), v69(direct((v199 ??= value(symbol("at"))))(1), v197), v196)} else {if (v7(v196) !== false) {return "stuck"} else {if (v37(v42(v195), "symbol") !== false) {if (v37(v196, v15(v197, v195)) !== false) {return list()} else {return "no"}} else {if (((() => {const v200 = v11(v195); if (v200 !== false) {return v200} else {return ((() => {const v201 = v11(v196); if (v201 !== false) {return v201} else {return v54(v37(v43(v195), v43(v196)))}})())}})()) !== false) {if (v37(v195, v196) !== false) {return list()} else {return "no"}} else {if ((v10(v195) !== false ? v10(v196) : false) !== false) {return v29(v34(2, v195), v34(2, v196), v50(v197, list(list(v45(v34(1, v195)), v45(v34(1, v196))))))} else {return (true !== false ? v31(v195, v196, v197) : undefined)}}}}}}, v29f = made(v29, 3)   // matches
const v30 = (v202, v203, v204) => {if (v54(v55(made((v205) => {return (v118(v205, v204) !== false ? v54(v55(direct((v124 ??= value(symbol("=="))))(v205), v202)) : false)}, 1), v203)) !== false) {return list(v3(v206(v202, v204)))} else {return (true !== false ? (v9(v204) !== false ? "no" : "stuck") : undefined)}}, v30f = made(v30, 3)   // filled_by
const v31 = (v207, v208, v209) => {if (v62(v207) !== false) {return list()} else {return v210(v29(v45(v207), v45(v208), v209), v31(v51(v207), v51(v208), v209))}}, v31f = made(v31, 3)   // matches_each
const v34 = direct(value(symbol("at")), 2)
const v35 = direct(value(symbol("must_be")), 3)
const v37 = direct(primitive(symbol("equal?")))
const v38 = direct(value(symbol("tag")), 1)
const v42 = direct(primitive(symbol("kind")))
const v43 = direct(value(symbol("length")), 1)
const v45 = direct(primitive(symbol("car")))
const v46 = direct(value(symbol("reference")), 1)
const v50 = (v211, v212) => {if (v62(v211) !== false) {return v212} else {return v86(v45(v211), v50(v51(v211), v212))}}, v50f = made(v50, 1)   // append
const v51 = direct(primitive(symbol("cdr")))
const v54 = (v213) => {return v214(v213, false)}, v54f = made(v54, 1)   // not
const v55 = (v215, v216) => {if (v62(v216) !== false) {return false} else {return ((v217) => v217 !== false ? v217 : v55(v215, v51(v216)))(direct(v215)(v45(v216)))}}, v55f = made(v55, 1)   // any
const v58 = direct(value(symbol("name")), 1)
const v62 = direct(primitive(symbol("null?")))
const v67 = direct(primitive(symbol("eval")))
const v68 = direct(value(symbol("as_constant")), 1)
const v69 = (v218, v219) => {if (v62(v219) !== false) {return null} else {return v86(direct(v218)(v45(v219)), v69(v218, v51(v219)))}}, v69f = made(v69, 1)   // map
let v75
const v81 = direct(primitive(symbol("string->symbol")))
const v82 = direct(primitive(symbol("string-append")))
const v83 = direct(primitive(symbol("show")))
const v84 = direct(value(symbol("lambda")), 2)
const v85 = direct(primitive(symbol("+")))
const v86 = direct(primitive(symbol("cons")))
const v92 = direct(value(symbol("infer")), 4)
const v94 = direct(value(symbol("typed")), 2)
const v96 = direct(value(symbol("as_code")), 1)
const v105 = direct(value(symbol("data")), 1)
const v108 = direct(value(symbol("coded")), 2)
let v112
const v118 = direct(value(symbol("mentions")), 2)
const v119 = direct(value(symbol("complain")), 2)
const v123 = direct(value(symbol("locals")), 1)
let v124
const v125 = direct(value(symbol("stem")), 1)
const v141 = direct(value(symbol("type_text")), 1)
const v142 = direct(value(symbol("enter")), 1)
const v143 = direct(value(symbol("assign")), 3)
const v144 = direct(value(symbol("declare")), 3)
let v145
const v146 = direct(value(symbol("expression")), 2)
const v147 = direct(value(symbol("code")), 1)
const v148 = direct(value(symbol("type_of")), 2)
const v149 = direct(value(symbol("expect")), 3)
let v150
const v152 = direct(value(symbol("evaluate")), 2)
const v158 = direct(value(symbol("take")), 2)
let v159
const v161 = direct(value(symbol("concat")), 1)
let v162
const v175 = direct(value(symbol("quote")), 3)
let v176
const v178 = direct(value(symbol("drop")), 2)
const v179 = direct(value(symbol("unique")), 1)
const v180 = direct(value(symbol("products")), 2)
const v181 = direct(value(symbol("introduce")), 5)
const v182 = direct(value(symbol("variable_of")), 2)
let v183
const v189 = direct(value(symbol("solve")), 3)
const v190 = direct(value(symbol("solve_one")), 4)
let v198
let v199
const v206 = direct(value(symbol("abstracted")), 2)
const v210 = direct(value(symbol("both")), 2)
const v214 = direct(primitive(symbol("eq?")))
return {"matches_each": v31f, "filled_by": v30f, "matches": v29f, "match_code": v28f, "agree": v27f, "give_code": v26f, "filled_hole": v25f, "hole": v24f, "holes": v23f, "code_pattern": v22f, "closed": v21f, "without_splices": v20f, "boxed": v19f, "code_type": v18f, "splice_rule": v17f, "box_rule": v16f, "lookup": v15f, "renamed": v14f, "fill": v13f, "filled": v12f, "is_atom": v11f, "is_λ": v10f, "all_known": v9f, "spine": v8f, "from_splice": v7f, "is_splice": v6f, "is_pair": v5f, "unknown_in": v4f, "code_value": v3f, "is_unknown": v2f, "content": v1f}

