// 267a200ee14930a051760d14c21173f8cb2da4b0 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v40, v41) => {return list(v40, v41)}, v1f = made(v1, 2)   // box_type
const v2 = (v42) => {return direct((v43 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v42)}, v2f = made(v2, 1)   // form
const v3 = (v44) => {return direct((v43 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v45 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v44))}, v3f = made(v3, 1)   // coded_type
const v4 = (v46, v47) => {return list(v46, v47)}, v4f = made(v4, 2)   // box_value
const v5 = (v48) => {return direct((v43 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v45 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v48))}, v5f = made(v5, 1)   // contents
const v6 = (v49, v50) => {return v3(v51(v49, "□", v50))}, v6f = made(v6, 2)   // content
const v7 = (v52) => {return v53(v54(v52), "stuck")}, v7f = made(v7, 1)   // is_unknown
const v8 = (v55) => {if (v11(v55) !== false) {return v9(v55)} else {return list("code", v55)}}, v8f = made(v8, 1)   // code_value
const v9 = (v56) => {return v57(1, v57(1, v56))}, v9f = made(v9, 1)   // unknown_in
const v10 = (v58) => {return (v53(v59(v58), "list") !== false ? v53(v60(v58), 2) : false)}, v10f = made(v10, 1)   // is_pair
const v11 = (v61) => {return (v10(v61) !== false ? v53(v62(v61), v63("$")) : false)}, v11f = made(v11, 1)   // is_splice
const v12 = (v64) => {return ((() => {const v65 = v11(v64); if (v65 !== false) {return v65} else {return (v10(v64) !== false ? v12(v62(v64)) : false)}})())}, v12f = made(v12, 1)   // from_splice
const v13 = (v66) => {if (v11(v66) !== false) {return list(v66)} else {return v67(v13(v62(v66)), v68(v66))}}, v13f = made(v13, 1)   // spine
const v14 = (v69) => {return ((() => {const v70 = v16(v69); if (v70 !== false) {return v70} else {return (v71(v11(v69)) !== false ? v71(v72(made((v73) => {return v71(v14(v73))}, 1), v69)) : false)}})())}, v14f = made(v14, 1)   // all_known
const v15 = (v74) => {return (v53(v59(v74), "list") !== false ? (v53(v60(v74), 3) !== false ? v53(v75(v62(v74)), "%λ") : false) : false)}, v15f = made(v15, 1)   // is_λ
const v16 = (v76) => {return ((() => {const v77 = v71(v53(v59(v76), "list")); if (v77 !== false) {return v77} else {return ((() => {const v78 = v79(v76); if (v78 !== false) {return v78} else {return ((() => {const v80 = v53(v75(v62(v76)), "%from"); if (v80 !== false) {return v80} else {return v53(v75(v62(v76)), "%constant")}})())}})())}})())}, v16f = made(v16, 1)   // is_atom
const v17 = (v81, v82) => {if (v16(v81) !== false) {return v81} else {if (v11(v81) !== false) {const v83 = v84(v57(1, v81), v82); if (v7(v83) !== false) {return list(v62(v81), v85(v83))} else {return v5(v83)}} else {if (v12(v81) !== false) {return v18(v17(v62(v81), v82), v17(v57(1, v81), v82))} else {return (true !== false ? v86(made((v87) => {return v17(v87, v82)}, 1), v81) : undefined)}}}}, v17f = made(v17, 2)   // filled
const v18 = (v88, v89) => {if (v15(v88) !== false) {return v22(made((v90, v91) => {return v85(v90)}, 2), v57(2, v88), (v92 ??= value(symbol("far"))), list(v19(v62(v57(1, v88)), v89)))} else {return list(v88, v89)}}, v18f = made(v18, 2)   // fill
const v19 = (v93, v94) => {return list(v93, v94)}, v19f = made(v19, 2)   // renaming
const v20 = (v95) => {return direct((v43 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v95)}, v20f = made(v20, 1)   // old
const v21 = (v96) => {return direct((v43 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v45 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v96))}, v21f = made(v21, 1)   // new
const v22 = (v97, v98, v99, v100) => {if (v53(v59(v98), "symbol") !== false) {return v23(v100, v98)} else {if (v16(v98) !== false) {return v98} else {if (v11(v98) !== false) {return list(v62(v98), direct(direct(v97)(v9(v98)))(v99))} else {if (v15(v98) !== false) {const v101 = v102(v103("x", v104(v99))); return v105(v101, v22(v97, v57(2, v98), v106(v99, 1), v107(v19(v62(v57(1, v98)), v101), v100)))} else {return (true !== false ? v86(made((v108) => {return v22(v97, v108, v99, v100)}, 1), v98) : undefined)}}}}}, v22f = made(v22, 4)   // renamed
const v23 = (v109, v110) => {if (v79(v109) !== false) {return v110} else {if (v53(v20(v62(v109)), v110) !== false) {return v21(v62(v109))} else {return v23(v68(v109), v110)}}}, v23f = made(v23, 2)   // lookup
const v24 = (v111, v112) => {return v113(v111, v112, "", made((v114) => {return v115(((() => {const v116 = v117(v112); return v27(v111, v116)})()), list("□", v114))}, 1))}, v24f = made(v24, 2)   // box_rule
const v25 = (v118, v119) => {return v113(v118, v119, "", made((v120) => {return v115(((() => {const v121 = v117(v119); return list(v63("$"), v121)})()), v6(v118, v120))}, 1))}, v25f = made(v25, 2)   // splice_rule
const v26 = (v122, v123) => {return v113(v122, v123, "U", made((v124) => {return v115(((() => {const v125 = v117(v123); return v126(list("□", v125))})()), list("U", v124))}, 1))}, v26f = made(v26, 2)   // code_type
const v27 = (v127, v128) => {v129(v127, v22(made((v130, v131) => {return list()}, 2), v28(v29(v127, v128, list(), list())), 0, list())); return list(v63("box"), v128)}, v27f = made(v27, 2)   // boxed
const v28 = (v132) => {if (v11(v132) !== false) {return "$"} else {if (v16(v132) !== false) {return v132} else {return v86((v133 ??= value(symbol("without_splices"))), v132)}}}, v28f = made(v28, 1)   // without_splices
const v29 = (v134, v135, v136, v137) => {if ((v11(v135) !== false ? v72(made((v138) => {return v139(v138, v57(1, v135))}, 1), v137) : false) !== false) {return v140(v134, "$ can't use a variable of the code around it")} else {if ((v10(v135) !== false ? v53(v62(v135), v63("box")) : false) !== false) {v29(v134, v57(1, v135), list(), v137); return v135} else {if (((() => {const v142 = (v72(made((v143) => {return v53(v144(v143), v135)}, 1), v145(v134)) !== false ? v71(v72(direct((v146 ??= value(symbol("=="))))(v135), v136)) : false); if (v142 !== false) {return v142} else {return (v72(direct((v146 ??= value(symbol("=="))))(v135), v137) !== false ? v71(v72(direct((v146 ??= value(symbol("=="))))(v135), v136)) : false)}})()) !== false) {return v140(v134, v103(v147(v75(v135)), " is not code, so box can't use it"))} else {if (((() => {const v148 = v16(v135); if (v148 !== false) {return v148} else {return v11(v135)}})()) !== false) {return v135} else {return (true !== false ? v86(made((v149) => {if (v15(v135) !== false) {return v29(v134, v149, v67(v136, v57(1, v135)), v67(v137, v57(1, v135)))} else {return v29(v134, v149, v136, v137)}}, 1), v135) : undefined)}}}}}, v29f = made(v29, 4)   // closed
const v30 = (v150, v151, v152) => {((() => {const v162 = (v53(v60(v152), 2) !== false ? v53(v75(v62(v152)), "box") : false); if (v162 !== false) {return v162} else {return v140(v150, v103("a pattern for ", v103(v163(v151), " is a name or (box p)")))}})()); const v153 = v145(v150); const v154 = v164(v150); const v155 = v164(v154); v165(v154, v102("%holes"), list()); v166(v155, v102("%unbound"), direct((v167 ??= value(symbol("hole"))))(v154)); v166(v155, v102("_"), direct((v167 ??= value(symbol("hole"))))(v154)); const v156 = v168(v155, v68(v152)); const v157 = v169((v53(v54(v170(v150, v156)), "hole") !== false ? v171(v155, v6(v150, v151), v156) : v156)); (v139((v172 ??= value(symbol("unknown_hole"))), v157) !== false ? v140(v150, "can't tell the type of a variable in this pattern") : false); ((() => {const v173 = v53(v54(v170(v150, v156)), "hole"); if (v173 !== false) {return v173} else {return v35(v154, v6(v150, v151), v170(v150, v156))}})()); v29(v150, v157, list(), list()); const v158 = v174(v154, v102("%holes")); (v72(made((v175) => {return v71(v72(made((v176) => {return v53(v144(v176), v57(1, v62(v175)))}, 1), v158))}, 1), v31(v157)) !== false ? v140(v150, "only a name can stand for code in a pattern, not $") : false); (v72(made((v177) => {return v72(made((v178) => {return v71(v53(v59(v178), "symbol"))}, 1), v68(v177))}, 1), v31(v157)) !== false ? v140(v150, "a name in this pattern would be for code of only some variables") : false); v165(v154, v102("%locals"), v67(v153, v158)); const v159 = v86(made((v179) => {return v180(v144(v179), list())}, 1), v158); const v160 = (v11(v157) !== false ? "x" : v181("other", list(v63("match_code"), v85(v157)), list(), false, list(v182("anything else", 0)))); const v161 = (v11(v157) !== false ? v62(v159) : v180(list(v63("box"), v157), v159)); return v183(v154, v160, v86(direct((v185 ??= value(symbol("take"))))(1), v158), v161, list())}, v30f = made(v30, 3)   // code_pattern
const v31 = (v186) => {if (v12(v186) !== false) {return list(v13(v186))} else {if (v16(v186) !== false) {return list()} else {return v187(v86((v188 ??= value(symbol("holes"))), v186))}}}, v31f = made(v31, 1)   // holes
const v32 = (v189, v190, v191) => {return v192(v115((v172 ??= value(symbol("unknown_hole"))), list("hole", made((v193, v194) => {return v33(v189, v62(v191), v193, v194)}, 2))), v68(v191))}, v32f = made(v32, 3)   // hole
const v33 = (v195, v196, v197, v198) => {(v139("hole", v202((v203 ??= value(symbol("type"))), v198, 0)) !== false ? v140(v197, "can't tell the type of a variable in this pattern") : false); const v199 = v86(made((v204) => {return list(v144(v204), v202((v203 ??= value(symbol("type"))), v205(v204), 0))}, 1), v206(v60(v145(v195)), v145(v197))); const v200 = v207(v196); const v201 = list("□", v174(v197, v208(v199, v202((v203 ??= value(symbol("type"))), v198, 0)))); v209(v195, (v53(v75(v196), "_") !== false ? v200 : v196), v200, v201, v210(v201, v200)); v165(v195, v102("%holes"), v67(v174(v195, v102("%holes")), list(v211(v200, v201)))); return v115(v34(list(v63("$"), v200), v86((v212 ??= value(symbol("local"))), v199)), v198)}, v33f = made(v33, 4)   // filled_hole
const v34 = (v213, v214) => {if (v79(v214) !== false) {return v213} else {return v34(list(v213, v62(v214)), v68(v214))}}, v34f = made(v34, 2)   // give_code
const v35 = (v215, v216, v217) => {if ((v53(v54(v216), "made") !== false ? (v53(v54(v217), "made") !== false ? v53(v218(v216), v218(v217)) : false) : false) !== false) {return v219(v215, v220(v216), v220(v217))} else {return v221(v215, (v203 ??= value(symbol("type"))), v216, v217)}}, v35f = made(v35, 3)   // agree
const v36 = (v222, v223) => {if (v7(v223) !== false) {return "stuck"} else {return v37(v222, v22(made((v224, v225) => {return v85(v224)}, 2), v5(v223), (v92 ??= value(symbol("far"))), list()), list())}}, v36f = made(v36, 2)   // match_code
const v37 = (v226, v227, v228) => {if (v12(v226) !== false) {return v38(v86(direct((v229 ??= value(symbol("lookup"))))(v228), v68(v13(v226))), v86((v230 ??= value(symbol("new"))), v228), v227)} else {if (v12(v227) !== false) {return "stuck"} else {if (v53(v59(v226), "symbol") !== false) {if (v53(v227, v23(v228, v226)) !== false) {return list()} else {return "no"}} else {if (((() => {const v231 = v16(v226); if (v231 !== false) {return v231} else {return ((() => {const v232 = v16(v227); if (v232 !== false) {return v232} else {return v71(v53(v60(v226), v60(v227)))}})())}})()) !== false) {if (v53(v226, v227) !== false) {return list()} else {return "no"}} else {if ((v15(v226) !== false ? v15(v227) : false) !== false) {return v37(v57(2, v226), v57(2, v227), v67(v228, list(v19(v62(v57(1, v226)), v62(v57(1, v227))))))} else {return (true !== false ? v39(v226, v227, v228) : undefined)}}}}}}, v37f = made(v37, 3)   // matches
const v38 = (v233, v234, v235) => {if (v71(v72(made((v236) => {return (v139(v236, v235) !== false ? v71(v72(direct((v146 ??= value(symbol("=="))))(v236), v233)) : false)}, 1), v234)) !== false) {return list(v8(v237(v233, v235)))} else {return (true !== false ? (v14(v235) !== false ? "no" : "stuck") : undefined)}}, v38f = made(v38, 3)   // filled_by
const v39 = (v238, v239, v240) => {if (v79(v238) !== false) {return list()} else {return v241(v37(v62(v238), v62(v239), v240), v39(v68(v238), v68(v239), v240))}}, v39f = made(v39, 3)   // matches_each
let v43
let v45
const v51 = direct(value(symbol("must_be")), 3)
const v53 = direct(primitive(symbol("equal?")))
const v54 = direct(value(symbol("tag")), 1)
const v57 = direct(value(symbol("at")), 2)
const v59 = direct(primitive(symbol("kind")))
const v60 = direct(value(symbol("length")), 1)
const v62 = direct(primitive(symbol("car")))
const v63 = direct(value(symbol("reference")), 1)
const v67 = (v242, v243) => {if (v79(v242) !== false) {return v243} else {return v107(v62(v242), v67(v68(v242), v243))}}, v67f = made(v67, 1)   // append
const v68 = direct(primitive(symbol("cdr")))
const v71 = (v244) => {return v245(v244, false)}, v71f = made(v71, 1)   // not
const v72 = (v246, v247) => {if (v79(v247) !== false) {return false} else {return ((v248) => v248 !== false ? v248 : v72(v246, v68(v247)))(direct(v246)(v62(v247)))}}, v72f = made(v72, 1)   // any
const v75 = direct(value(symbol("name")), 1)
const v79 = direct(primitive(symbol("null?")))
const v84 = direct(primitive(symbol("eval")))
const v85 = direct(value(symbol("as_constant")), 1)
const v86 = (v249, v250) => {if (v79(v250) !== false) {return null} else {return v107(direct(v249)(v62(v250)), v86(v249, v68(v250)))}}, v86f = made(v86, 1)   // map
let v92
const v102 = direct(primitive(symbol("string->symbol")))
const v103 = direct(primitive(symbol("string-append")))
const v104 = direct(primitive(symbol("show")))
const v105 = direct(value(symbol("lambda")), 2)
const v106 = direct(primitive(symbol("+")))
const v107 = direct(primitive(symbol("cons")))
const v113 = direct(value(symbol("infer")), 4)
const v115 = direct(value(symbol("typed")), 2)
const v117 = direct(value(symbol("as_code")), 1)
const v126 = direct(value(symbol("data")), 1)
const v129 = direct(value(symbol("coded")), 2)
let v133
const v139 = direct(value(symbol("mentions")), 2)
const v140 = direct(value(symbol("complain")), 2)
const v144 = direct(value(symbol("local")), 1)
const v145 = direct(value(symbol("locals")), 1)
let v146
const v147 = direct(value(symbol("stem")), 1)
const v163 = direct(value(symbol("type_text")), 1)
const v164 = direct(value(symbol("enter")), 1)
const v165 = direct(value(symbol("assign")), 3)
const v166 = direct(value(symbol("declare")), 3)
let v167
const v168 = direct(value(symbol("expression")), 2)
const v169 = direct(value(symbol("code")), 1)
const v170 = direct(value(symbol("type_of")), 2)
const v171 = direct(value(symbol("expect")), 3)
let v172
const v174 = direct(value(symbol("evaluate")), 2)
const v180 = direct(value(symbol("argument_tree")), 2)
const v181 = direct(value(symbol("constructor_shape")), 5)
const v182 = direct(value(symbol("alternative")), 2)
const v183 = direct(value(symbol("read_pattern")), 5)
const v184 = direct(value(symbol("take")), 2)
let v185
const v187 = direct(value(symbol("concat")), 1)
let v188
const v192 = direct(value(symbol("parsed")), 2)
const v202 = direct(value(symbol("quote")), 3)
let v203
const v205 = direct(value(symbol("its_sort")), 1)
const v206 = direct(value(symbol("drop")), 2)
const v207 = direct(value(symbol("unique")), 1)
const v208 = direct(value(symbol("products")), 2)
const v209 = direct(value(symbol("introduce")), 5)
const v210 = direct(value(symbol("variable_of")), 2)
const v211 = direct(value(symbol("assumption")), 2)
let v212
const v218 = direct(value(symbol("atom")), 1)
const v219 = direct(value(symbol("solve")), 3)
const v220 = direct(value(symbol("operands")), 1)
const v221 = direct(value(symbol("solve_one")), 4)
let v229
let v230
const v237 = direct(value(symbol("abstracted")), 2)
const v241 = direct(value(symbol("both")), 2)
const v245 = direct(primitive(symbol("eq?")))
return {"matches_each": v39f, "filled_by": v38f, "matches": v37f, "match_code": v36f, "agree": v35f, "give_code": v34f, "filled_hole": v33f, "hole": v32f, "holes": v31f, "code_pattern": v30f, "closed": v29f, "without_splices": v28f, "boxed": v27f, "code_type": v26f, "splice_rule": v25f, "box_rule": v24f, "lookup": v23f, "renamed": v22f, "new": v21f, "old": v20f, "renaming": v19f, "fill": v18f, "filled": v17f, "is_atom": v16f, "is_λ": v15f, "all_known": v14f, "spine": v13f, "from_splice": v12f, "is_splice": v11f, "is_pair": v10f, "unknown_in": v9f, "code_value": v8f, "is_unknown": v7f, "content": v6f, "contents": v5f, "box_value": v4f, "coded_type": v3f, "form": v2f, "box_type": v1f}

