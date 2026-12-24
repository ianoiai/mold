// 809293f9cc2435e59905e170ab5742ed06a054d0 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v62, v63) => {return list(v62, v63)}, v1f = made(v1, 2)   // universe_type
const v2 = (v64) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v64)}, v2f = made(v2, 1)   // form
const v3 = (v66) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v66))}, v3f = made(v3, 1)   // index
const v4 = (v68, v69, v70) => {return list(v68, v69, v70)}, v4f = made(v4, 3)   // arrow
const v5 = (v71) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v71))}, v5f = made(v5, 1)   // domain
const v6 = (v72) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v72)))}, v6f = made(v6, 1)   // family
const v7 = (v73, v74, v75, v76) => {return list(v73, v74, v75, v76)}, v7f = made(v7, 4)   // made_value
const v8 = (v77) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v77))}, v8f = made(v8, 1)   // atom
const v9 = (v78) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v78)))}, v9f = made(v9, 1)   // operands
const v10 = (v79) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v79))))}, v10f = made(v10, 1)   // info
const v11 = (v80, v81) => {return list(v80, v81)}, v11f = made(v11, 2)   // constructor_info
const v12 = (v82) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v82)}, v12f = made(v12, 1)   // count
const v13 = (v83) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v83))}, v13f = made(v13, 1)   // built
const v14 = (v84, v85, v86) => {return list(v84, v85, v86)}, v14f = made(v14, 3)   // stuck_value
const v15 = (v87) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v87))}, v15f = made(v15, 1)   // unstuck
const v16 = (v88) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v88)))}, v16f = made(v16, 1)   // its_type
const v17 = (v89, v90) => {return list(v89, v90)}, v17f = made(v17, 2)   // argument
const v18 = (v91) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v91)}, v18f = made(v18, 1)   // sort
const v19 = (v92) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v92))}, v19f = made(v19, 1)   // worth
const v20 = (v93, v94, v95, v96, v97) => {return list(v93, v94, v95, v96, v97)}, v20f = made(v20, 5)   // constructor_shape
const v21 = (v98) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v98)}, v21f = made(v21, 1)   // maker
const v22 = (v99) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v99))}, v22f = made(v22, 1)   // parameters
const v23 = (v100) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v100)))}, v23f = made(v23, 1)   // inner
const v24 = (v101) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v101))))}, v24f = made(v24, 1)   // view
const v25 = (v102) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v102)))))}, v25f = made(v25, 1)   // siblings
const v26 = (v103, v104) => {return list(v103, v104)}, v26f = made(v26, 2)   // clause_of
const v27 = (v105) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v105)}, v27f = made(v27, 1)   // expected
const v28 = (v106) => {return direct((v65 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v67 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v106))}, v28f = made(v28, 1)   // outcome
const v29 = (v107, v108) => {if (v109(v107, 0) !== false) {return v110(v108)} else {return v29(v111(v107, 1), v112(v108))}}, v29f = made(v29, 2)   // at
const v30 = (v113) => {if ((v109(v114(v113), "list") !== false ? v115(v116(v113)) : false) !== false) {return v110(v113)} else {return v114(v113)}}, v30f = made(v30, 1)   // tag
const v31 = (v117) => {if (v116(v117) !== false) {return 0} else {return v118(1, v31(v112(v117)))}}, v31f = made(v31, 1)   // length
const v32 = (v119, v120) => {if (((() => {const v121 = v109(v119, 0); if (v121 !== false) {return v121} else {return v116(v120)}})()) !== false) {return list()} else {return v122(v110(v120), v32(v111(v119, 1), v112(v120)))}}, v32f = made(v32, 2)   // take
const v33 = (v123, v124) => {if (((() => {const v125 = v109(v123, 0); if (v125 !== false) {return v125} else {return v116(v124)}})()) !== false) {return v124} else {return v33(v111(v123, 1), v112(v124))}}, v33f = made(v33, 2)   // drop
const v34 = (v126) => {if (v116(v126) !== false) {return list()} else {return v127(v110(v126), v34(v112(v126)))}}, v34f = made(v34, 1)   // concat
const v35 = (v128) => {if (v116(v128) !== false) {return 0} else {return v36(v110(v128), v35(v112(v128)))}}, v35f = made(v35, 1)   // largest
const v36 = (v129, v130) => {if (v131(v129, v130) !== false) {return v130} else {return v129}}, v36f = made(v36, 2)   // larger
const v37 = (v132) => {return v133(v132)}, v37f = made(v37, 1)   // builtin
const v38 = (v134, v135, v136) => {return direct(direct(direct(v137(v30(v134), "element", made((v138, v139, v140) => {return direct(direct(v140)(v138))(v139)}, 3)))(v134))(v135))(v136)}, v38f = made(v38, 3)   // element
const v39 = (v141, v142) => {return v38(v141, list(), made((v143, v144) => {return list("stuck", made((v145) => {return v45(direct(v142)(v145), v144, v145)}, 1), v143)}, 2))}, v39f = made(v39, 2)   // unquote
const v40 = (v146, v147, v148) => {return direct(direct(direct(v137(v30(v146), "read", (v149 ??= value(symbol("read_data")))))(v146))(v147))(v148)}, v40f = made(v40, 3)   // quote
const v41 = (v150, v151, v152) => {if (v109(v30(v151), "stuck") !== false) {return direct(v15(v151))(v152)} else {if (v109(v30(v151), "made") !== false) {return v45(v8(v151), v9(v151), v152)} else {if (v153(v30(v151)) !== false) {return v44(v122(v110(v151), v43(v42(v151), v152)))} else {return (true !== false ? v44(v151) : undefined)}}}}, v41f = made(v41, 3)   // read_data
const v42 = (v154) => {if (v109(v30(v154), "made") !== false) {return v9(v154)} else {return direct(v137(v30(v154), "arguments", made((v155) => {return list()}, 1)))(v154)}}, v42f = made(v42, 1)   // arguments
const v43 = (v156, v157) => {return v158(made((v159) => {return v40(v18(v159), v19(v159), v157)}, 1), v156)}, v43f = made(v43, 2)   // codes
const v44 = (v160) => {return v122(v161("%list"), v160)}, v44f = made(v44, 1)   // data
const v45 = (v162, v163, v164) => {if (v116(v163) !== false) {return v162} else {return v45(list(v162, v40(v18(v110(v163)), v19(v110(v163)), v164)), v112(v163), v164)}}, v45f = made(v45, 3)   // call
const v46 = (v165, v166, v167) => {const v168 = v161(v169("x", v170(v166))); return v47(v168, direct(direct(v167)(v50(v165, v168)))(v118(v166, 1)))}, v46f = made(v46, 3)   // under
const v47 = (v171, v172) => {return list(v161("%λ"), list(v171), v172)}, v47f = made(v47, 2)   // lambda
const v48 = (v173, v174) => {if (v116(v173) !== false) {return v174} else {return v47(v110(v173), v48(v112(v173), v174))}}, v48f = made(v48, 2)   // abstracted
const v49 = (v175) => {return list(v161("%constant"), v175)}, v49f = made(v49, 1)   // as_constant
const v50 = (v176, v177) => {return v39(v176, made((v178) => {return v177}, 1))}, v50f = made(v50, 2)   // variable_of
const v51 = (v179, v180, v181) => {return v52(v179, v180, v181, v182(v183(0), 1000))}, v51f = made(v51, 3)   // equal
const v52 = (v184, v185, v186, v187) => {return ((() => {const v188 = v109(v185, v186); if (v188 !== false) {return v188} else {return direct(direct(direct(direct(v137(v30(v184), "same", (v189 ??= value(symbol("same_data")))))(v184))(v185))(v186))(v187)}})())}, v52f = made(v52, 4)   // same
const v53 = (v190, v191, v192, v193) => {if (v115(v109(v30(v191), v30(v192))) !== false) {return false} else {if (v109(v30(v191), "stuck") !== false) {return v109(direct(v15(v191))(v193), direct(v15(v192))(v193))} else {if (v109(v30(v191), "made") !== false) {return (v109(v8(v191), v8(v192)) !== false ? v54(v9(v191), v9(v192), v193) : false)} else {return (true !== false ? (v153(v30(v191)) !== false ? v54(v42(v191), v42(v192), v193) : false) : undefined)}}}}, v53f = made(v53, 4)   // same_data
const v54 = (v194, v195, v196) => {if (((() => {const v197 = v116(v194); if (v197 !== false) {return v197} else {return v116(v195)}})()) !== false) {return (v116(v194) !== false ? v116(v195) : false)} else {return (true !== false ? (v52(v18(v110(v194)), v19(v110(v194)), v19(v110(v195)), v196) !== false ? v54(v112(v194), v112(v195), v196) : false) : undefined)}}, v54f = made(v54, 3)   // same_each
const v55 = (v198, v199, v200) => {return v38(v198, list(), made((v201, v202) => {return list("made", v199, v202, v200)}, 2))}, v55f = made(v55, 3)   // rigid
const v56 = (v203, v204, v205, v206, v207) => {if (v109(v204, 0) !== false) {return v57(direct(direct((v208 ??= value(symbol("call"))))(v203))(v206), v205, v158((v209 ??= value(symbol("worth"))), v206), v207)} else {return made((v210) => {return v56(v203, v111(v204, 1), v205, v127(v206, list(v17(v5(v207), v210))), direct(v6(v207))(v210))}, 1)}}, v56f = made(v56, 5)   // clauses
const v57 = (v211, v212, v213, v214) => {const v215 = v59(v27(v110(v212)), v213); if (v109(v215, "no") !== false) {return v57(v211, v112(v212), v213, v214)} else {if (v109(v215, "stuck") !== false) {return v39(v214, v211)} else {return v58(v28(v110(v212)), v215)}}}, v57f = made(v57, 4)   // choose
const v58 = (v216, v217) => {if (v116(v217) !== false) {return v216} else {return v58(direct(v216)(v110(v217)), v112(v217))}}, v58f = made(v58, 2)   // give
const v59 = (v218, v219) => {if (v116(v218) !== false) {return list()} else {return v60(v61(v110(v218), v110(v219)), v59(v112(v218), v112(v219)))}}, v59f = made(v59, 2)   // match_all
const v60 = (v220, v221) => {if (v109(v114(v220), "string") !== false) {return v220} else {if (v109(v114(v221), "string") !== false) {return v221} else {return v127(v220, v221)}}}, v60f = made(v60, 2)   // both
const v61 = (v222, v223) => {if (v109(v222, "x") !== false) {return list(v223)} else {if (v109(v114(v222), "function") !== false) {return direct(v222)(v223)} else {if (v109(v30(v223), "stuck") !== false) {return "stuck"} else {return (true !== false ? ((() => {const v224 = direct(v24(v222))(v223); if (v109(v21(v222), v8(v224)) !== false) {return v59(v23(v222), v158((v209 ??= value(symbol("worth"))), v33(v22(v222), v9(v224))))} else {return "no"}})()) : undefined)}}}}, v61f = made(v61, 2)   // match
let v65
let v67
const v109 = direct(primitive(symbol("equal?")))
const v110 = direct(primitive(symbol("car")))
const v111 = direct(primitive(symbol("-")))
const v112 = direct(primitive(symbol("cdr")))
const v114 = direct(primitive(symbol("kind")))
const v115 = (v225) => {return v226(v225, false)}, v115f = made(v115, 1)   // not
const v116 = direct(primitive(symbol("null?")))
const v118 = direct(primitive(symbol("+")))
const v122 = direct(primitive(symbol("cons")))
const v127 = (v227, v228) => {if (v116(v227) !== false) {return v228} else {return v122(v110(v227), v127(v112(v227), v228))}}, v127f = made(v127, 1)   // append
const v131 = direct(primitive(symbol("<")))
const v133 = direct(value(symbol("reference")), 1)
const v137 = direct(value(symbol("how")), 3)
let v149
const v153 = direct(value(symbol("is_former")), 1)
const v158 = (v229, v230) => {if (v116(v230) !== false) {return null} else {return v122(direct(v229)(v110(v230)), v158(v229, v112(v230)))}}, v158f = made(v158, 1)   // map
const v161 = direct(primitive(symbol("string->symbol")))
const v169 = direct(primitive(symbol("string-append")))
const v170 = direct(primitive(symbol("show")))
const v182 = direct(primitive(symbol("*")))
const v183 = direct(value(symbol("fresh")), 1)
let v189
let v208
let v209
const v226 = direct(primitive(symbol("eq?")))
return {"match": v61f, "both": v60f, "match_all": v59f, "give": v58f, "choose": v57f, "clauses": v56f, "rigid": v55f, "same_each": v54f, "same_data": v53f, "same": v52f, "equal": v51f, "variable_of": v50f, "as_constant": v49f, "abstracted": v48f, "lambda": v47f, "under": v46f, "call": v45f, "data": v44f, "codes": v43f, "arguments": v42f, "read_data": v41f, "quote": v40f, "unquote": v39f, "element": v38f, "builtin": v37f, "larger": v36f, "largest": v35f, "concat": v34f, "drop": v33f, "take": v32f, "length": v31f, "tag": v30f, "at": v29f, "outcome": v28f, "expected": v27f, "clause_of": v26f, "siblings": v25f, "view": v24f, "inner": v23f, "parameters": v22f, "maker": v21f, "constructor_shape": v20f, "worth": v19f, "sort": v18f, "argument": v17f, "its_type": v16f, "unstuck": v15f, "stuck_value": v14f, "built": v13f, "count": v12f, "constructor_info": v11f, "info": v10f, "operands": v9f, "atom": v8f, "made_value": v7f, "family": v6f, "domain": v5f, "arrow": v4f, "index": v3f, "form": v2f, "universe_type": v1f}

