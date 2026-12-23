// c7d307b6e2e40fcf9af94e246159a93b7b87a9a5 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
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
const v17 = (v93, v94) => {v95(v93, v12(made((v96, v97) => {return list()}, 2), v18(v19(v93, v94, list())), 0, list())); return list(v42("box"), v94)}, v17f = made(v17, 2)   // boxed
const v18 = (v98) => {if (v6(v98) !== false) {return "$"} else {if (v9(v98) !== false) {return v98} else {return v58((v99 ??= value(symbol("without_splices"))), v98)}}}, v18f = made(v18, 1)   // without_splices
const v19 = (v100, v101, v102) => {if ((v6(v101) !== false ? v103(made((v104) => {return v105(v104, v30(1, v101))}, 1), v102) : false) !== false) {return v106(v100, "$ can't use a variable of the code around it")} else {if (v33(v101, v42("box")) !== false) {return v106(v100, "no code inside code")} else {if ((v103(made((v107) => {return v33(v30(0, v107), v101)}, 1), v108(v100)) !== false ? v49(v103(direct((v109 ??= value(symbol("=="))))(v101), v102)) : false) !== false) {return v106(v100, v71(v110(v46(v101)), " is not code, so box can't use it"))} else {if (((() => {const v111 = v9(v101); if (v111 !== false) {return v111} else {return v6(v101)}})()) !== false) {return v101} else {return (true !== false ? v58(made((v112) => {return v19(v100, v112, (v8(v101) !== false ? v113(v102, v30(1, v101)) : v102))}, 1), v101) : undefined)}}}}}, v19f = made(v19, 3)   // closed
const v20 = (v114, v115, v116) => {((() => {const v126 = (v33(v39(v116), 2) !== false ? v33(v46(v41(v116)), "box") : false); if (v126 !== false) {return v126} else {return v106(v114, v71("a pattern for ", v71(v127(v115), " is a name or (box p)")))}})()); const v117 = v108(v114); const v118 = v128(v114); const v119 = v128(v118); v129(v118, v70("%holes"), list()); v130(v119, v70("%unbound"), direct((v131 ??= value(symbol("hole"))))(v118)); v130(v119, v70("_"), direct((v131 ??= value(symbol("hole"))))(v118)); const v120 = v132(v119, v79(v116)); const v121 = v133((v33(v34(v134(v114, v120)), "hole") !== false ? v135(v119, v1(v114, v115), v120) : v120)); (v105((v136 ??= value(symbol("unknown_hole"))), v121) !== false ? v106(v114, "can't tell the type of a variable in this pattern") : false); ((() => {const v137 = v33(v34(v134(v114, v120)), "hole"); if (v137 !== false) {return v137} else {return v24(v118, v1(v114, v115), v134(v114, v120))}})()); v19(v114, v121, list()); const v122 = v138(v118, v70("%holes")); v129(v118, v70("%locals"), v113(v117, v122)); const v123 = v58(made((v139) => {return list(v41(v139), list())}, 1), v122); const v124 = (v6(v121) !== false ? "x" : list("other", list(v42("match_code"), v57(v121)), list(), list(list("anything else", 0)))); const v125 = (v6(v121) !== false ? v41(v123) : list(list(v42("box"), v121), v123)); return list(v118, v124, v58(direct((v141 ??= value(symbol("take"))))(1), v122), v125, list())}, v20f = made(v20, 3)   // code_pattern
const v21 = (v142, v143, v144) => {return list(v145((v136 ??= value(symbol("unknown_hole"))), list("hole", made((v146, v147) => {return v22(v142, v41(v144), v146, v147)}, 2))), v79(v144))}, v21f = made(v21, 3)   // hole
const v22 = (v148, v149, v150, v151) => {const v152 = v58(made((v155) => {return list(v30(0, v155), v156((v157 ??= value(symbol("type"))), v30(1, v155), 0))}, 1), v158(v39(v108(v148)), v108(v150))); const v153 = v159(v149); const v154 = list("□", v138(v150, v160(v152, v156((v157 ??= value(symbol("type"))), v151, 0)))); v161(v148, (v33(v46(v149), "_") !== false ? v153 : v149), v153, v154, v162(v154, v153)); v129(v148, v70("%holes"), v113(v138(v148, v70("%holes")), list(list(v153, v154)))); return v145(v23(list(v42("$"), v153), v58((v163 ??= value(symbol("head"))), v152)), v151)}, v22f = made(v22, 4)   // filled_hole
const v23 = (v164, v165) => {if (v51(v165) !== false) {return v164} else {return v23(list(v164, v41(v165)), v79(v165))}}, v23f = made(v23, 2)   // give_code
const v24 = (v166, v167, v168) => {if ((v33(v34(v167), "made") !== false ? (v33(v34(v168), "made") !== false ? v33(v30(1, v167), v30(1, v168)) : false) : false) !== false) {return v169(v166, v30(2, v167), v30(2, v168))} else {return v170(v166, (v157 ??= value(symbol("type"))), v167, v168)}}, v24f = made(v24, 3)   // agree
const v25 = (v171, v172) => {if (v2(v172) !== false) {return "stuck"} else {return v26(v171, v12(made((v173, v174) => {return v57(v173)}, 2), v30(1, v172), (v64 ??= value(symbol("far"))), list()), list())}}, v25f = made(v25, 2)   // match_code
const v26 = (v175, v176, v177) => {if (v7(v175) !== false) {return list(v3(v178(v58(direct((v179 ??= value(symbol("at"))))(1), v177), v176)))} else {if (v7(v176) !== false) {return "stuck"} else {if (v33(v38(v175), "symbol") !== false) {if (v33(v176, v13(v177, v175)) !== false) {return list()} else {return "no"}} else {if (((() => {const v180 = v9(v175); if (v180 !== false) {return v180} else {return ((() => {const v181 = v9(v176); if (v181 !== false) {return v181} else {return v49(v33(v39(v175), v39(v176)))}})())}})()) !== false) {if (v33(v175, v176) !== false) {return list()} else {return "no"}} else {if ((v8(v175) !== false ? v8(v176) : false) !== false) {return v26(v30(2, v175), v30(2, v176), v113(v177, list(list(v41(v30(1, v175)), v41(v30(1, v176))))))} else {return (true !== false ? v27(v175, v176, v177) : undefined)}}}}}}, v26f = made(v26, 3)   // matches
const v27 = (v182, v183, v184) => {if (v51(v182) !== false) {return list()} else {return v185(v26(v41(v182), v41(v183), v184), v27(v79(v182), v79(v183), v184))}}, v27f = made(v27, 3)   // matches_each
const v30 = direct(value(symbol("at")), 2)
const v31 = direct(value(symbol("must_be")), 3)
const v33 = direct(primitive(symbol("equal?")))
const v34 = direct(value(symbol("tag")), 1)
const v38 = direct(primitive(symbol("kind")))
const v39 = direct(value(symbol("length")), 1)
const v41 = direct(primitive(symbol("car")))
const v42 = direct(value(symbol("reference")), 1)
const v46 = direct(value(symbol("name")), 1)
const v49 = (v186) => {return v187(v186, false)}, v49f = made(v49, 1)   // not
const v51 = direct(primitive(symbol("null?")))
const v56 = direct(primitive(symbol("eval")))
const v57 = direct(value(symbol("as_constant")), 1)
const v58 = (v188, v189) => {if (v51(v189) !== false) {return null} else {return v75(direct(v188)(v41(v189)), v58(v188, v79(v189)))}}, v58f = made(v58, 1)   // map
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
const v103 = (v190, v191) => {if (v51(v191) !== false) {return false} else {return ((v192) => v192 !== false ? v192 : v103(v190, v79(v191)))(direct(v190)(v41(v191)))}}, v103f = made(v103, 1)   // any
const v105 = direct(value(symbol("mentions")), 2)
const v106 = direct(value(symbol("complain")), 2)
const v108 = direct(value(symbol("locals")), 1)
let v109
const v110 = direct(value(symbol("stem")), 1)
const v113 = (v193, v194) => {if (v51(v193) !== false) {return v194} else {return v75(v41(v193), v113(v79(v193), v194))}}, v113f = made(v113, 1)   // append
const v127 = direct(value(symbol("type_text")), 1)
const v128 = direct(value(symbol("enter")), 1)
const v129 = direct(value(symbol("assign")), 3)
const v130 = direct(value(symbol("declare")), 3)
let v131
const v132 = direct(value(symbol("expression")), 2)
const v133 = direct(value(symbol("code")), 1)
const v134 = direct(value(symbol("type_of")), 2)
const v135 = direct(value(symbol("expect")), 3)
let v136
const v138 = direct(value(symbol("evaluate")), 2)
const v140 = direct(value(symbol("take")), 2)
let v141
const v145 = direct(value(symbol("typed")), 2)
const v156 = direct(value(symbol("quote")), 3)
let v157
const v158 = direct(value(symbol("drop")), 2)
const v159 = direct(value(symbol("unique")), 1)
const v160 = direct(value(symbol("products")), 2)
const v161 = direct(value(symbol("introduce")), 5)
const v162 = direct(value(symbol("variable_of")), 2)
let v163
const v169 = direct(value(symbol("solve")), 3)
const v170 = direct(value(symbol("solve_one")), 4)
const v178 = direct(value(symbol("abstracted")), 2)
let v179
const v185 = direct(value(symbol("both")), 2)
const v187 = direct(primitive(symbol("eq?")))
return {"matches_each": v27f, "matches": v26f, "match_code": v25f, "agree": v24f, "give_code": v23f, "filled_hole": v22f, "hole": v21f, "code_pattern": v20f, "closed": v19f, "without_splices": v18f, "boxed": v17f, "lookup": v13f, "renamed": v12f, "fill": v11f, "filled": v10f, "is_atom": v9f, "is_λ": v8f, "from_splice": v7f, "is_splice": v6f, "is_pair": v5f, "unknown_in": v4f, "code_value": v3f, "is_unknown": v2f, "content": v1f}

