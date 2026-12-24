// dfb40b84b09106d706d222bec1a3b2a6b75136e8 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v42, v43) => {return list(v42, v43)}, v1f = made(v1, 2)   // box_type
const v2 = (v44) => {return direct((v45 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v44)}, v2f = made(v2, 1)   // form
const v3 = (v46) => {return direct((v45 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v47 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v46))}, v3f = made(v3, 1)   // coded_type
const v4 = (v48, v49) => {return list(v48, v49)}, v4f = made(v4, 2)   // box_value
const v5 = (v50) => {return direct((v45 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v47 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v50))}, v5f = made(v5, 1)   // contents
const v6 = (v51, v52) => {return v3(v53(v51, "□", v52))}, v6f = made(v6, 2)   // content
const v7 = (v54) => {return v55(v56(v54), "stuck")}, v7f = made(v7, 1)   // is_unknown
const v8 = (v57) => {if (v11(v57) !== false) {return v9(v57)} else {return list("code", v57)}}, v8f = made(v8, 1)   // code_value
const v9 = (v58) => {return v59(1, v59(1, v58))}, v9f = made(v9, 1)   // unknown_in
const v10 = (v60) => {return (v55(v61(v60), "list") !== false ? v55(v62(v60), 2) : false)}, v10f = made(v10, 1)   // is_pair
const v11 = (v63) => {return (v10(v63) !== false ? v55(v64(v63), v65("$")) : false)}, v11f = made(v11, 1)   // is_splice
const v12 = (v66) => {return ((() => {const v67 = v11(v66); if (v67 !== false) {return v67} else {return (v10(v66) !== false ? v12(v64(v66)) : false)}})())}, v12f = made(v12, 1)   // from_splice
const v13 = (v68) => {if (v11(v68) !== false) {return list(v68)} else {return v69(v13(v64(v68)), v70(v68))}}, v13f = made(v13, 1)   // spine
const v14 = (v71) => {return ((() => {const v72 = v16(v71); if (v72 !== false) {return v72} else {return (v73(v11(v71)) !== false ? v73(v74(made((v75) => {return v73(v14(v75))}, 1), v71)) : false)}})())}, v14f = made(v14, 1)   // all_known
const v15 = (v76) => {return (v55(v61(v76), "list") !== false ? (v55(v62(v76), 3) !== false ? v55(v77(v64(v76)), "%λ") : false) : false)}, v15f = made(v15, 1)   // is_λ
const v16 = (v78) => {return ((() => {const v79 = v73(v55(v61(v78), "list")); if (v79 !== false) {return v79} else {return ((() => {const v80 = v81(v78); if (v80 !== false) {return v80} else {return ((() => {const v82 = v55(v77(v64(v78)), "%from"); if (v82 !== false) {return v82} else {return v55(v77(v64(v78)), "%constant")}})())}})())}})())}, v16f = made(v16, 1)   // is_atom
const v17 = (v83, v84) => {if (v16(v83) !== false) {return v83} else {if (v11(v83) !== false) {const v85 = v86(v59(1, v83), v84); if (v7(v85) !== false) {return list(v64(v83), v87(v85))} else {return v5(v85)}} else {if (v12(v83) !== false) {return v18(v17(v64(v83), v84), v17(v59(1, v83), v84))} else {return (true !== false ? v88(made((v89) => {return v17(v89, v84)}, 1), v83) : undefined)}}}}, v17f = made(v17, 2)   // filled
const v18 = (v90, v91) => {if (v15(v90) !== false) {return v22(made((v92, v93) => {return v87(v92)}, 2), v59(2, v90), (v94 ??= value(symbol("far"))), list(v19(v64(v59(1, v90)), v91)))} else {return list(v90, v91)}}, v18f = made(v18, 2)   // fill
const v19 = (v95, v96) => {return list(v95, v96)}, v19f = made(v19, 2)   // renaming
const v20 = (v97) => {return direct((v45 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v97)}, v20f = made(v20, 1)   // old
const v21 = (v98) => {return direct((v45 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v47 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v98))}, v21f = made(v21, 1)   // new
const v22 = (v99, v100, v101, v102) => {if (v55(v61(v100), "symbol") !== false) {return v23(v102, v100)} else {if (v16(v100) !== false) {return v100} else {if (v11(v100) !== false) {return list(v64(v100), direct(direct(v99)(v9(v100)))(v101))} else {if (v15(v100) !== false) {const v103 = v104(v105("x", v106(v101))); return v107(v103, v22(v99, v59(2, v100), v108(v101, 1), v109(v19(v64(v59(1, v100)), v103), v102)))} else {return (true !== false ? v88(made((v110) => {return v22(v99, v110, v101, v102)}, 1), v100) : undefined)}}}}}, v22f = made(v22, 4)   // renamed
const v23 = (v111, v112) => {if (v81(v111) !== false) {return v112} else {if (v55(v20(v64(v111)), v112) !== false) {return v21(v64(v111))} else {return v23(v70(v111), v112)}}}, v23f = made(v23, 2)   // lookup
const v24 = (v113, v114) => {return v115(v113, v114, "", made((v116) => {return v117(((() => {const v118 = v119(v114); return v26(v113, v118)})()), list("□", v116))}, 1))}, v24f = made(v24, 2)   // box_rule
const v25 = (v120, v121) => {return v115(v120, v121, "", made((v122) => {return v117(((() => {const v123 = v119(v121); return list(v65("$"), v123)})()), v6(v120, v122))}, 1))}, v25f = made(v25, 2)   // splice_rule
const v26 = (v124, v125) => {v126(v124, v22(made((v127, v128) => {return list()}, 2), v27(v28(v124, v125, list(), list())), 0, list())); return list(v65("box"), v125)}, v26f = made(v26, 2)   // boxed
const v27 = (v129) => {if (v11(v129) !== false) {return "$"} else {if (v16(v129) !== false) {return v129} else {return v88((v130 ??= value(symbol("without_splices"))), v129)}}}, v27f = made(v27, 1)   // without_splices
const v28 = (v131, v132, v133, v134) => {if ((v11(v132) !== false ? v74(made((v135) => {return v136(v135, v59(1, v132))}, 1), v134) : false) !== false) {return v137(v131, "$ can't use a variable of the code around it")} else {if ((v10(v132) !== false ? v55(v64(v132), v65("box")) : false) !== false) {v28(v131, v59(1, v132), list(), v134); return v132} else {if (((() => {const v139 = (v74(made((v140) => {return v55(v141(v140), v132)}, 1), v142(v131)) !== false ? v73(v74(direct((v143 ??= value(symbol("=="))))(v132), v133)) : false); if (v139 !== false) {return v139} else {return (v74(direct((v143 ??= value(symbol("=="))))(v132), v134) !== false ? v73(v74(direct((v143 ??= value(symbol("=="))))(v132), v133)) : false)}})()) !== false) {return v137(v131, v105(v144(v77(v132)), " is not code, so box can't use it"))} else {if (((() => {const v145 = v16(v132); if (v145 !== false) {return v145} else {return v11(v132)}})()) !== false) {return v132} else {return (true !== false ? v88(made((v146) => {if (v15(v132) !== false) {return v28(v131, v146, v69(v133, v59(1, v132)), v69(v134, v59(1, v132)))} else {return v28(v131, v146, v133, v134)}}, 1), v132) : undefined)}}}}}, v28f = made(v28, 4)   // closed
const v29 = (v147, v148, v149) => {((() => {const v159 = (v55(v62(v149), 2) !== false ? v55(v77(v64(v149)), "box") : false); if (v159 !== false) {return v159} else {return v137(v147, v105("a pattern for ", v105(v160(v148), " is a name or (box p)")))}})()); const v150 = v142(v147); const v151 = v161(v147); const v152 = v161(v151); v162(v151, v104("%holes"), list()); v163(v152, v104("%unbound"), direct((v164 ??= value(symbol("hole"))))(v151)); v163(v152, v104("_"), direct((v164 ??= value(symbol("hole"))))(v151)); const v153 = v165(v152, v70(v149)); const v154 = v166((v55(v56(v167(v147, v153)), "hole") !== false ? v168(v152, v6(v147, v148), v153) : v153)); (v136((v169 ??= value(symbol("unknown_hole"))), v154) !== false ? v137(v147, "can't tell the type of a variable in this pattern") : false); ((() => {const v170 = v55(v56(v167(v147, v153)), "hole"); if (v170 !== false) {return v170} else {return v34(v151, v6(v147, v148), v167(v147, v153))}})()); v28(v147, v154, list(), list()); const v155 = v171(v151, v104("%holes")); (v74(made((v172) => {return v73(v74(made((v173) => {return v55(v141(v173), v59(1, v64(v172)))}, 1), v155))}, 1), v30(v154)) !== false ? v137(v147, "only a name can stand for code in a pattern, not $") : false); (v74(made((v174) => {return v74(made((v175) => {return v73(v55(v61(v175), "symbol"))}, 1), v70(v174))}, 1), v30(v154)) !== false ? v137(v147, "a name in this pattern would be for code of only some variables") : false); v162(v151, v104("%locals"), v69(v150, v155)); const v156 = v88(made((v176) => {return v177(v141(v176), list())}, 1), v155); const v157 = (v11(v154) !== false ? "x" : v178("other", list(v65("match_code"), v87(v154)), list(), false, list(v179("anything else", 0)))); const v158 = (v11(v154) !== false ? v64(v156) : v177(list(v65("box"), v154), v156)); return v180(v151, v157, v88(direct((v182 ??= value(symbol("take"))))(1), v155), v158, list())}, v29f = made(v29, 3)   // code_pattern
const v30 = (v183) => {if (v12(v183) !== false) {return list(v13(v183))} else {if (v16(v183) !== false) {return list()} else {return v184(v88((v185 ??= value(symbol("holes"))), v183))}}}, v30f = made(v30, 1)   // holes
const v31 = (v186, v187, v188) => {return v189(v117((v169 ??= value(symbol("unknown_hole"))), list("hole", made((v190, v191) => {return v32(v186, v64(v188), v190, v191)}, 2))), v70(v188))}, v31f = made(v31, 3)   // hole
const v32 = (v192, v193, v194, v195) => {(v136("hole", v199((v200 ??= value(symbol("type"))), v195, 0)) !== false ? v137(v194, "can't tell the type of a variable in this pattern") : false); const v196 = v88(made((v201) => {return list(v141(v201), v199((v200 ??= value(symbol("type"))), v202(v201), 0))}, 1), v203(v62(v142(v192)), v142(v194))); const v197 = v204(v193); const v198 = list("□", v171(v194, v205(v196, v199((v200 ??= value(symbol("type"))), v195, 0)))); v206(v192, (v55(v77(v193), "_") !== false ? v197 : v193), v197, v198, v207(v198, v197)); v162(v192, v104("%holes"), v69(v171(v192, v104("%holes")), list(v208(v197, v198)))); return v117(v33(list(v65("$"), v197), v88((v209 ??= value(symbol("local"))), v196)), v195)}, v32f = made(v32, 4)   // filled_hole
const v33 = (v210, v211) => {if (v81(v211) !== false) {return v210} else {return v33(list(v210, v64(v211)), v70(v211))}}, v33f = made(v33, 2)   // give_code
const v34 = (v212, v213, v214) => {if ((v55(v56(v213), "made") !== false ? (v55(v56(v214), "made") !== false ? v55(v215(v213), v215(v214)) : false) : false) !== false) {return v216(v212, v217(v213), v217(v214))} else {return v218(v212, (v200 ??= value(symbol("type"))), v213, v214)}}, v34f = made(v34, 3)   // agree
const v35 = (v219) => {const v220 = v88(made((v223) => {return v59(1, v64(v223))}, 1), v30(v219)); v88(made((v224) => {return v225((v226 ??= value(symbol("all_unknown"))), v224, true)}, 1), v220); const v221 = v37((v227 ??= value(symbol("hole_term"))), v219); const v222 = v64(v228(made((v229) => {return direct(direct((v230 ??= value(symbol("each"))))(made((v231) => {return direct(direct((v233 ??= value(symbol("#"))))(v231))(v229)}, 1)))(v38(v219))}, 1), v220, v234(false))); return made((v235) => {if (v7(v235) !== false) {return "stuck"} else {return v36(v220, v236(v221, (v14(v5(v235)) !== false ? v5(v235) : v37((v237 ??= value(symbol("stuck_term"))), v5(v235))), v222))}}, 1)}, v35f = made(v35, 1)   // match_code
const v36 = (v238, v239) => {if (v81(v239) !== false) {return "no"} else {if (v240(v64(v239)) !== false) {return "stuck"} else {return (true !== false ? v88(made((v241) => {return v8(v242(v234(false), v64(v239), v243(v64(v239), v241)))}, 1), v238) : undefined)}}}, v36f = made(v36, 2)   // matched
const v37 = (v244, v245) => {if (v12(v245) !== false) {return direct(v244)(v13(v245))} else {if (v16(v245) !== false) {return v245} else {return v88(direct((v246 ??= value(symbol("as_term"))))(v244), v245)}}}, v37f = made(v37, 2)   // as_term
const v38 = (v247) => {if (v16(v247) !== false) {return list()} else {if (v15(v247) !== false) {return v69(v59(1, v247), v38(v59(2, v247)))} else {return v184(v88((v248 ??= value(symbol("binders"))), v247))}}}, v38f = made(v38, 1)   // binders
const v39 = (v249) => {return v40(v59(1, v64(v249)), v70(v249))}, v39f = made(v39, 1)   // hole_term
const v40 = (v250, v251) => {if (v81(v251) !== false) {return v250} else {return v40(v252(v250, v64(v251)), v70(v251))}}, v40f = made(v40, 2)   // called_with
const v41 = (v253) => {return v69(list(v104("%stuck"), made((v254) => {return v64(v253)}, 1)), v88(direct((v246 ??= value(symbol("as_term"))))((v237 ??= value(symbol("stuck_term")))), v70(v253)))}, v41f = made(v41, 1)   // stuck_term
let v45
let v47
const v53 = direct(value(symbol("must_be")), 3)
const v55 = direct(primitive(symbol("equal?")))
const v56 = direct(value(symbol("tag")), 1)
const v59 = direct(value(symbol("at")), 2)
const v61 = direct(primitive(symbol("kind")))
const v62 = direct(value(symbol("length")), 1)
const v64 = direct(primitive(symbol("car")))
const v65 = direct(value(symbol("reference")), 1)
const v69 = (v255, v256) => {if (v81(v255) !== false) {return v256} else {return v109(v64(v255), v69(v70(v255), v256))}}, v69f = made(v69, 1)   // append
const v70 = direct(primitive(symbol("cdr")))
const v73 = (v257) => {return v258(v257, false)}, v73f = made(v73, 1)   // not
const v74 = (v259, v260) => {if (v81(v260) !== false) {return false} else {return ((v261) => v261 !== false ? v261 : v74(v259, v70(v260)))(direct(v259)(v64(v260)))}}, v74f = made(v74, 1)   // any
const v77 = direct(value(symbol("name")), 1)
const v81 = direct(primitive(symbol("null?")))
const v86 = direct(primitive(symbol("eval")))
const v87 = direct(value(symbol("as_constant")), 1)
const v88 = (v262, v263) => {if (v81(v263) !== false) {return null} else {return v109(direct(v262)(v64(v263)), v88(v262, v70(v263)))}}, v88f = made(v88, 1)   // map
let v94
const v104 = direct(primitive(symbol("string->symbol")))
const v105 = direct(primitive(symbol("string-append")))
const v106 = direct(primitive(symbol("show")))
const v107 = direct(value(symbol("lambda")), 2)
const v108 = direct(primitive(symbol("+")))
const v109 = direct(primitive(symbol("cons")))
const v115 = direct(value(symbol("infer")), 4)
const v117 = direct(value(symbol("typed")), 2)
const v119 = direct(value(symbol("as_code")), 1)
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
const v199 = direct(value(symbol("quote")), 3)
let v200
const v202 = direct(value(symbol("its_sort")), 1)
const v203 = direct(value(symbol("drop")), 2)
const v204 = direct(value(symbol("unique")), 1)
const v205 = direct(value(symbol("products")), 2)
const v206 = direct(value(symbol("introduce")), 5)
const v207 = direct(value(symbol("variable_of")), 2)
const v208 = direct(value(symbol("assumption")), 2)
let v209
const v215 = direct(value(symbol("atom")), 1)
const v216 = direct(value(symbol("solve")), 3)
const v217 = direct(value(symbol("operands")), 1)
const v218 = direct(value(symbol("solve_one")), 4)
const v225 = direct(value(symbol("put")), 3)
let v226
let v227
const v228 = direct(value(symbol("each")), 3)
let v230
const v232 = direct(value(symbol("#")), 3)
let v233
const v234 = direct(primitive(symbol("extend")))
const v236 = direct(value(symbol("≐")), 3)
let v237
const v240 = direct(value(symbol("is_unsolved")), 1)
const v242 = direct(value(symbol("filled_in")), 3)
const v243 = direct(value(symbol("walk")), 2)
let v246
let v248
const v252 = direct(value(symbol("·")), 2)
const v258 = direct(primitive(symbol("eq?")))
return {"stuck_term": v41f, "called_with": v40f, "hole_term": v39f, "binders": v38f, "as_term": v37f, "matched": v36f, "match_code": v35f, "agree": v34f, "give_code": v33f, "filled_hole": v32f, "hole": v31f, "holes": v30f, "code_pattern": v29f, "closed": v28f, "without_splices": v27f, "boxed": v26f, "splice_rule": v25f, "box_rule": v24f, "lookup": v23f, "renamed": v22f, "new": v21f, "old": v20f, "renaming": v19f, "fill": v18f, "filled": v17f, "is_atom": v16f, "is_λ": v15f, "all_known": v14f, "spine": v13f, "from_splice": v12f, "is_splice": v11f, "is_pair": v10f, "unknown_in": v9f, "code_value": v8f, "is_unknown": v7f, "content": v6f, "contents": v5f, "box_value": v4f, "coded_type": v3f, "form": v2f, "box_type": v1f}

