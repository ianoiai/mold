// 6b9c7a721a21cc09acec27b02f156e07104ba96e digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v27, v28) => {return v29(1, v30(v27, "□", v28))}, v1f = made(v1, 2)   // content
const v2 = (v31) => {return v32(v33(v31), "stuck")}, v2f = made(v2, 1)   // is_unknown
const v3 = (v34) => {if (v6(v34) !== false) {return v4(v34)} else {return list("code", v34)}}, v3f = made(v3, 1)   // code_value
const v4 = (v35) => {return v29(1, v29(1, v35))}, v4f = made(v4, 1)   // unknown_in
const v5 = (v36) => {return (v32(v37(v36), "list") !== false ? v32(v38(v36), 2) : false)}, v5f = made(v5, 1)   // is_pair
const v6 = (v39) => {return (v5(v39) !== false ? v32(v40(v39), v41("$")) : false)}, v6f = made(v6, 1)   // is_splice
const v7 = (v42) => {return ((() => {const v43 = v6(v42); if (v43 !== false) {return v43} else {return (v5(v42) !== false ? v7(v40(v42)) : false)}})())}, v7f = made(v7, 1)   // from_splice
const v8 = (v44) => {return (v32(v37(v44), "list") !== false ? (v32(v38(v44), 3) !== false ? v32(v45(v40(v44)), "%λ") : false) : false)}, v8f = made(v8, 1)   // is_λ
const v9 = (v46) => {return ((() => {const v47 = v48(v32(v37(v46), "list")); if (v47 !== false) {return v47} else {return ((() => {const v49 = v50(v46); if (v49 !== false) {return v49} else {return ((() => {const v51 = v32(v45(v40(v46)), "%from"); if (v51 !== false) {return v51} else {return v32(v45(v40(v46)), "%constant")}})())}})())}})())}, v9f = made(v9, 1)   // is_atom
const v10 = (v52, v53) => {if (v9(v52) !== false) {return v52} else {if (v6(v52) !== false) {const v54 = v55(v29(1, v52), v53); if (v2(v54) !== false) {return list(v40(v52), v56(v54))} else {return v29(1, v54)}} else {if (v7(v52) !== false) {return v11(v10(v40(v52), v53), v10(v29(1, v52), v53))} else {return (true !== false ? v57(made((v58) => {return v10(v58, v53)}, 1), v52) : undefined)}}}}, v10f = made(v10, 2)   // filled
const v11 = (v59, v60) => {if (v8(v59) !== false) {return v12(made((v61, v62) => {return v56(v61)}, 2), v29(2, v59), (v63 ??= value(symbol("far"))), list(list(v40(v29(1, v59)), v60)))} else {return list(v59, v60)}}, v11f = made(v11, 2)   // fill
const v12 = (v64, v65, v66, v67) => {if (v32(v37(v65), "symbol") !== false) {return v13(v67, v65)} else {if (v9(v65) !== false) {return v65} else {if (v6(v65) !== false) {return list(v40(v65), direct(direct(v64)(v4(v65)))(v66))} else {if (v8(v65) !== false) {const v68 = v69(v70("x", v71(v66))); return v72(v68, v12(v64, v29(2, v65), v73(v66, 1), v74(list(v40(v29(1, v65)), v68), v67)))} else {return (true !== false ? v57(made((v75) => {return v12(v64, v75, v66, v67)}, 1), v65) : undefined)}}}}}, v12f = made(v12, 4)   // renamed
const v13 = (v76, v77) => {if (v50(v76) !== false) {return v77} else {if (v32(v29(0, v40(v76)), v77) !== false) {return v29(1, v40(v76))} else {return v13(v78(v76), v77)}}}, v13f = made(v13, 2)   // lookup
const v14 = (v79, v80, v81, v82) => {const v83 = v84(v81); v85(v83, v69("%depth"), v79); return v86(1, v80, v83, v82)}, v14f = made(v14, 4)   // at_depth
let v91; const v15 = (...a) => (v91 ??= direct(value(symbol("box_rule")), 2))(...a)   // box_rule
let v95; const v16 = (...a) => (v95 ??= direct(value(symbol("splice_rule")), 2))(...a)   // splice_rule
let v99; const v17 = (...a) => (v99 ??= direct(value(symbol("code_type")), 2))(...a)   // code_type
const v18 = (v100, v101, v102) => {if ((v6(v101) !== false ? v103(made((v104) => {return v105(v104, v29(1, v101))}, 1), v102) : false) !== false) {return v106(v100, "$ can't use a variable of the code around it")} else {if (v32(v101, v41("box")) !== false) {return v106(v100, "no code inside code")} else {if ((v103(made((v107) => {return v32(v29(0, v107), v101)}, 1), v108(v100)) !== false ? v48(v103(direct((v109 ??= value(symbol("=="))))(v101), v102)) : false) !== false) {return v106(v100, v70(v110(v45(v101)), " is not code, so box can't use it"))} else {if (((() => {const v111 = v9(v101); if (v111 !== false) {return v111} else {return v6(v101)}})()) !== false) {return v101} else {return (true !== false ? v57(made((v112) => {return v18(v100, v112, (v8(v101) !== false ? v113(v102, v29(1, v101)) : v102))}, 1), v101) : undefined)}}}}}, v18f = made(v18, 3)   // closed
const v19 = (v114, v115, v116) => {((() => {const v126 = (v32(v38(v116), 2) !== false ? v32(v45(v40(v116)), "box") : false); if (v126 !== false) {return v126} else {return v106(v114, v70("a pattern for ", v70(v127(v115), " is a name or (box p)")))}})()); const v117 = v108(v114); const v118 = v84(v114); const v119 = v84(v118); v85(v118, v69("%holes"), list()); v128(v119, v69("%unbound"), direct((v129 ??= value(symbol("hole"))))(v118)); v128(v119, v69("_"), direct((v129 ??= value(symbol("hole"))))(v118)); const v120 = v130(v119, v78(v116)); const v121 = v131((v32(v33(v132(v114, v120)), "hole") !== false ? v133(v119, v1(v114, v115), v120) : v120)); (v105((v134 ??= value(symbol("unknown_hole"))), v121) !== false ? v106(v114, "can't tell the type of a variable in this pattern") : false); ((() => {const v135 = v32(v33(v132(v114, v120)), "hole"); if (v135 !== false) {return v135} else {return v23(v118, v1(v114, v115), v132(v114, v120))}})()); v18(v114, v121, list()); const v122 = v136(v118, v69("%holes")); v85(v118, v69("%locals"), v113(v117, v122)); const v123 = v57(made((v137) => {return list(v40(v137), list())}, 1), v122); const v124 = (v6(v121) !== false ? "x" : list("other", list(v41("match_code"), v56(v121)), list(), list(list("anything else", 0)))); const v125 = (v6(v121) !== false ? v40(v123) : list(list(v41("box"), v121), v123)); return list(v118, v124, v57(direct((v139 ??= value(symbol("take"))))(1), v122), v125, list())}, v19f = made(v19, 3)   // code_pattern
const v20 = (v140, v141, v142) => {return list(v143((v134 ??= value(symbol("unknown_hole"))), list("hole", made((v144, v145) => {return v21(v140, v40(v142), v144, v145)}, 2))), v78(v142))}, v20f = made(v20, 3)   // hole
const v21 = (v146, v147, v148, v149) => {const v150 = v57(made((v153) => {return list(v29(0, v153), v154((v155 ??= value(symbol("type"))), v29(1, v153), 0))}, 1), v156(v38(v108(v146)), v108(v148))); const v151 = v157(v147); const v152 = list("□", v136(v148, v158(v150, v154((v155 ??= value(symbol("type"))), v149, 0)))); v159(v146, (v32(v45(v147), "_") !== false ? v151 : v147), v151, v152, v160(v152, v151)); v85(v146, v69("%holes"), v113(v136(v146, v69("%holes")), list(list(v151, v152)))); return v143(v22(list(v41("$"), v151), v57((v161 ??= value(symbol("head"))), v150)), v149)}, v21f = made(v21, 4)   // filled_hole
const v22 = (v162, v163) => {if (v50(v163) !== false) {return v162} else {return v22(list(v162, v40(v163)), v78(v163))}}, v22f = made(v22, 2)   // give_code
const v23 = (v164, v165, v166) => {if ((v32(v33(v165), "made") !== false ? (v32(v33(v166), "made") !== false ? v32(v29(1, v165), v29(1, v166)) : false) : false) !== false) {return v167(v164, v29(2, v165), v29(2, v166))} else {return v168(v164, (v155 ??= value(symbol("type"))), v165, v166)}}, v23f = made(v23, 3)   // agree
const v24 = (v169, v170) => {if (v2(v170) !== false) {return "stuck"} else {return v25(v169, v12(made((v171, v172) => {return v56(v171)}, 2), v29(1, v170), (v63 ??= value(symbol("far"))), list()), list())}}, v24f = made(v24, 2)   // match_code
const v25 = (v173, v174, v175) => {if (v7(v173) !== false) {return list(v3(v176(v57(direct((v177 ??= value(symbol("at"))))(1), v175), v174)))} else {if (v7(v174) !== false) {return "stuck"} else {if (v32(v37(v173), "symbol") !== false) {if (v32(v174, v13(v175, v173)) !== false) {return list()} else {return "no"}} else {if (((() => {const v178 = v9(v173); if (v178 !== false) {return v178} else {return ((() => {const v179 = v9(v174); if (v179 !== false) {return v179} else {return v48(v32(v38(v173), v38(v174)))}})())}})()) !== false) {if (v32(v173, v174) !== false) {return list()} else {return "no"}} else {if ((v8(v173) !== false ? v8(v174) : false) !== false) {return v25(v29(2, v173), v29(2, v174), v113(v175, list(list(v40(v29(1, v173)), v40(v29(1, v174))))))} else {return (true !== false ? v26(v173, v174, v175) : undefined)}}}}}}, v25f = made(v25, 3)   // matches
const v26 = (v180, v181, v182) => {if (v50(v180) !== false) {return list()} else {return v183(v25(v40(v180), v40(v181), v182), v26(v78(v180), v78(v181), v182))}}, v26f = made(v26, 3)   // matches_each
const v29 = direct(value(symbol("at")), 2)
const v30 = direct(value(symbol("must_be")), 3)
const v32 = direct(primitive(symbol("equal?")))
const v33 = direct(value(symbol("tag")), 1)
const v37 = direct(primitive(symbol("kind")))
const v38 = direct(value(symbol("length")), 1)
const v40 = direct(primitive(symbol("car")))
const v41 = direct(value(symbol("reference")), 1)
const v45 = direct(value(symbol("name")), 1)
const v48 = (v184) => {return v185(v184, false)}, v48f = made(v48, 1)   // not
const v50 = direct(primitive(symbol("null?")))
const v55 = direct(primitive(symbol("eval")))
const v56 = direct(value(symbol("as_constant")), 1)
const v57 = (v186, v187) => {if (v50(v187) !== false) {return null} else {return v74(direct(v186)(v40(v187)), v57(v186, v78(v187)))}}, v57f = made(v57, 1)   // map
let v63
const v69 = direct(primitive(symbol("string->symbol")))
const v70 = direct(primitive(symbol("string-append")))
const v71 = direct(primitive(symbol("show")))
const v72 = direct(value(symbol("lambda")), 2)
const v73 = direct(primitive(symbol("+")))
const v74 = direct(primitive(symbol("cons")))
const v78 = direct(primitive(symbol("cdr")))
const v84 = direct(value(symbol("enter")), 1)
const v85 = direct(value(symbol("assign")), 3)
const v86 = direct(value(symbol("reading")), 4)
const v89 = direct(value(symbol("infer")), 4)
const v103 = (v188, v189) => {if (v50(v189) !== false) {return false} else {return ((v190) => v190 !== false ? v190 : v103(v188, v78(v189)))(direct(v188)(v40(v189)))}}, v103f = made(v103, 1)   // any
const v105 = direct(value(symbol("mentions")), 2)
const v106 = direct(value(symbol("complain")), 2)
const v108 = direct(value(symbol("locals")), 1)
let v109
const v110 = direct(value(symbol("stem")), 1)
const v113 = (v191, v192) => {if (v50(v191) !== false) {return v192} else {return v74(v40(v191), v113(v78(v191), v192))}}, v113f = made(v113, 1)   // append
const v127 = direct(value(symbol("type_text")), 1)
const v128 = direct(value(symbol("declare")), 3)
let v129
const v130 = direct(value(symbol("expression")), 2)
const v131 = direct(value(symbol("code")), 1)
const v132 = direct(value(symbol("type_of")), 2)
const v133 = direct(value(symbol("expect")), 3)
let v134
const v136 = direct(value(symbol("evaluate")), 2)
const v138 = direct(value(symbol("take")), 2)
let v139
const v143 = direct(value(symbol("typed")), 2)
const v154 = direct(value(symbol("quote")), 3)
let v155
const v156 = direct(value(symbol("drop")), 2)
const v157 = direct(value(symbol("unique")), 1)
const v158 = direct(value(symbol("products")), 2)
const v159 = direct(value(symbol("introduce")), 5)
const v160 = direct(value(symbol("variable_of")), 2)
let v161
const v167 = direct(value(symbol("solve")), 3)
const v168 = direct(value(symbol("solve_one")), 4)
const v176 = direct(value(symbol("abstracted")), 2)
let v177
const v183 = direct(value(symbol("both")), 2)
const v185 = direct(primitive(symbol("eq?")))
return {"matches_each": v26f, "matches": v25f, "match_code": v24f, "agree": v23f, "give_code": v22f, "filled_hole": v21f, "hole": v20f, "code_pattern": v19f, "closed": v18f, "at_depth": v14f, "lookup": v13f, "renamed": v12f, "fill": v11f, "filled": v10f, "is_atom": v9f, "is_λ": v8f, "from_splice": v7f, "is_splice": v6f, "is_pair": v5f, "unknown_in": v4f, "code_value": v3f, "is_unknown": v2f, "content": v1f}

