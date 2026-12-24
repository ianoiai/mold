// ef41cf1951d61b74ad6f6e8655a504c09f3ae2f1 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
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
let v115; const v24 = (...a) => (v115 ??= direct(value(symbol("box_rule")), 2))(...a)   // box_rule
let v119; const v25 = (...a) => (v119 ??= direct(value(symbol("splice_rule")), 2))(...a)   // splice_rule
let v123; const v26 = (...a) => (v123 ??= direct(value(symbol("code_type")), 2))(...a)   // code_type
const v27 = (v124, v125) => {v126(v124, v22(made((v127, v128) => {return list()}, 2), v28(v29(v124, v125, list(), list())), 0, list())); return list(v63("box"), v125)}, v27f = made(v27, 2)   // boxed
const v28 = (v129) => {if (v11(v129) !== false) {return "$"} else {if (v16(v129) !== false) {return v129} else {return v86((v130 ??= value(symbol("without_splices"))), v129)}}}, v28f = made(v28, 1)   // without_splices
const v29 = (v131, v132, v133, v134) => {if ((v11(v132) !== false ? v72(made((v135) => {return v136(v135, v57(1, v132))}, 1), v134) : false) !== false) {return v137(v131, "$ can't use a variable of the code around it")} else {if ((v10(v132) !== false ? v53(v62(v132), v63("box")) : false) !== false) {v29(v131, v57(1, v132), list(), v134); return v132} else {if (((() => {const v139 = (v72(made((v140) => {return v53(v141(v140), v132)}, 1), v142(v131)) !== false ? v71(v72(direct((v143 ??= value(symbol("=="))))(v132), v133)) : false); if (v139 !== false) {return v139} else {return (v72(direct((v143 ??= value(symbol("=="))))(v132), v134) !== false ? v71(v72(direct((v143 ??= value(symbol("=="))))(v132), v133)) : false)}})()) !== false) {return v137(v131, v103(v144(v75(v132)), " is not code, so box can't use it"))} else {if (((() => {const v145 = v16(v132); if (v145 !== false) {return v145} else {return v11(v132)}})()) !== false) {return v132} else {return (true !== false ? v86(made((v146) => {if (v15(v132) !== false) {return v29(v131, v146, v67(v133, v57(1, v132)), v67(v134, v57(1, v132)))} else {return v29(v131, v146, v133, v134)}}, 1), v132) : undefined)}}}}}, v29f = made(v29, 4)   // closed
const v30 = (v147, v148, v149) => {((() => {const v159 = (v53(v60(v149), 2) !== false ? v53(v75(v62(v149)), "box") : false); if (v159 !== false) {return v159} else {return v137(v147, v103("a pattern for ", v103(v160(v148), " is a name or (box p)")))}})()); const v150 = v142(v147); const v151 = v161(v147); const v152 = v161(v151); v162(v151, v102("%holes"), list()); v163(v152, v102("%unbound"), direct((v164 ??= value(symbol("hole"))))(v151)); v163(v152, v102("_"), direct((v164 ??= value(symbol("hole"))))(v151)); const v153 = v165(v152, v68(v149)); const v154 = v166((v53(v54(v167(v147, v153)), "hole") !== false ? v168(v152, v6(v147, v148), v153) : v153)); (v136((v169 ??= value(symbol("unknown_hole"))), v154) !== false ? v137(v147, "can't tell the type of a variable in this pattern") : false); ((() => {const v170 = v53(v54(v167(v147, v153)), "hole"); if (v170 !== false) {return v170} else {return v35(v151, v6(v147, v148), v167(v147, v153))}})()); v29(v147, v154, list(), list()); const v155 = v171(v151, v102("%holes")); (v72(made((v172) => {return v71(v72(made((v173) => {return v53(v141(v173), v57(1, v62(v172)))}, 1), v155))}, 1), v31(v154)) !== false ? v137(v147, "only a name can stand for code in a pattern, not $") : false); (v72(made((v174) => {return v72(made((v175) => {return v71(v53(v59(v175), "symbol"))}, 1), v68(v174))}, 1), v31(v154)) !== false ? v137(v147, "a name in this pattern would be for code of only some variables") : false); v162(v151, v102("%locals"), v67(v150, v155)); const v156 = v86(made((v176) => {return v177(v141(v176), list())}, 1), v155); const v157 = (v11(v154) !== false ? "x" : v178("other", list(v63("match_code"), v85(v154)), list(), false, list(v179("anything else", 0)))); const v158 = (v11(v154) !== false ? v62(v156) : v177(list(v63("box"), v154), v156)); return v180(v151, v157, v86(direct((v182 ??= value(symbol("take"))))(1), v155), v158, list())}, v30f = made(v30, 3)   // code_pattern
const v31 = (v183) => {if (v12(v183) !== false) {return list(v13(v183))} else {if (v16(v183) !== false) {return list()} else {return v184(v86((v185 ??= value(symbol("holes"))), v183))}}}, v31f = made(v31, 1)   // holes
const v32 = (v186, v187, v188) => {return v189(v190((v169 ??= value(symbol("unknown_hole"))), list("hole", made((v191, v192) => {return v33(v186, v62(v188), v191, v192)}, 2))), v68(v188))}, v32f = made(v32, 3)   // hole
const v33 = (v193, v194, v195, v196) => {(v136("hole", v200((v201 ??= value(symbol("type"))), v196, 0)) !== false ? v137(v195, "can't tell the type of a variable in this pattern") : false); const v197 = v86(made((v202) => {return list(v141(v202), v200((v201 ??= value(symbol("type"))), v203(v202), 0))}, 1), v204(v60(v142(v193)), v142(v195))); const v198 = v205(v194); const v199 = list("□", v171(v195, v206(v197, v200((v201 ??= value(symbol("type"))), v196, 0)))); v207(v193, (v53(v75(v194), "_") !== false ? v198 : v194), v198, v199, v208(v199, v198)); v162(v193, v102("%holes"), v67(v171(v193, v102("%holes")), list(v209(v198, v199)))); return v190(v34(list(v63("$"), v198), v86((v210 ??= value(symbol("local"))), v197)), v196)}, v33f = made(v33, 4)   // filled_hole
const v34 = (v211, v212) => {if (v79(v212) !== false) {return v211} else {return v34(list(v211, v62(v212)), v68(v212))}}, v34f = made(v34, 2)   // give_code
const v35 = (v213, v214, v215) => {if ((v53(v54(v214), "made") !== false ? (v53(v54(v215), "made") !== false ? v53(v216(v214), v216(v215)) : false) : false) !== false) {return v217(v213, v218(v214), v218(v215))} else {return v219(v213, (v201 ??= value(symbol("type"))), v214, v215)}}, v35f = made(v35, 3)   // agree
const v36 = (v220, v221) => {if (v7(v221) !== false) {return "stuck"} else {return v37(v220, v22(made((v222, v223) => {return v85(v222)}, 2), v5(v221), (v92 ??= value(symbol("far"))), list()), list())}}, v36f = made(v36, 2)   // match_code
const v37 = (v224, v225, v226) => {if (v12(v224) !== false) {return v38(v86(direct((v227 ??= value(symbol("lookup"))))(v226), v68(v13(v224))), v86((v228 ??= value(symbol("new"))), v226), v225)} else {if (v12(v225) !== false) {return "stuck"} else {if (v53(v59(v224), "symbol") !== false) {if (v53(v225, v23(v226, v224)) !== false) {return list()} else {return "no"}} else {if (((() => {const v229 = v16(v224); if (v229 !== false) {return v229} else {return ((() => {const v230 = v16(v225); if (v230 !== false) {return v230} else {return v71(v53(v60(v224), v60(v225)))}})())}})()) !== false) {if (v53(v224, v225) !== false) {return list()} else {return "no"}} else {if ((v15(v224) !== false ? v15(v225) : false) !== false) {return v37(v57(2, v224), v57(2, v225), v67(v226, list(v19(v62(v57(1, v224)), v62(v57(1, v225))))))} else {return (true !== false ? v39(v224, v225, v226) : undefined)}}}}}}, v37f = made(v37, 3)   // matches
const v38 = (v231, v232, v233) => {if (v71(v72(made((v234) => {return (v136(v234, v233) !== false ? v71(v72(direct((v143 ??= value(symbol("=="))))(v234), v231)) : false)}, 1), v232)) !== false) {return list(v8(v235(v231, v233)))} else {return (true !== false ? (v14(v233) !== false ? "no" : "stuck") : undefined)}}, v38f = made(v38, 3)   // filled_by
const v39 = (v236, v237, v238) => {if (v79(v236) !== false) {return list()} else {return v239(v37(v62(v236), v62(v237), v238), v39(v68(v236), v68(v237), v238))}}, v39f = made(v39, 3)   // matches_each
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
const v67 = (v240, v241) => {if (v79(v240) !== false) {return v241} else {return v107(v62(v240), v67(v68(v240), v241))}}, v67f = made(v67, 1)   // append
const v68 = direct(primitive(symbol("cdr")))
const v71 = (v242) => {return v243(v242, false)}, v71f = made(v71, 1)   // not
const v72 = (v244, v245) => {if (v79(v245) !== false) {return false} else {return ((v246) => v246 !== false ? v246 : v72(v244, v68(v245)))(direct(v244)(v62(v245)))}}, v72f = made(v72, 1)   // any
const v75 = direct(value(symbol("name")), 1)
const v79 = direct(primitive(symbol("null?")))
const v84 = direct(primitive(symbol("eval")))
const v85 = direct(value(symbol("as_constant")), 1)
const v86 = (v247, v248) => {if (v79(v248) !== false) {return null} else {return v107(direct(v247)(v62(v248)), v86(v247, v68(v248)))}}, v86f = made(v86, 1)   // map
let v92
const v102 = direct(primitive(symbol("string->symbol")))
const v103 = direct(primitive(symbol("string-append")))
const v104 = direct(primitive(symbol("show")))
const v105 = direct(value(symbol("lambda")), 2)
const v106 = direct(primitive(symbol("+")))
const v107 = direct(primitive(symbol("cons")))
const v113 = direct(value(symbol("infer")), 4)
const v126 = direct(value(symbol("coded")), 2)
let v130
const v136 = direct(value(symbol("mentions")), 2)
const v137 = direct(value(symbol("complain")), 2)
const v141 = direct(value(symbol("local")), 1)
const v142 = direct(value(symbol("locals")), 1)
let v143
const v144 = direct(value(symbol("stem")), 1)
const v160 = direct(value(symbol("type_text")), 1)
const v161 = direct(value(symbol("enter")), 1)
const v162 = direct(value(symbol("assign")), 3)
const v163 = direct(value(symbol("declare")), 3)
let v164
const v165 = direct(value(symbol("expression")), 2)
const v166 = direct(value(symbol("code")), 1)
const v167 = direct(value(symbol("type_of")), 2)
const v168 = direct(value(symbol("expect")), 3)
let v169
const v171 = direct(value(symbol("evaluate")), 2)
const v177 = direct(value(symbol("argument_tree")), 2)
const v178 = direct(value(symbol("constructor_shape")), 5)
const v179 = direct(value(symbol("alternative")), 2)
const v180 = direct(value(symbol("read_pattern")), 5)
const v181 = direct(value(symbol("take")), 2)
let v182
const v184 = direct(value(symbol("concat")), 1)
let v185
const v189 = direct(value(symbol("parsed")), 2)
const v190 = direct(value(symbol("typed")), 2)
const v200 = direct(value(symbol("quote")), 3)
let v201
const v203 = direct(value(symbol("its_sort")), 1)
const v204 = direct(value(symbol("drop")), 2)
const v205 = direct(value(symbol("unique")), 1)
const v206 = direct(value(symbol("products")), 2)
const v207 = direct(value(symbol("introduce")), 5)
const v208 = direct(value(symbol("variable_of")), 2)
const v209 = direct(value(symbol("assumption")), 2)
let v210
const v216 = direct(value(symbol("atom")), 1)
const v217 = direct(value(symbol("solve")), 3)
const v218 = direct(value(symbol("operands")), 1)
const v219 = direct(value(symbol("solve_one")), 4)
let v227
let v228
const v235 = direct(value(symbol("abstracted")), 2)
const v239 = direct(value(symbol("both")), 2)
const v243 = direct(primitive(symbol("eq?")))
return {"matches_each": v39f, "filled_by": v38f, "matches": v37f, "match_code": v36f, "agree": v35f, "give_code": v34f, "filled_hole": v33f, "hole": v32f, "holes": v31f, "code_pattern": v30f, "closed": v29f, "without_splices": v28f, "boxed": v27f, "lookup": v23f, "renamed": v22f, "new": v21f, "old": v20f, "renaming": v19f, "fill": v18f, "filled": v17f, "is_atom": v16f, "is_λ": v15f, "all_known": v14f, "spine": v13f, "from_splice": v12f, "is_splice": v11f, "is_pair": v10f, "unknown_in": v9f, "code_value": v8f, "is_unknown": v7f, "content": v6f, "contents": v5f, "box_value": v4f, "coded_type": v3f, "form": v2f, "box_type": v1f}

