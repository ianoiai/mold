// 31ca31ec87878d3afd4d48871e7eca14844dfc5d digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v28, v29) => {return v30(1, v31(v28, "□", v29))}, v1f = made(v1, 2)   // content
const v2 = (v32) => {return v33(v34(v32), "stuck")}, v2f = made(v2, 1)   // is_unknown
const v3 = (v35) => {if (v6(v35) !== false) {return v4(v35)} else {return list("code", v35)}}, v3f = made(v3, 1)   // code_value
const v4 = (v36) => {return v30(1, v30(1, v36))}, v4f = made(v4, 1)   // unknown_in
const v5 = (v37) => {return (v33(v38(v37), "list") !== false ? v33(v39(v37), 2) : false)}, v5f = made(v5, 1)   // is_pair
const v6 = (v40) => {return (v5(v40) !== false ? v33(v41(v40), v42("$")) : false)}, v6f = made(v6, 1)   // is_splice
const v7 = (v43) => {return ((() => {const v44 = v6(v43); if (v44 !== false) {return v44} else {return (v5(v43) !== false ? v7(v41(v43)) : false)}})())}, v7f = made(v7, 1)   // from_splice
const v8 = (v45) => {return (v33(v38(v45), "list") !== false ? (v33(v39(v45), 3) !== false ? v33(v46(v41(v45)), "%λ") : false) : false)}, v8f = made(v8, 1)   // is_λ
const v9 = (v47) => {return ((() => {const v48 = v49(v33(v38(v47), "list")); if (v48 !== false) {return v48} else {return ((() => {const v50 = v51(v47); if (v50 !== false) {return v50} else {return ((() => {const v52 = v33(v46(v41(v47)), "%from"); if (v52 !== false) {return v52} else {return v33(v46(v41(v47)), "%constant")}})())}})())}})())}, v9f = made(v9, 1)   // is_atom
const v10 = (v53, v54) => {if (v9(v53) !== false) {return v53} else {if (v6(v53) !== false) {const v55 = v56(v30(1, v53), v54); if (v2(v55) !== false) {return list(v41(v53), v57(v55))} else {return v30(1, v55)}} else {if (v7(v53) !== false) {return v11(v10(v41(v53), v54), v10(v30(1, v53), v54))} else {return (true !== false ? v58(made((v59) => {return v10(v59, v54)}, 1), v53) : undefined)}}}}, v10f = made(v10, 2)   // filled
const v11 = (v60, v61) => {if (v8(v60) !== false) {return v12(made((v62, v63) => {return v57(v62)}, 2), v30(2, v60), (v64 ??= value(symbol("far"))), list(list(v41(v30(1, v60)), v61)))} else {return list(v60, v61)}}, v11f = made(v11, 2)   // fill
const v12 = (v65, v66, v67, v68) => {if (v33(v38(v66), "symbol") !== false) {return v13(v68, v66)} else {if (v9(v66) !== false) {return v66} else {if (v6(v66) !== false) {return list(v41(v66), direct(direct(v65)(v4(v66)))(v67))} else {if (v8(v66) !== false) {const v69 = v70(v71("x", v72(v67))); return v73(v69, v12(v65, v30(2, v66), v74(v67, 1), v75(list(v41(v30(1, v66)), v69), v68)))} else {return (true !== false ? v58(made((v76) => {return v12(v65, v76, v67, v68)}, 1), v66) : undefined)}}}}}, v12f = made(v12, 4)   // renamed
const v13 = (v77, v78) => {if (v51(v77) !== false) {return v78} else {if (v33(v30(0, v41(v77)), v78) !== false) {return v30(1, v41(v77))} else {return v13(v79(v77), v78)}}}, v13f = made(v13, 2)   // lookup
let v84; const v14 = (...a) => (v84 ??= direct(value(symbol("box_rule")), 2))(...a)   // box_rule
let v88; const v15 = (...a) => (v88 ??= direct(value(symbol("splice_rule")), 2))(...a)   // splice_rule
let v92; const v16 = (...a) => (v92 ??= direct(value(symbol("code_type")), 2))(...a)   // code_type
const v17 = (v93, v94) => {v95(v93, v12(made((v96, v97) => {return list()}, 2), v18(v19(v93, v94, list(), list())), 0, list())); return list(v42("box"), v94)}, v17f = made(v17, 2)   // boxed
const v18 = (v98) => {if (v6(v98) !== false) {return "$"} else {if (v9(v98) !== false) {return v98} else {return v58((v99 ??= value(symbol("without_splices"))), v98)}}}, v18f = made(v18, 1)   // without_splices
const v19 = (v100, v101, v102, v103) => {if ((v6(v101) !== false ? v104(made((v105) => {return v106(v105, v30(1, v101))}, 1), v103) : false) !== false) {return v107(v100, "$ can't use a variable of the code around it")} else {if ((v5(v101) !== false ? v33(v41(v101), v42("box")) : false) !== false) {v19(v100, v30(1, v101), list(), v103); return v101} else {if (((() => {const v109 = (v104(made((v110) => {return v33(v30(0, v110), v101)}, 1), v111(v100)) !== false ? v49(v104(direct((v112 ??= value(symbol("=="))))(v101), v102)) : false); if (v109 !== false) {return v109} else {return (v104(direct((v112 ??= value(symbol("=="))))(v101), v103) !== false ? v49(v104(direct((v112 ??= value(symbol("=="))))(v101), v102)) : false)}})()) !== false) {return v107(v100, v71(v113(v46(v101)), " is not code, so box can't use it"))} else {if (((() => {const v114 = v9(v101); if (v114 !== false) {return v114} else {return v6(v101)}})()) !== false) {return v101} else {return (true !== false ? v58(made((v115) => {if (v8(v101) !== false) {return v19(v100, v115, v116(v102, v30(1, v101)), v116(v103, v30(1, v101)))} else {return v19(v100, v115, v102, v103)}}, 1), v101) : undefined)}}}}}, v19f = made(v19, 4)   // closed
const v20 = (v117, v118, v119) => {((() => {const v129 = (v33(v39(v119), 2) !== false ? v33(v46(v41(v119)), "box") : false); if (v129 !== false) {return v129} else {return v107(v117, v71("a pattern for ", v71(v130(v118), " is a name or (box p)")))}})()); const v120 = v111(v117); const v121 = v131(v117); const v122 = v131(v121); v132(v121, v70("%holes"), list()); v133(v122, v70("%unbound"), direct((v134 ??= value(symbol("hole"))))(v121)); v133(v122, v70("_"), direct((v134 ??= value(symbol("hole"))))(v121)); const v123 = v135(v122, v79(v119)); const v124 = v136((v33(v34(v137(v117, v123)), "hole") !== false ? v138(v122, v1(v117, v118), v123) : v123)); (v106((v139 ??= value(symbol("unknown_hole"))), v124) !== false ? v107(v117, "can't tell the type of a variable in this pattern") : false); ((() => {const v140 = v33(v34(v137(v117, v123)), "hole"); if (v140 !== false) {return v140} else {return v24(v121, v1(v117, v118), v137(v117, v123))}})()); v19(v117, v124, list(), list()); const v125 = v141(v121, v70("%holes")); v132(v121, v70("%locals"), v116(v120, v125)); const v126 = v58(made((v142) => {return list(v41(v142), list())}, 1), v125); const v127 = (v6(v124) !== false ? "x" : list("other", list(v42("match_code"), v57(v124)), list(), list(list("anything else", 0)))); const v128 = (v6(v124) !== false ? v41(v126) : list(list(v42("box"), v124), v126)); return list(v121, v127, v58(direct((v144 ??= value(symbol("take"))))(1), v125), v128, list())}, v20f = made(v20, 3)   // code_pattern
const v21 = (v145, v146, v147) => {return list(v148((v139 ??= value(symbol("unknown_hole"))), list("hole", made((v149, v150) => {return v22(v145, v41(v147), v149, v150)}, 2))), v79(v147))}, v21f = made(v21, 3)   // hole
const v22 = (v151, v152, v153, v154) => {const v155 = v58(made((v158) => {return list(v30(0, v158), v159((v160 ??= value(symbol("type"))), v30(1, v158), 0))}, 1), v161(v39(v111(v151)), v111(v153))); const v156 = v162(v152); const v157 = list("□", v141(v153, v163(v155, v159((v160 ??= value(symbol("type"))), v154, 0)))); v164(v151, (v33(v46(v152), "_") !== false ? v156 : v152), v156, v157, v165(v157, v156)); v132(v151, v70("%holes"), v116(v141(v151, v70("%holes")), list(list(v156, v157)))); return v148(v23(list(v42("$"), v156), v58((v166 ??= value(symbol("head"))), v155)), v154)}, v22f = made(v22, 4)   // filled_hole
const v23 = (v167, v168) => {if (v51(v168) !== false) {return v167} else {return v23(list(v167, v41(v168)), v79(v168))}}, v23f = made(v23, 2)   // give_code
const v24 = (v169, v170, v171) => {if ((v33(v34(v170), "made") !== false ? (v33(v34(v171), "made") !== false ? v33(v30(1, v170), v30(1, v171)) : false) : false) !== false) {return v172(v169, v30(2, v170), v30(2, v171))} else {return v173(v169, (v160 ??= value(symbol("type"))), v170, v171)}}, v24f = made(v24, 3)   // agree
const v25 = (v174, v175) => {if (v2(v175) !== false) {return "stuck"} else {return v26(v174, v12(made((v176, v177) => {return v57(v176)}, 2), v30(1, v175), (v64 ??= value(symbol("far"))), list()), list())}}, v25f = made(v25, 2)   // match_code
const v26 = (v178, v179, v180) => {if (v7(v178) !== false) {return list(v3(v181(v58(direct((v182 ??= value(symbol("at"))))(1), v180), v179)))} else {if (v7(v179) !== false) {return "stuck"} else {if (v33(v38(v178), "symbol") !== false) {if (v33(v179, v13(v180, v178)) !== false) {return list()} else {return "no"}} else {if (((() => {const v183 = v9(v178); if (v183 !== false) {return v183} else {return ((() => {const v184 = v9(v179); if (v184 !== false) {return v184} else {return v49(v33(v39(v178), v39(v179)))}})())}})()) !== false) {if (v33(v178, v179) !== false) {return list()} else {return "no"}} else {if ((v8(v178) !== false ? v8(v179) : false) !== false) {return v26(v30(2, v178), v30(2, v179), v116(v180, list(list(v41(v30(1, v178)), v41(v30(1, v179))))))} else {return (true !== false ? v27(v178, v179, v180) : undefined)}}}}}}, v26f = made(v26, 3)   // matches
const v27 = (v185, v186, v187) => {if (v51(v185) !== false) {return list()} else {return v188(v26(v41(v185), v41(v186), v187), v27(v79(v185), v79(v186), v187))}}, v27f = made(v27, 3)   // matches_each
const v30 = direct(value(symbol("at")), 2)
const v31 = direct(value(symbol("must_be")), 3)
const v33 = direct(primitive(symbol("equal?")))
const v34 = direct(value(symbol("tag")), 1)
const v38 = direct(primitive(symbol("kind")))
const v39 = direct(value(symbol("length")), 1)
const v41 = direct(primitive(symbol("car")))
const v42 = direct(value(symbol("reference")), 1)
const v46 = direct(value(symbol("name")), 1)
const v49 = (v189) => {return v190(v189, false)}, v49f = made(v49, 1)   // not
const v51 = direct(primitive(symbol("null?")))
const v56 = direct(primitive(symbol("eval")))
const v57 = direct(value(symbol("as_constant")), 1)
const v58 = (v191, v192) => {if (v51(v192) !== false) {return null} else {return v75(direct(v191)(v41(v192)), v58(v191, v79(v192)))}}, v58f = made(v58, 1)   // map
let v64
const v70 = direct(primitive(symbol("string->symbol")))
const v71 = direct(primitive(symbol("string-append")))
const v72 = direct(primitive(symbol("show")))
const v73 = direct(value(symbol("lambda")), 2)
const v74 = direct(primitive(symbol("+")))
const v75 = direct(primitive(symbol("cons")))
const v79 = direct(primitive(symbol("cdr")))
const v82 = direct(value(symbol("infer")), 4)
const v95 = direct(value(symbol("coded")), 2)
let v99
const v104 = (v193, v194) => {if (v51(v194) !== false) {return false} else {return ((v195) => v195 !== false ? v195 : v104(v193, v79(v194)))(direct(v193)(v41(v194)))}}, v104f = made(v104, 1)   // any
const v106 = direct(value(symbol("mentions")), 2)
const v107 = direct(value(symbol("complain")), 2)
const v111 = direct(value(symbol("locals")), 1)
let v112
const v113 = direct(value(symbol("stem")), 1)
const v116 = (v196, v197) => {if (v51(v196) !== false) {return v197} else {return v75(v41(v196), v116(v79(v196), v197))}}, v116f = made(v116, 1)   // append
const v130 = direct(value(symbol("type_text")), 1)
const v131 = direct(value(symbol("enter")), 1)
const v132 = direct(value(symbol("assign")), 3)
const v133 = direct(value(symbol("declare")), 3)
let v134
const v135 = direct(value(symbol("expression")), 2)
const v136 = direct(value(symbol("code")), 1)
const v137 = direct(value(symbol("type_of")), 2)
const v138 = direct(value(symbol("expect")), 3)
let v139
const v141 = direct(value(symbol("evaluate")), 2)
const v143 = direct(value(symbol("take")), 2)
let v144
const v148 = direct(value(symbol("typed")), 2)
const v159 = direct(value(symbol("quote")), 3)
let v160
const v161 = direct(value(symbol("drop")), 2)
const v162 = direct(value(symbol("unique")), 1)
const v163 = direct(value(symbol("products")), 2)
const v164 = direct(value(symbol("introduce")), 5)
const v165 = direct(value(symbol("variable_of")), 2)
let v166
const v172 = direct(value(symbol("solve")), 3)
const v173 = direct(value(symbol("solve_one")), 4)
const v181 = direct(value(symbol("abstracted")), 2)
let v182
const v188 = direct(value(symbol("both")), 2)
const v190 = direct(primitive(symbol("eq?")))
return {"matches_each": v27f, "matches": v26f, "match_code": v25f, "agree": v24f, "give_code": v23f, "filled_hole": v22f, "hole": v21f, "code_pattern": v20f, "closed": v19f, "without_splices": v18f, "boxed": v17f, "lookup": v13f, "renamed": v12f, "fill": v11f, "filled": v10f, "is_atom": v9f, "is_λ": v8f, "from_splice": v7f, "is_splice": v6f, "is_pair": v5f, "unknown_in": v4f, "code_value": v3f, "is_unknown": v2f, "content": v1f}

