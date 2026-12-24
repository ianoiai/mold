// ef7be0116fa9a2b33738aa9c99217b1805cea093 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v43, v44) => {return list(v43, v44)}, v1f = made(v1, 2)   // box_type
const v2 = (v45) => {return direct((v46 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v45)}, v2f = made(v2, 1)   // form
const v3 = (v47) => {return direct((v46 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v48 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v47))}, v3f = made(v3, 1)   // coded_type
const v4 = (v49, v50) => {return list(v49, v50)}, v4f = made(v4, 2)   // box_value
const v5 = (v51) => {return direct((v46 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v48 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v51))}, v5f = made(v5, 1)   // contents
const v6 = (v52, v53) => {return v3(v54(v52, "□", v53))}, v6f = made(v6, 2)   // content
const v7 = (v55) => {return v56(v57(v55), "stuck")}, v7f = made(v7, 1)   // is_unknown
const v8 = (v58) => {if (v11(v58) !== false) {return v9(v58)} else {return list("code", v58)}}, v8f = made(v8, 1)   // code_value
const v9 = (v59) => {return v60(1, v60(1, v59))}, v9f = made(v9, 1)   // unknown_in
const v10 = (v61) => {return (v56(v62(v61), "list") !== false ? v56(v63(v61), 2) : false)}, v10f = made(v10, 1)   // is_pair
const v11 = (v64) => {return (v10(v64) !== false ? v56(v65(v64), v66("$")) : false)}, v11f = made(v11, 1)   // is_splice
const v12 = (v67) => {return ((() => {const v68 = v11(v67); if (v68 !== false) {return v68} else {return (v10(v67) !== false ? v12(v65(v67)) : false)}})())}, v12f = made(v12, 1)   // from_splice
const v13 = (v69) => {if (v11(v69) !== false) {return list(v69)} else {return v70(v13(v65(v69)), v71(v69))}}, v13f = made(v13, 1)   // spine
const v14 = (v72) => {return ((() => {const v73 = v16(v72); if (v73 !== false) {return v73} else {return (v74(v11(v72)) !== false ? v74(v75(made((v76) => {return v74(v14(v76))}, 1), v72)) : false)}})())}, v14f = made(v14, 1)   // all_known
const v15 = (v77) => {return (v56(v62(v77), "list") !== false ? (v56(v63(v77), 3) !== false ? v56(v78(v65(v77)), "%λ") : false) : false)}, v15f = made(v15, 1)   // is_λ
const v16 = (v79) => {return ((() => {const v80 = v74(v56(v62(v79), "list")); if (v80 !== false) {return v80} else {return ((() => {const v81 = v82(v79); if (v81 !== false) {return v81} else {return ((() => {const v83 = v56(v78(v65(v79)), "%from"); if (v83 !== false) {return v83} else {return v56(v78(v65(v79)), "%constant")}})())}})())}})())}, v16f = made(v16, 1)   // is_atom
const v17 = (v84, v85) => {if (v16(v84) !== false) {return v84} else {if (v11(v84) !== false) {const v86 = v87(v60(1, v84), v85); if (v7(v86) !== false) {return list(v65(v84), v88(v86))} else {return v5(v86)}} else {if (v12(v84) !== false) {return v18(v17(v65(v84), v85), v17(v60(1, v84), v85))} else {return (true !== false ? v89(made((v90) => {return v17(v90, v85)}, 1), v84) : undefined)}}}}, v17f = made(v17, 2)   // filled
const v18 = (v91, v92) => {if (v15(v91) !== false) {return v22(made((v93, v94) => {return v88(v93)}, 2), v60(2, v91), (v95 ??= value(symbol("far"))), list(v19(v65(v60(1, v91)), v92)))} else {return list(v91, v92)}}, v18f = made(v18, 2)   // fill
const v19 = (v96, v97) => {return list(v96, v97)}, v19f = made(v19, 2)   // renaming
const v20 = (v98) => {return direct((v46 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v98)}, v20f = made(v20, 1)   // old
const v21 = (v99) => {return direct((v46 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v48 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v99))}, v21f = made(v21, 1)   // new
const v22 = (v100, v101, v102, v103) => {if (v56(v62(v101), "symbol") !== false) {return v23(v103, v101)} else {if (v16(v101) !== false) {return v101} else {if (v11(v101) !== false) {return list(v65(v101), direct(direct(v100)(v9(v101)))(v102))} else {if (v15(v101) !== false) {const v104 = v105(v106("x", v107(v102))); return v108(v104, v22(v100, v60(2, v101), v109(v102, 1), v110(v19(v65(v60(1, v101)), v104), v103)))} else {return (true !== false ? v89(made((v111) => {return v22(v100, v111, v102, v103)}, 1), v101) : undefined)}}}}}, v22f = made(v22, 4)   // renamed
const v23 = (v112, v113) => {if (v82(v112) !== false) {return v113} else {if (v56(v20(v65(v112)), v113) !== false) {return v21(v65(v112))} else {return v23(v71(v112), v113)}}}, v23f = made(v23, 2)   // lookup
const v24 = (v114, v115) => {return v116(v114, v115, "", made((v117) => {return v118(((() => {const v119 = v120(v115); return v27(v114, v119)})()), list("□", v117))}, 1))}, v24f = made(v24, 2)   // box_rule
const v25 = (v121, v122) => {return v116(v121, v122, "", made((v123) => {return v118(((() => {const v124 = v120(v122); return list(v66("$"), v124)})()), v6(v121, v123))}, 1))}, v25f = made(v25, 2)   // splice_rule
const v26 = (v125, v126) => {return v116(v125, v126, "U", made((v127) => {return v118(((() => {const v128 = v120(v126); return v129(list("□", v128))})()), list("U", v127))}, 1))}, v26f = made(v26, 2)   // code_type
const v27 = (v130, v131) => {v132(v130, v22(made((v133, v134) => {return list()}, 2), v28(v29(v130, v131, list(), list())), 0, list())); return list(v66("box"), v131)}, v27f = made(v27, 2)   // boxed
const v28 = (v135) => {if (v11(v135) !== false) {return "$"} else {if (v16(v135) !== false) {return v135} else {return v89((v136 ??= value(symbol("without_splices"))), v135)}}}, v28f = made(v28, 1)   // without_splices
const v29 = (v137, v138, v139, v140) => {if ((v11(v138) !== false ? v75(made((v141) => {return v142(v141, v60(1, v138))}, 1), v140) : false) !== false) {return v143(v137, "$ can't use a variable of the code around it")} else {if ((v10(v138) !== false ? v56(v65(v138), v66("box")) : false) !== false) {v29(v137, v60(1, v138), list(), v140); return v138} else {if (((() => {const v145 = (v75(made((v146) => {return v56(v147(v146), v138)}, 1), v148(v137)) !== false ? v74(v75(direct((v149 ??= value(symbol("=="))))(v138), v139)) : false); if (v145 !== false) {return v145} else {return (v75(direct((v149 ??= value(symbol("=="))))(v138), v140) !== false ? v74(v75(direct((v149 ??= value(symbol("=="))))(v138), v139)) : false)}})()) !== false) {return v143(v137, v106(v150(v78(v138)), " is not code, so box can't use it"))} else {if (((() => {const v151 = v16(v138); if (v151 !== false) {return v151} else {return v11(v138)}})()) !== false) {return v138} else {return (true !== false ? v89(made((v152) => {if (v15(v138) !== false) {return v29(v137, v152, v70(v139, v60(1, v138)), v70(v140, v60(1, v138)))} else {return v29(v137, v152, v139, v140)}}, 1), v138) : undefined)}}}}}, v29f = made(v29, 4)   // closed
const v30 = (v153, v154, v155) => {((() => {const v165 = (v56(v63(v155), 2) !== false ? v56(v78(v65(v155)), "box") : false); if (v165 !== false) {return v165} else {return v143(v153, v106("a pattern for ", v106(v166(v154), " is a name or (box p)")))}})()); const v156 = v148(v153); const v157 = v167(v153); const v158 = v167(v157); v168(v157, v105("%holes"), list()); v169(v158, v105("%unbound"), direct((v170 ??= value(symbol("hole"))))(v157)); v169(v158, v105("_"), direct((v170 ??= value(symbol("hole"))))(v157)); const v159 = v171(v158, v71(v155)); const v160 = v172((v56(v57(v173(v153, v159)), "hole") !== false ? v174(v158, v6(v153, v154), v159) : v159)); (v142((v175 ??= value(symbol("unknown_hole"))), v160) !== false ? v143(v153, "can't tell the type of a variable in this pattern") : false); ((() => {const v176 = v56(v57(v173(v153, v159)), "hole"); if (v176 !== false) {return v176} else {return v35(v157, v6(v153, v154), v173(v153, v159))}})()); v29(v153, v160, list(), list()); const v161 = v177(v157, v105("%holes")); (v75(made((v178) => {return v74(v75(made((v179) => {return v56(v147(v179), v60(1, v65(v178)))}, 1), v161))}, 1), v31(v160)) !== false ? v143(v153, "only a name can stand for code in a pattern, not $") : false); (v75(made((v180) => {return v75(made((v181) => {return v74(v56(v62(v181), "symbol"))}, 1), v71(v180))}, 1), v31(v160)) !== false ? v143(v153, "a name in this pattern would be for code of only some variables") : false); v168(v157, v105("%locals"), v70(v156, v161)); const v162 = v89(made((v182) => {return v183(v147(v182), list())}, 1), v161); const v163 = (v11(v160) !== false ? "x" : v184("other", list(v66("match_code"), v88(v160)), list(), false, list(v185("anything else", 0)))); const v164 = (v11(v160) !== false ? v65(v162) : v183(list(v66("box"), v160), v162)); return v186(v157, v163, v89(direct((v188 ??= value(symbol("take"))))(1), v161), v164, list())}, v30f = made(v30, 3)   // code_pattern
const v31 = (v189) => {if (v12(v189) !== false) {return list(v13(v189))} else {if (v16(v189) !== false) {return list()} else {return v190(v89((v191 ??= value(symbol("holes"))), v189))}}}, v31f = made(v31, 1)   // holes
const v32 = (v192, v193, v194) => {return v195(v118((v175 ??= value(symbol("unknown_hole"))), list("hole", made((v196, v197) => {return v33(v192, v65(v194), v196, v197)}, 2))), v71(v194))}, v32f = made(v32, 3)   // hole
const v33 = (v198, v199, v200, v201) => {(v142("hole", v205((v206 ??= value(symbol("type"))), v201, 0)) !== false ? v143(v200, "can't tell the type of a variable in this pattern") : false); const v202 = v89(made((v207) => {return list(v147(v207), v205((v206 ??= value(symbol("type"))), v208(v207), 0))}, 1), v209(v63(v148(v198)), v148(v200))); const v203 = v210(v199); const v204 = list("□", v177(v200, v211(v202, v205((v206 ??= value(symbol("type"))), v201, 0)))); v212(v198, (v56(v78(v199), "_") !== false ? v203 : v199), v203, v204, v213(v204, v203)); v168(v198, v105("%holes"), v70(v177(v198, v105("%holes")), list(v214(v203, v204)))); return v118(v34(list(v66("$"), v203), v89((v215 ??= value(symbol("local"))), v202)), v201)}, v33f = made(v33, 4)   // filled_hole
const v34 = (v216, v217) => {if (v82(v217) !== false) {return v216} else {return v34(list(v216, v65(v217)), v71(v217))}}, v34f = made(v34, 2)   // give_code
const v35 = (v218, v219, v220) => {if ((v56(v57(v219), "made") !== false ? (v56(v57(v220), "made") !== false ? v56(v221(v219), v221(v220)) : false) : false) !== false) {return v222(v218, v223(v219), v223(v220))} else {return v224(v218, (v206 ??= value(symbol("type"))), v219, v220)}}, v35f = made(v35, 3)   // agree
const v36 = (v225) => {const v226 = v89(made((v229) => {return v60(1, v65(v229))}, 1), v31(v225)); v89(made((v230) => {return v231((v232 ??= value(symbol("all_unknown"))), v230, true)}, 1), v226); const v227 = v38((v233 ??= value(symbol("hole_term"))), v225); const v228 = v65(v234(made((v235) => {return direct(direct((v236 ??= value(symbol("each"))))(made((v237) => {return direct(direct((v239 ??= value(symbol("#"))))(v237))(v235)}, 1)))(v39(v225))}, 1), v226, v240(false))); return made((v241) => {if (v7(v241) !== false) {return "stuck"} else {return v37(v226, v242(v227, (v14(v5(v241)) !== false ? v5(v241) : v38((v243 ??= value(symbol("stuck_term"))), v5(v241))), v228))}}, 1)}, v36f = made(v36, 1)   // match_code
const v37 = (v244, v245) => {if (v82(v245) !== false) {return "no"} else {if (v246(v65(v245)) !== false) {return "stuck"} else {return (true !== false ? v89(made((v247) => {return v8(v248(v240(false), v65(v245), v249(v65(v245), v247)))}, 1), v244) : undefined)}}}, v37f = made(v37, 2)   // matched
const v38 = (v250, v251) => {if (v12(v251) !== false) {return direct(v250)(v13(v251))} else {if (v16(v251) !== false) {return v251} else {return v89(direct((v252 ??= value(symbol("as_term"))))(v250), v251)}}}, v38f = made(v38, 2)   // as_term
const v39 = (v253) => {if (v16(v253) !== false) {return list()} else {if (v15(v253) !== false) {return v70(v60(1, v253), v39(v60(2, v253)))} else {return v190(v89((v254 ??= value(symbol("binders"))), v253))}}}, v39f = made(v39, 1)   // binders
const v40 = (v255) => {return v41(v60(1, v65(v255)), v71(v255))}, v40f = made(v40, 1)   // hole_term
const v41 = (v256, v257) => {if (v82(v257) !== false) {return v256} else {return v41(v258(v256, v65(v257)), v71(v257))}}, v41f = made(v41, 2)   // called_with
const v42 = (v259) => {return v70(list(v105("%stuck"), made((v260) => {return v65(v259)}, 1)), v89(direct((v252 ??= value(symbol("as_term"))))((v243 ??= value(symbol("stuck_term")))), v71(v259)))}, v42f = made(v42, 1)   // stuck_term
let v46
let v48
const v54 = direct(value(symbol("must_be")), 3)
const v56 = direct(primitive(symbol("equal?")))
const v57 = direct(value(symbol("tag")), 1)
const v60 = direct(value(symbol("at")), 2)
const v62 = direct(primitive(symbol("kind")))
const v63 = direct(value(symbol("length")), 1)
const v65 = direct(primitive(symbol("car")))
const v66 = direct(value(symbol("reference")), 1)
const v70 = (v261, v262) => {if (v82(v261) !== false) {return v262} else {return v110(v65(v261), v70(v71(v261), v262))}}, v70f = made(v70, 1)   // append
const v71 = direct(primitive(symbol("cdr")))
const v74 = (v263) => {return v264(v263, false)}, v74f = made(v74, 1)   // not
const v75 = (v265, v266) => {if (v82(v266) !== false) {return false} else {return ((v267) => v267 !== false ? v267 : v75(v265, v71(v266)))(direct(v265)(v65(v266)))}}, v75f = made(v75, 1)   // any
const v78 = direct(value(symbol("name")), 1)
const v82 = direct(primitive(symbol("null?")))
const v87 = direct(primitive(symbol("eval")))
const v88 = direct(value(symbol("as_constant")), 1)
const v89 = (v268, v269) => {if (v82(v269) !== false) {return null} else {return v110(direct(v268)(v65(v269)), v89(v268, v71(v269)))}}, v89f = made(v89, 1)   // map
let v95
const v105 = direct(primitive(symbol("string->symbol")))
const v106 = direct(primitive(symbol("string-append")))
const v107 = direct(primitive(symbol("show")))
const v108 = direct(value(symbol("lambda")), 2)
const v109 = direct(primitive(symbol("+")))
const v110 = direct(primitive(symbol("cons")))
const v116 = direct(value(symbol("infer")), 4)
const v118 = direct(value(symbol("typed")), 2)
const v120 = direct(value(symbol("as_code")), 1)
const v129 = direct(value(symbol("data")), 1)
const v132 = direct(value(symbol("coded")), 2)
let v136
const v142 = direct(value(symbol("mentions")), 2)
const v143 = direct(value(symbol("complain")), 2)
const v147 = direct(value(symbol("local")), 1)
const v148 = direct(value(symbol("locals")), 1)
let v149
const v150 = direct(value(symbol("stem")), 1)
const v166 = direct(value(symbol("type_text")), 1)
const v167 = direct(value(symbol("enter")), 1)
const v168 = direct(value(symbol("assign")), 3)
const v169 = direct(value(symbol("declare")), 3)
let v170
const v171 = direct(value(symbol("expression")), 2)
const v172 = direct(value(symbol("code")), 1)
const v173 = direct(value(symbol("type_of")), 2)
const v174 = direct(value(symbol("expect")), 3)
let v175
const v177 = direct(value(symbol("evaluate")), 2)
const v183 = direct(value(symbol("argument_tree")), 2)
const v184 = direct(value(symbol("constructor_shape")), 5)
const v185 = direct(value(symbol("alternative")), 2)
const v186 = direct(value(symbol("read_pattern")), 5)
const v187 = direct(value(symbol("take")), 2)
let v188
const v190 = direct(value(symbol("concat")), 1)
let v191
const v195 = direct(value(symbol("parsed")), 2)
const v205 = direct(value(symbol("quote")), 3)
let v206
const v208 = direct(value(symbol("its_sort")), 1)
const v209 = direct(value(symbol("drop")), 2)
const v210 = direct(value(symbol("unique")), 1)
const v211 = direct(value(symbol("products")), 2)
const v212 = direct(value(symbol("introduce")), 5)
const v213 = direct(value(symbol("variable_of")), 2)
const v214 = direct(value(symbol("assumption")), 2)
let v215
const v221 = direct(value(symbol("atom")), 1)
const v222 = direct(value(symbol("solve")), 3)
const v223 = direct(value(symbol("operands")), 1)
const v224 = direct(value(symbol("solve_one")), 4)
const v231 = direct(value(symbol("put")), 3)
let v232
let v233
const v234 = direct(value(symbol("each")), 3)
let v236
const v238 = direct(value(symbol("#")), 3)
let v239
const v240 = direct(primitive(symbol("extend")))
const v242 = direct(value(symbol("≐")), 3)
let v243
const v246 = direct(value(symbol("is_unsolved")), 1)
const v248 = direct(value(symbol("filled_in")), 3)
const v249 = direct(value(symbol("walk")), 2)
let v252
let v254
const v258 = direct(value(symbol("·")), 2)
const v264 = direct(primitive(symbol("eq?")))
return {"stuck_term": v42f, "called_with": v41f, "hole_term": v40f, "binders": v39f, "as_term": v38f, "matched": v37f, "match_code": v36f, "agree": v35f, "give_code": v34f, "filled_hole": v33f, "hole": v32f, "holes": v31f, "code_pattern": v30f, "closed": v29f, "without_splices": v28f, "boxed": v27f, "code_type": v26f, "splice_rule": v25f, "box_rule": v24f, "lookup": v23f, "renamed": v22f, "new": v21f, "old": v20f, "renaming": v19f, "fill": v18f, "filled": v17f, "is_atom": v16f, "is_λ": v15f, "all_known": v14f, "spine": v13f, "from_splice": v12f, "is_splice": v11f, "is_pair": v10f, "unknown_in": v9f, "code_value": v8f, "is_unknown": v7f, "content": v6f, "contents": v5f, "box_value": v4f, "coded_type": v3f, "form": v2f, "box_type": v1f}

