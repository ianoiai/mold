// 341fda5ff444ddb6d40d52c0208944a114657a91 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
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
let v94; const v16 = (...a) => (v94 ??= direct(value(symbol("box_rule")), 2))(...a)   // box_rule
let v98; const v17 = (...a) => (v98 ??= direct(value(symbol("splice_rule")), 2))(...a)   // splice_rule
let v102; const v18 = (...a) => (v102 ??= direct(value(symbol("code_type")), 2))(...a)   // code_type
const v19 = (v103, v104) => {v105(v103, v14(made((v106, v107) => {return list()}, 2), v20(v21(v103, v104, list(), list())), 0, list())); return list(v46("box"), v104)}, v19f = made(v19, 2)   // boxed
const v20 = (v108) => {if (v6(v108) !== false) {return "$"} else {if (v11(v108) !== false) {return v108} else {return v69((v109 ??= value(symbol("without_splices"))), v108)}}}, v20f = made(v20, 1)   // without_splices
const v21 = (v110, v111, v112, v113) => {if ((v6(v111) !== false ? v55(made((v114) => {return v115(v114, v34(1, v111))}, 1), v113) : false) !== false) {return v116(v110, "$ can't use a variable of the code around it")} else {if ((v5(v111) !== false ? v37(v45(v111), v46("box")) : false) !== false) {v21(v110, v34(1, v111), list(), v113); return v111} else {if (((() => {const v118 = (v55(made((v119) => {return v37(v34(0, v119), v111)}, 1), v120(v110)) !== false ? v54(v55(direct((v121 ??= value(symbol("=="))))(v111), v112)) : false); if (v118 !== false) {return v118} else {return (v55(direct((v121 ??= value(symbol("=="))))(v111), v113) !== false ? v54(v55(direct((v121 ??= value(symbol("=="))))(v111), v112)) : false)}})()) !== false) {return v116(v110, v82(v122(v58(v111)), " is not code, so box can't use it"))} else {if (((() => {const v123 = v11(v111); if (v123 !== false) {return v123} else {return v6(v111)}})()) !== false) {return v111} else {return (true !== false ? v69(made((v124) => {if (v10(v111) !== false) {return v21(v110, v124, v50(v112, v34(1, v111)), v50(v113, v34(1, v111)))} else {return v21(v110, v124, v112, v113)}}, 1), v111) : undefined)}}}}}, v21f = made(v21, 4)   // closed
const v22 = (v125, v126, v127) => {((() => {const v137 = (v37(v43(v127), 2) !== false ? v37(v58(v45(v127)), "box") : false); if (v137 !== false) {return v137} else {return v116(v125, v82("a pattern for ", v82(v138(v126), " is a name or (box p)")))}})()); const v128 = v120(v125); const v129 = v139(v125); const v130 = v139(v129); v140(v129, v81("%holes"), list()); v141(v130, v81("%unbound"), direct((v142 ??= value(symbol("hole"))))(v129)); v141(v130, v81("_"), direct((v142 ??= value(symbol("hole"))))(v129)); const v131 = v143(v130, v51(v127)); const v132 = v144((v37(v38(v145(v125, v131)), "hole") !== false ? v146(v130, v1(v125, v126), v131) : v131)); (v115((v147 ??= value(symbol("unknown_hole"))), v132) !== false ? v116(v125, "can't tell the type of a variable in this pattern") : false); ((() => {const v148 = v37(v38(v145(v125, v131)), "hole"); if (v148 !== false) {return v148} else {return v27(v129, v1(v125, v126), v145(v125, v131))}})()); v21(v125, v132, list(), list()); const v133 = v149(v129, v81("%holes")); (v55(made((v150) => {return v54(v55(made((v151) => {return v37(v34(0, v151), v34(1, v45(v150)))}, 1), v133))}, 1), v23(v132)) !== false ? v116(v125, "only a name can stand for code in a pattern, not $") : false); (v55(made((v152) => {return v55(made((v153) => {return v54(v37(v42(v153), "symbol"))}, 1), v51(v152))}, 1), v23(v132)) !== false ? v116(v125, "a name in this pattern would be for code of only some variables") : false); v140(v129, v81("%locals"), v50(v128, v133)); const v134 = v69(made((v154) => {return list(v45(v154), list())}, 1), v133); const v135 = (v6(v132) !== false ? "x" : list("other", list(v46("match_code"), v68(v132)), list(), false, list(list("anything else", 0)))); const v136 = (v6(v132) !== false ? v45(v134) : list(list(v46("box"), v132), v134)); return list(v129, v135, v69(direct((v156 ??= value(symbol("take"))))(1), v133), v136, list())}, v22f = made(v22, 3)   // code_pattern
const v23 = (v157) => {if (v7(v157) !== false) {return list(v8(v157))} else {if (v11(v157) !== false) {return list()} else {return v158(v69((v159 ??= value(symbol("holes"))), v157))}}}, v23f = made(v23, 1)   // holes
const v24 = (v160, v161, v162) => {return list(v163((v147 ??= value(symbol("unknown_hole"))), list("hole", made((v164, v165) => {return v25(v160, v45(v162), v164, v165)}, 2))), v51(v162))}, v24f = made(v24, 3)   // hole
const v25 = (v166, v167, v168, v169) => {(v115("hole", v173((v174 ??= value(symbol("type"))), v169, 0)) !== false ? v116(v168, "can't tell the type of a variable in this pattern") : false); const v170 = v69(made((v175) => {return list(v34(0, v175), v173((v174 ??= value(symbol("type"))), v34(1, v175), 0))}, 1), v176(v43(v120(v166)), v120(v168))); const v171 = v177(v167); const v172 = list("□", v149(v168, v178(v170, v173((v174 ??= value(symbol("type"))), v169, 0)))); v179(v166, (v37(v58(v167), "_") !== false ? v171 : v167), v171, v172, v180(v172, v171)); v140(v166, v81("%holes"), v50(v149(v166, v81("%holes")), list(list(v171, v172)))); return v163(v26(list(v46("$"), v171), v69((v181 ??= value(symbol("head"))), v170)), v169)}, v25f = made(v25, 4)   // filled_hole
const v26 = (v182, v183) => {if (v62(v183) !== false) {return v182} else {return v26(list(v182, v45(v183)), v51(v183))}}, v26f = made(v26, 2)   // give_code
const v27 = (v184, v185, v186) => {if ((v37(v38(v185), "made") !== false ? (v37(v38(v186), "made") !== false ? v37(v34(1, v185), v34(1, v186)) : false) : false) !== false) {return v187(v184, v34(2, v185), v34(2, v186))} else {return v188(v184, (v174 ??= value(symbol("type"))), v185, v186)}}, v27f = made(v27, 3)   // agree
const v28 = (v189, v190) => {if (v2(v190) !== false) {return "stuck"} else {return v29(v189, v14(made((v191, v192) => {return v68(v191)}, 2), v34(1, v190), (v75 ??= value(symbol("far"))), list()), list())}}, v28f = made(v28, 2)   // match_code
const v29 = (v193, v194, v195) => {if (v7(v193) !== false) {return v30(v69(direct((v196 ??= value(symbol("lookup"))))(v195), v51(v8(v193))), v69(direct((v197 ??= value(symbol("at"))))(1), v195), v194)} else {if (v7(v194) !== false) {return "stuck"} else {if (v37(v42(v193), "symbol") !== false) {if (v37(v194, v15(v195, v193)) !== false) {return list()} else {return "no"}} else {if (((() => {const v198 = v11(v193); if (v198 !== false) {return v198} else {return ((() => {const v199 = v11(v194); if (v199 !== false) {return v199} else {return v54(v37(v43(v193), v43(v194)))}})())}})()) !== false) {if (v37(v193, v194) !== false) {return list()} else {return "no"}} else {if ((v10(v193) !== false ? v10(v194) : false) !== false) {return v29(v34(2, v193), v34(2, v194), v50(v195, list(list(v45(v34(1, v193)), v45(v34(1, v194))))))} else {return (true !== false ? v31(v193, v194, v195) : undefined)}}}}}}, v29f = made(v29, 3)   // matches
const v30 = (v200, v201, v202) => {if (v54(v55(made((v203) => {return (v115(v203, v202) !== false ? v54(v55(direct((v121 ??= value(symbol("=="))))(v203), v200)) : false)}, 1), v201)) !== false) {return list(v3(v204(v200, v202)))} else {return (true !== false ? (v9(v202) !== false ? "no" : "stuck") : undefined)}}, v30f = made(v30, 3)   // filled_by
const v31 = (v205, v206, v207) => {if (v62(v205) !== false) {return list()} else {return v208(v29(v45(v205), v45(v206), v207), v31(v51(v205), v51(v206), v207))}}, v31f = made(v31, 3)   // matches_each
const v34 = direct(value(symbol("at")), 2)
const v35 = direct(value(symbol("must_be")), 3)
const v37 = direct(primitive(symbol("equal?")))
const v38 = direct(value(symbol("tag")), 1)
const v42 = direct(primitive(symbol("kind")))
const v43 = direct(value(symbol("length")), 1)
const v45 = direct(primitive(symbol("car")))
const v46 = direct(value(symbol("reference")), 1)
const v50 = (v209, v210) => {if (v62(v209) !== false) {return v210} else {return v86(v45(v209), v50(v51(v209), v210))}}, v50f = made(v50, 1)   // append
const v51 = direct(primitive(symbol("cdr")))
const v54 = (v211) => {return v212(v211, false)}, v54f = made(v54, 1)   // not
const v55 = (v213, v214) => {if (v62(v214) !== false) {return false} else {return ((v215) => v215 !== false ? v215 : v55(v213, v51(v214)))(direct(v213)(v45(v214)))}}, v55f = made(v55, 1)   // any
const v58 = direct(value(symbol("name")), 1)
const v62 = direct(primitive(symbol("null?")))
const v67 = direct(primitive(symbol("eval")))
const v68 = direct(value(symbol("as_constant")), 1)
const v69 = (v216, v217) => {if (v62(v217) !== false) {return null} else {return v86(direct(v216)(v45(v217)), v69(v216, v51(v217)))}}, v69f = made(v69, 1)   // map
let v75
const v81 = direct(primitive(symbol("string->symbol")))
const v82 = direct(primitive(symbol("string-append")))
const v83 = direct(primitive(symbol("show")))
const v84 = direct(value(symbol("lambda")), 2)
const v85 = direct(primitive(symbol("+")))
const v86 = direct(primitive(symbol("cons")))
const v92 = direct(value(symbol("infer")), 4)
const v105 = direct(value(symbol("coded")), 2)
let v109
const v115 = direct(value(symbol("mentions")), 2)
const v116 = direct(value(symbol("complain")), 2)
const v120 = direct(value(symbol("locals")), 1)
let v121
const v122 = direct(value(symbol("stem")), 1)
const v138 = direct(value(symbol("type_text")), 1)
const v139 = direct(value(symbol("enter")), 1)
const v140 = direct(value(symbol("assign")), 3)
const v141 = direct(value(symbol("declare")), 3)
let v142
const v143 = direct(value(symbol("expression")), 2)
const v144 = direct(value(symbol("code")), 1)
const v145 = direct(value(symbol("type_of")), 2)
const v146 = direct(value(symbol("expect")), 3)
let v147
const v149 = direct(value(symbol("evaluate")), 2)
const v155 = direct(value(symbol("take")), 2)
let v156
const v158 = direct(value(symbol("concat")), 1)
let v159
const v163 = direct(value(symbol("typed")), 2)
const v173 = direct(value(symbol("quote")), 3)
let v174
const v176 = direct(value(symbol("drop")), 2)
const v177 = direct(value(symbol("unique")), 1)
const v178 = direct(value(symbol("products")), 2)
const v179 = direct(value(symbol("introduce")), 5)
const v180 = direct(value(symbol("variable_of")), 2)
let v181
const v187 = direct(value(symbol("solve")), 3)
const v188 = direct(value(symbol("solve_one")), 4)
let v196
let v197
const v204 = direct(value(symbol("abstracted")), 2)
const v208 = direct(value(symbol("both")), 2)
const v212 = direct(primitive(symbol("eq?")))
return {"matches_each": v31f, "filled_by": v30f, "matches": v29f, "match_code": v28f, "agree": v27f, "give_code": v26f, "filled_hole": v25f, "hole": v24f, "holes": v23f, "code_pattern": v22f, "closed": v21f, "without_splices": v20f, "boxed": v19f, "lookup": v15f, "renamed": v14f, "fill": v13f, "filled": v12f, "is_atom": v11f, "is_λ": v10f, "all_known": v9f, "spine": v8f, "from_splice": v7f, "is_splice": v6f, "is_pair": v5f, "unknown_in": v4f, "code_value": v3f, "is_unknown": v2f, "content": v1f}

