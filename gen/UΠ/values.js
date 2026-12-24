// 2c1f62203f8c0f7d41282f68359551f947d171d9 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v69, v70) => {return list(v69, v70)}, v1f = made(v1, 2)   // universe_type
const v2 = (v71) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v71)}, v2f = made(v2, 1)   // form
const v3 = (v73) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v73))}, v3f = made(v3, 1)   // index
const v4 = (v75, v76, v77) => {return list(v75, v76, v77)}, v4f = made(v4, 3)   // arrow
const v5 = (v78) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v78))}, v5f = made(v5, 1)   // domain
const v6 = (v79) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v79)))}, v6f = made(v6, 1)   // family
const v7 = (v80, v81, v82, v83) => {return list(v80, v81, v82, v83)}, v7f = made(v7, 4)   // made_value
const v8 = (v84) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v84))}, v8f = made(v8, 1)   // atom
const v9 = (v85) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v85)))}, v9f = made(v9, 1)   // operands
const v10 = (v86) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v86))))}, v10f = made(v10, 1)   // info
const v11 = (v87, v88) => {return list(v87, v88)}, v11f = made(v11, 2)   // constructor_info
const v12 = (v89) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v89)}, v12f = made(v12, 1)   // count
const v13 = (v90) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v90))}, v13f = made(v13, 1)   // built
const v14 = (v91, v92, v93) => {return list(v91, v92, v93)}, v14f = made(v14, 3)   // stuck_value
const v15 = (v94) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v94))}, v15f = made(v15, 1)   // unstuck
const v16 = (v95) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v95)))}, v16f = made(v16, 1)   // its_type
const v17 = (v96, v97) => {return list(v96, v97)}, v17f = made(v17, 2)   // argument
const v18 = (v98) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v98)}, v18f = made(v18, 1)   // sort
const v19 = (v99) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v99))}, v19f = made(v19, 1)   // worth
const v20 = (v100, v101, v102, v103, v104) => {return list(v100, v101, v102, v103, v104)}, v20f = made(v20, 5)   // constructor_shape
const v21 = (v105) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v105)}, v21f = made(v21, 1)   // maker
const v22 = (v106) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v106))}, v22f = made(v22, 1)   // parameters
const v23 = (v107) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v107)))}, v23f = made(v23, 1)   // inner
const v24 = (v108) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v108))))}, v24f = made(v24, 1)   // view
const v25 = (v109) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v109)))))}, v25f = made(v25, 1)   // siblings
const v26 = (v110, v111) => {return list(v110, v111)}, v26f = made(v26, 2)   // clause_of
const v27 = (v112) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v112)}, v27f = made(v27, 1)   // expected
const v28 = (v113) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v113))}, v28f = made(v28, 1)   // outcome
const v29 = (v114, v115) => {return list(v114, v115)}, v29f = made(v29, 2)   // entry
const v30 = (v116) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v116)}, v30f = made(v30, 1)   // question
const v31 = (v117) => {return direct((v72 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v74 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v117))}, v31f = made(v31, 1)   // answer
const v32 = (v118, v119) => {if (v120(v118, 0) !== false) {return v121(v119)} else {return v32(v122(v118, 1), v123(v119))}}, v32f = made(v32, 2)   // at
const v33 = (v124) => {if ((v120(v125(v124), "list") !== false ? v126(v127(v124)) : false) !== false) {return v121(v124)} else {return v125(v124)}}, v33f = made(v33, 1)   // tag
const v34 = (v128) => {if (v127(v128) !== false) {return 0} else {return v129(1, v34(v123(v128)))}}, v34f = made(v34, 1)   // length
const v35 = (v130, v131) => {if (((() => {const v132 = v120(v130, 0); if (v132 !== false) {return v132} else {return v127(v131)}})()) !== false) {return list()} else {return v133(v121(v131), v35(v122(v130, 1), v123(v131)))}}, v35f = made(v35, 2)   // take
const v36 = (v134, v135) => {if (((() => {const v136 = v120(v134, 0); if (v136 !== false) {return v136} else {return v127(v135)}})()) !== false) {return v135} else {return v36(v122(v134, 1), v123(v135))}}, v36f = made(v36, 2)   // drop
const v37 = (v137) => {if (v127(v137) !== false) {return list()} else {return v138(v121(v137), v37(v123(v137)))}}, v37f = made(v37, 1)   // concat
const v38 = (v139) => {if (v127(v139) !== false) {return 0} else {return v39(v121(v139), v38(v123(v139)))}}, v38f = made(v38, 1)   // largest
const v39 = (v140, v141) => {if (v142(v140, v141) !== false) {return v141} else {return v140}}, v39f = made(v39, 2)   // larger
const v40 = (v143) => {return v144(v143)}, v40f = made(v40, 1)   // builtin
const v41 = (v145, v146) => {const v147 = (v148(v149(v145), (v150 ??= value(symbol("formers")))) !== false ? v151(v149(v145), (v150 ??= value(symbol("formers")))) : v152(false)); v153(made((v154) => {return v155(v147, v149(v30(v154)), v31(v154))}, 1), v146); return v155((v150 ??= value(symbol("formers"))), v149(v145), v147)}, v41f = made(v41, 2)   // former
const v42 = (v156, v157, v158) => {if (v44(v156) !== false) {return v43(v149(v157), v151(v149(v156), (v150 ??= value(symbol("formers")))), v158)} else {return v158}}, v42f = made(v42, 3)   // how
const v43 = (v159, v160, v161) => {if (v148(v159, v160) !== false) {return v151(v159, v160)} else {return v161}}, v43f = made(v43, 3)   // looked_up
const v44 = (v162) => {return v148(v149(v162), (v150 ??= value(symbol("formers"))))}, v44f = made(v44, 1)   // is_former
const v45 = (v163, v164, v165) => {return direct(direct(direct(v42(v33(v163), "element", made((v166, v167, v168) => {return direct(direct(v168)(v166))(v167)}, 3)))(v163))(v164))(v165)}, v45f = made(v45, 3)   // element
const v46 = (v169, v170) => {return v45(v169, list(), made((v171, v172) => {return list("stuck", made((v173) => {return v52(direct(v170)(v173), v172, v173)}, 1), v171)}, 2))}, v46f = made(v46, 2)   // unquote
const v47 = (v174, v175, v176) => {return direct(direct(direct(v42(v33(v174), "read", (v177 ??= value(symbol("read_data")))))(v174))(v175))(v176)}, v47f = made(v47, 3)   // quote
const v48 = (v178, v179, v180) => {if (v120(v33(v179), "stuck") !== false) {return direct(v15(v179))(v180)} else {if (v120(v33(v179), "made") !== false) {return v52(v8(v179), v9(v179), v180)} else {if (v44(v33(v179)) !== false) {return v51(v133(v121(v179), v50(v49(v179), v180)))} else {return (true !== false ? v51(v179) : undefined)}}}}, v48f = made(v48, 3)   // read_data
const v49 = (v181) => {if (v120(v33(v181), "made") !== false) {return v9(v181)} else {return direct(v42(v33(v181), "arguments", made((v182) => {return list()}, 1)))(v181)}}, v49f = made(v49, 1)   // arguments
const v50 = (v183, v184) => {return v153(made((v185) => {return v47(v18(v185), v19(v185), v184)}, 1), v183)}, v50f = made(v50, 2)   // codes
const v51 = (v186) => {return v133(v149("%list"), v186)}, v51f = made(v51, 1)   // data
const v52 = (v187, v188, v189) => {if (v127(v188) !== false) {return v187} else {return v52(list(v187, v47(v18(v121(v188)), v19(v121(v188)), v189)), v123(v188), v189)}}, v52f = made(v52, 3)   // call
const v53 = (v190, v191, v192) => {const v193 = v149(v194("x", v195(v191))); return v54(v193, direct(direct(v192)(v57(v190, v193)))(v129(v191, 1)))}, v53f = made(v53, 3)   // under
const v54 = (v196, v197) => {return list(v149("%λ"), list(v196), v197)}, v54f = made(v54, 2)   // lambda
const v55 = (v198, v199) => {if (v127(v198) !== false) {return v199} else {return v54(v121(v198), v55(v123(v198), v199))}}, v55f = made(v55, 2)   // abstracted
const v56 = (v200) => {return list(v149("%constant"), v200)}, v56f = made(v56, 1)   // as_constant
const v57 = (v201, v202) => {return v46(v201, made((v203) => {return v202}, 1))}, v57f = made(v57, 2)   // variable_of
const v58 = (v204, v205, v206) => {return v59(v204, v205, v206, v207(v208(0), 1000))}, v58f = made(v58, 3)   // equal
const v59 = (v209, v210, v211, v212) => {return ((() => {const v213 = v120(v210, v211); if (v213 !== false) {return v213} else {return direct(direct(direct(direct(v42(v33(v209), "same", (v214 ??= value(symbol("same_data")))))(v209))(v210))(v211))(v212)}})())}, v59f = made(v59, 4)   // same
const v60 = (v215, v216, v217, v218) => {if (v126(v120(v33(v216), v33(v217))) !== false) {return false} else {if (v120(v33(v216), "stuck") !== false) {return v120(direct(v15(v216))(v218), direct(v15(v217))(v218))} else {if (v120(v33(v216), "made") !== false) {return (v120(v8(v216), v8(v217)) !== false ? v61(v9(v216), v9(v217), v218) : false)} else {return (true !== false ? (v44(v33(v216)) !== false ? v61(v49(v216), v49(v217), v218) : false) : undefined)}}}}, v60f = made(v60, 4)   // same_data
const v61 = (v219, v220, v221) => {if (((() => {const v222 = v127(v219); if (v222 !== false) {return v222} else {return v127(v220)}})()) !== false) {return (v127(v219) !== false ? v127(v220) : false)} else {return (true !== false ? (v59(v18(v121(v219)), v19(v121(v219)), v19(v121(v220)), v221) !== false ? v61(v123(v219), v123(v220), v221) : false) : undefined)}}, v61f = made(v61, 3)   // same_each
const v62 = (v223, v224, v225) => {return v45(v223, list(), made((v226, v227) => {return list("made", v224, v227, v225)}, 2))}, v62f = made(v62, 3)   // rigid
const v63 = (v228, v229, v230, v231, v232) => {if (v120(v229, 0) !== false) {return v64(direct(direct((v233 ??= value(symbol("call"))))(v228))(v231), v230, v153((v234 ??= value(symbol("worth"))), v231), v232)} else {return made((v235) => {return v63(v228, v122(v229, 1), v230, v138(v231, list(v17(v5(v232), v235))), direct(v6(v232))(v235))}, 1)}}, v63f = made(v63, 5)   // clauses
const v64 = (v236, v237, v238, v239) => {const v240 = v66(v27(v121(v237)), v238); if (v120(v240, "no") !== false) {return v64(v236, v123(v237), v238, v239)} else {if (v120(v240, "stuck") !== false) {return v46(v239, v236)} else {return v65(v28(v121(v237)), v240)}}}, v64f = made(v64, 4)   // choose
const v65 = (v241, v242) => {if (v127(v242) !== false) {return v241} else {return v65(direct(v241)(v121(v242)), v123(v242))}}, v65f = made(v65, 2)   // give
const v66 = (v243, v244) => {if (v127(v243) !== false) {return list()} else {return v67(v68(v121(v243), v121(v244)), v66(v123(v243), v123(v244)))}}, v66f = made(v66, 2)   // match_all
const v67 = (v245, v246) => {if (v120(v125(v245), "string") !== false) {return v245} else {if (v120(v125(v246), "string") !== false) {return v246} else {return v138(v245, v246)}}}, v67f = made(v67, 2)   // both
const v68 = (v247, v248) => {if (v120(v247, "x") !== false) {return list(v248)} else {if (v120(v125(v247), "function") !== false) {return direct(v247)(v248)} else {if (v120(v33(v248), "stuck") !== false) {return "stuck"} else {return (true !== false ? ((() => {const v249 = direct(v24(v247))(v248); if (v120(v21(v247), v8(v249)) !== false) {return v66(v23(v247), v153((v234 ??= value(symbol("worth"))), v36(v22(v247), v9(v249))))} else {return "no"}})()) : undefined)}}}}, v68f = made(v68, 2)   // match
let v72
let v74
const v120 = direct(primitive(symbol("equal?")))
const v121 = direct(primitive(symbol("car")))
const v122 = direct(primitive(symbol("-")))
const v123 = direct(primitive(symbol("cdr")))
const v125 = direct(primitive(symbol("kind")))
const v126 = (v250) => {return v251(v250, false)}, v126f = made(v126, 1)   // not
const v127 = direct(primitive(symbol("null?")))
const v129 = direct(primitive(symbol("+")))
const v133 = direct(primitive(symbol("cons")))
const v138 = (v252, v253) => {if (v127(v252) !== false) {return v253} else {return v133(v121(v252), v138(v123(v252), v253))}}, v138f = made(v138, 1)   // append
const v142 = direct(primitive(symbol("<")))
const v144 = direct(value(symbol("reference")), 1)
const v148 = direct(primitive(symbol("bound?")))
const v149 = direct(primitive(symbol("string->symbol")))
let v150
const v151 = direct(primitive(symbol("eval")))
const v152 = direct(primitive(symbol("extend")))
const v153 = (v254, v255) => {if (v127(v255) !== false) {return null} else {return v133(direct(v254)(v121(v255)), v153(v254, v123(v255)))}}, v153f = made(v153, 1)   // map
const v155 = direct(value(symbol("put")), 3)
let v177
const v194 = direct(primitive(symbol("string-append")))
const v195 = direct(primitive(symbol("show")))
const v207 = direct(primitive(symbol("*")))
const v208 = direct(value(symbol("fresh")), 1)
let v214
let v233
let v234
const v251 = direct(primitive(symbol("eq?")))
return {"match": v68f, "both": v67f, "match_all": v66f, "give": v65f, "choose": v64f, "clauses": v63f, "rigid": v62f, "same_each": v61f, "same_data": v60f, "same": v59f, "equal": v58f, "variable_of": v57f, "as_constant": v56f, "abstracted": v55f, "lambda": v54f, "under": v53f, "call": v52f, "data": v51f, "codes": v50f, "arguments": v49f, "read_data": v48f, "quote": v47f, "unquote": v46f, "element": v45f, "is_former": v44f, "looked_up": v43f, "how": v42f, "former": v41f, "builtin": v40f, "larger": v39f, "largest": v38f, "concat": v37f, "drop": v36f, "take": v35f, "length": v34f, "tag": v33f, "at": v32f, "answer": v31f, "question": v30f, "entry": v29f, "outcome": v28f, "expected": v27f, "clause_of": v26f, "siblings": v25f, "view": v24f, "inner": v23f, "parameters": v22f, "maker": v21f, "constructor_shape": v20f, "worth": v19f, "sort": v18f, "argument": v17f, "its_type": v16f, "unstuck": v15f, "stuck_value": v14f, "built": v13f, "count": v12f, "constructor_info": v11f, "info": v10f, "operands": v9f, "atom": v8f, "made_value": v7f, "family": v6f, "domain": v5f, "arrow": v4f, "index": v3f, "form": v2f, "universe_type": v1f}

