// 9982abd09fda7d6d0c7b91cc26b0d9993dc728a9 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v66, v67) => {return list(v66, v67)}, v1f = made(v1, 2)   // universe_type
const v2 = (v68) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v68)}, v2f = made(v2, 1)   // form
const v3 = (v70) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v70))}, v3f = made(v3, 1)   // index
const v4 = (v72, v73, v74) => {return list(v72, v73, v74)}, v4f = made(v4, 3)   // arrow
const v5 = (v75) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v75))}, v5f = made(v5, 1)   // domain
const v6 = (v76) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v76)))}, v6f = made(v6, 1)   // family
const v7 = (v77, v78, v79, v80) => {return list(v77, v78, v79, v80)}, v7f = made(v7, 4)   // made_value
const v8 = (v81) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v81))}, v8f = made(v8, 1)   // atom
const v9 = (v82) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v82)))}, v9f = made(v9, 1)   // operands
const v10 = (v83) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v83))))}, v10f = made(v10, 1)   // info
const v11 = (v84, v85, v86) => {return list(v84, v85, v86)}, v11f = made(v11, 3)   // stuck_value
const v12 = (v87) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v87))}, v12f = made(v12, 1)   // unstuck
const v13 = (v88) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v88)))}, v13f = made(v13, 1)   // its_type
const v14 = (v89, v90) => {return list(v89, v90)}, v14f = made(v14, 2)   // argument
const v15 = (v91) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v91)}, v15f = made(v15, 1)   // sort
const v16 = (v92) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v92))}, v16f = made(v16, 1)   // worth
const v17 = (v93, v94, v95, v96, v97) => {return list(v93, v94, v95, v96, v97)}, v17f = made(v17, 5)   // constructor_shape
const v18 = (v98) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v98)}, v18f = made(v18, 1)   // maker
const v19 = (v99) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v99))}, v19f = made(v19, 1)   // parameters
const v20 = (v100) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v100)))}, v20f = made(v20, 1)   // inner
const v21 = (v101) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v101))))}, v21f = made(v21, 1)   // view
const v22 = (v102) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v102)))))}, v22f = made(v22, 1)   // siblings
const v23 = (v103, v104) => {return list(v103, v104)}, v23f = made(v23, 2)   // clause_of
const v24 = (v105) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v105)}, v24f = made(v24, 1)   // expected
const v25 = (v106) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v106))}, v25f = made(v25, 1)   // outcome
const v26 = (v107, v108) => {return list(v107, v108)}, v26f = made(v26, 2)   // entry
const v27 = (v109) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v109)}, v27f = made(v27, 1)   // question
const v28 = (v110) => {return direct((v69 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v71 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v110))}, v28f = made(v28, 1)   // answer
const v29 = (v111, v112) => {if (v113(v111, 0) !== false) {return v114(v112)} else {return v29(v115(v111, 1), v116(v112))}}, v29f = made(v29, 2)   // at
const v30 = (v117) => {if ((v113(v118(v117), "list") !== false ? v119(v120(v117)) : false) !== false) {return v114(v117)} else {return v118(v117)}}, v30f = made(v30, 1)   // tag
const v31 = (v121) => {if (v120(v121) !== false) {return 0} else {return v122(1, v31(v116(v121)))}}, v31f = made(v31, 1)   // length
const v32 = (v123, v124) => {if (((() => {const v125 = v113(v123, 0); if (v125 !== false) {return v125} else {return v120(v124)}})()) !== false) {return list()} else {return v126(v114(v124), v32(v115(v123, 1), v116(v124)))}}, v32f = made(v32, 2)   // take
const v33 = (v127, v128) => {if (((() => {const v129 = v113(v127, 0); if (v129 !== false) {return v129} else {return v120(v128)}})()) !== false) {return v128} else {return v33(v115(v127, 1), v116(v128))}}, v33f = made(v33, 2)   // drop
const v34 = (v130) => {if (v120(v130) !== false) {return list()} else {return v131(v114(v130), v34(v116(v130)))}}, v34f = made(v34, 1)   // concat
const v35 = (v132) => {if (v120(v132) !== false) {return 0} else {return v36(v114(v132), v35(v116(v132)))}}, v35f = made(v35, 1)   // largest
const v36 = (v133, v134) => {if (v135(v133, v134) !== false) {return v134} else {return v133}}, v36f = made(v36, 2)   // larger
const v37 = (v136) => {return v137(v136)}, v37f = made(v37, 1)   // builtin
const v38 = (v138, v139) => {const v140 = (v141(v142(v138), (v143 ??= value(symbol("formers")))) !== false ? v144(v142(v138), (v143 ??= value(symbol("formers")))) : v145(false)); v146(made((v147) => {return v148(v140, v142(v27(v147)), v28(v147))}, 1), v139); return v148((v143 ??= value(symbol("formers"))), v142(v138), v140)}, v38f = made(v38, 2)   // former
const v39 = (v149, v150, v151) => {if (v41(v149) !== false) {return v40(v142(v150), v144(v142(v149), (v143 ??= value(symbol("formers")))), v151)} else {return v151}}, v39f = made(v39, 3)   // how
const v40 = (v152, v153, v154) => {if (v141(v152, v153) !== false) {return v144(v152, v153)} else {return v154}}, v40f = made(v40, 3)   // looked_up
const v41 = (v155) => {return v141(v142(v155), (v143 ??= value(symbol("formers"))))}, v41f = made(v41, 1)   // is_former
const v42 = (v156, v157, v158) => {return direct(direct(direct(v39(v30(v156), "element", made((v159, v160, v161) => {return direct(direct(v161)(v159))(v160)}, 3)))(v156))(v157))(v158)}, v42f = made(v42, 3)   // element
const v43 = (v162, v163) => {return v42(v162, list(), made((v164, v165) => {return list("stuck", made((v166) => {return v49(direct(v163)(v166), v165, v166)}, 1), v164)}, 2))}, v43f = made(v43, 2)   // unquote
const v44 = (v167, v168, v169) => {return direct(direct(direct(v39(v30(v167), "read", (v170 ??= value(symbol("read_data")))))(v167))(v168))(v169)}, v44f = made(v44, 3)   // quote
const v45 = (v171, v172, v173) => {if (v113(v30(v172), "stuck") !== false) {return direct(v12(v172))(v173)} else {if (v113(v30(v172), "made") !== false) {return v49(v8(v172), v9(v172), v173)} else {if (v41(v30(v172)) !== false) {return v48(v126(v114(v172), v47(v46(v172), v173)))} else {return (true !== false ? v48(v172) : undefined)}}}}, v45f = made(v45, 3)   // read_data
const v46 = (v174) => {if (v113(v30(v174), "made") !== false) {return v9(v174)} else {return direct(v39(v30(v174), "arguments", made((v175) => {return list()}, 1)))(v174)}}, v46f = made(v46, 1)   // arguments
const v47 = (v176, v177) => {return v146(made((v178) => {return v44(v15(v178), v16(v178), v177)}, 1), v176)}, v47f = made(v47, 2)   // codes
const v48 = (v179) => {return v126(v142("%list"), v179)}, v48f = made(v48, 1)   // data
const v49 = (v180, v181, v182) => {if (v120(v181) !== false) {return v180} else {return v49(list(v180, v44(v15(v114(v181)), v16(v114(v181)), v182)), v116(v181), v182)}}, v49f = made(v49, 3)   // call
const v50 = (v183, v184, v185) => {const v186 = v142(v187("x", v188(v184))); return v51(v186, direct(direct(v185)(v54(v183, v186)))(v122(v184, 1)))}, v50f = made(v50, 3)   // under
const v51 = (v189, v190) => {return list(v142("%λ"), list(v189), v190)}, v51f = made(v51, 2)   // lambda
const v52 = (v191, v192) => {if (v120(v191) !== false) {return v192} else {return v51(v114(v191), v52(v116(v191), v192))}}, v52f = made(v52, 2)   // abstracted
const v53 = (v193) => {return list(v142("%constant"), v193)}, v53f = made(v53, 1)   // as_constant
const v54 = (v194, v195) => {return v43(v194, made((v196) => {return v195}, 1))}, v54f = made(v54, 2)   // variable_of
const v55 = (v197, v198, v199) => {return v56(v197, v198, v199, v200(v201(0), 1000))}, v55f = made(v55, 3)   // equal
const v56 = (v202, v203, v204, v205) => {return ((() => {const v206 = v113(v203, v204); if (v206 !== false) {return v206} else {return direct(direct(direct(direct(v39(v30(v202), "same", (v207 ??= value(symbol("same_data")))))(v202))(v203))(v204))(v205)}})())}, v56f = made(v56, 4)   // same
const v57 = (v208, v209, v210, v211) => {if (v119(v113(v30(v209), v30(v210))) !== false) {return false} else {if (v113(v30(v209), "stuck") !== false) {return v113(direct(v12(v209))(v211), direct(v12(v210))(v211))} else {if (v113(v30(v209), "made") !== false) {return (v113(v8(v209), v8(v210)) !== false ? v58(v9(v209), v9(v210), v211) : false)} else {return (true !== false ? (v41(v30(v209)) !== false ? v58(v46(v209), v46(v210), v211) : false) : undefined)}}}}, v57f = made(v57, 4)   // same_data
const v58 = (v212, v213, v214) => {if (((() => {const v215 = v120(v212); if (v215 !== false) {return v215} else {return v120(v213)}})()) !== false) {return (v120(v212) !== false ? v120(v213) : false)} else {return (true !== false ? (v56(v15(v114(v212)), v16(v114(v212)), v16(v114(v213)), v214) !== false ? v58(v116(v212), v116(v213), v214) : false) : undefined)}}, v58f = made(v58, 3)   // same_each
const v59 = (v216, v217, v218) => {return v42(v216, list(), made((v219, v220) => {return list("made", v217, v220, v218)}, 2))}, v59f = made(v59, 3)   // rigid
const v60 = (v221, v222, v223, v224, v225) => {if (v113(v222, 0) !== false) {return v61(direct(direct((v226 ??= value(symbol("call"))))(v221))(v224), v223, v146((v227 ??= value(symbol("worth"))), v224), v225)} else {return made((v228) => {return v60(v221, v115(v222, 1), v223, v131(v224, list(v14(v5(v225), v228))), direct(v6(v225))(v228))}, 1)}}, v60f = made(v60, 5)   // clauses
const v61 = (v229, v230, v231, v232) => {const v233 = v63(v24(v114(v230)), v231); if (v113(v233, "no") !== false) {return v61(v229, v116(v230), v231, v232)} else {if (v113(v233, "stuck") !== false) {return v43(v232, v229)} else {return v62(v25(v114(v230)), v233)}}}, v61f = made(v61, 4)   // choose
const v62 = (v234, v235) => {if (v120(v235) !== false) {return v234} else {return v62(direct(v234)(v114(v235)), v116(v235))}}, v62f = made(v62, 2)   // give
const v63 = (v236, v237) => {if (v120(v236) !== false) {return list()} else {return v64(v65(v114(v236), v114(v237)), v63(v116(v236), v116(v237)))}}, v63f = made(v63, 2)   // match_all
const v64 = (v238, v239) => {if (v113(v118(v238), "string") !== false) {return v238} else {if (v113(v118(v239), "string") !== false) {return v239} else {return v131(v238, v239)}}}, v64f = made(v64, 2)   // both
const v65 = (v240, v241) => {if (v113(v240, "x") !== false) {return list(v241)} else {if (v113(v118(v240), "function") !== false) {return direct(v240)(v241)} else {if (v113(v30(v241), "stuck") !== false) {return "stuck"} else {return (true !== false ? ((() => {const v242 = direct(v21(v240))(v241); if (v113(v18(v240), v8(v242)) !== false) {return v63(v20(v240), v146((v227 ??= value(symbol("worth"))), v33(v19(v240), v9(v242))))} else {return "no"}})()) : undefined)}}}}, v65f = made(v65, 2)   // match
let v69
let v71
const v113 = direct(primitive(symbol("equal?")))
const v114 = direct(primitive(symbol("car")))
const v115 = direct(primitive(symbol("-")))
const v116 = direct(primitive(symbol("cdr")))
const v118 = direct(primitive(symbol("kind")))
const v119 = (v243) => {return v244(v243, false)}, v119f = made(v119, 1)   // not
const v120 = direct(primitive(symbol("null?")))
const v122 = direct(primitive(symbol("+")))
const v126 = direct(primitive(symbol("cons")))
const v131 = (v245, v246) => {if (v120(v245) !== false) {return v246} else {return v126(v114(v245), v131(v116(v245), v246))}}, v131f = made(v131, 1)   // append
const v135 = direct(primitive(symbol("<")))
const v137 = direct(value(symbol("reference")), 1)
const v141 = direct(primitive(symbol("bound?")))
const v142 = direct(primitive(symbol("string->symbol")))
let v143
const v144 = direct(primitive(symbol("eval")))
const v145 = direct(primitive(symbol("extend")))
const v146 = (v247, v248) => {if (v120(v248) !== false) {return null} else {return v126(direct(v247)(v114(v248)), v146(v247, v116(v248)))}}, v146f = made(v146, 1)   // map
const v148 = direct(value(symbol("put")), 3)
let v170
const v187 = direct(primitive(symbol("string-append")))
const v188 = direct(primitive(symbol("show")))
const v200 = direct(primitive(symbol("*")))
const v201 = direct(value(symbol("fresh")), 1)
let v207
let v226
let v227
const v244 = direct(primitive(symbol("eq?")))
return {"match": v65f, "both": v64f, "match_all": v63f, "give": v62f, "choose": v61f, "clauses": v60f, "rigid": v59f, "same_each": v58f, "same_data": v57f, "same": v56f, "equal": v55f, "variable_of": v54f, "as_constant": v53f, "abstracted": v52f, "lambda": v51f, "under": v50f, "call": v49f, "data": v48f, "codes": v47f, "arguments": v46f, "read_data": v45f, "quote": v44f, "unquote": v43f, "element": v42f, "is_former": v41f, "looked_up": v40f, "how": v39f, "former": v38f, "builtin": v37f, "larger": v36f, "largest": v35f, "concat": v34f, "drop": v33f, "take": v32f, "length": v31f, "tag": v30f, "at": v29f, "answer": v28f, "question": v27f, "entry": v26f, "outcome": v25f, "expected": v24f, "clause_of": v23f, "siblings": v22f, "view": v21f, "inner": v20f, "parameters": v19f, "maker": v18f, "constructor_shape": v17f, "worth": v16f, "sort": v15f, "argument": v14f, "its_type": v13f, "unstuck": v12f, "stuck_value": v11f, "info": v10f, "operands": v9f, "atom": v8f, "made_value": v7f, "family": v6f, "domain": v5f, "arrow": v4f, "index": v3f, "form": v2f, "universe_type": v1f}

