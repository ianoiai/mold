// e6cd2754b97786942a989928dbe4823bf38beb35 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v35, v36) => {return v37(v35, v37(v38, v36))}, v1f = made(v1, 1)   // get
const v2 = (v39, v40, v41) => {return v42(v37(v38, v41), v39, v40)}, v2f = made(v2, 1)   // set
const v3 = (v43, v44) => {return v45(v46(list(v1(v47, v44), ":", v48(v1(v49, v44)), ": ", v43)))}, v3f = made(v3, 1)   // complain
const v4 = (v50, v51) => {return v3(v52("fruit: ", v50), v51)}, v4f = made(v4, 1)   // oops
const v5 = (v53, v54) => {if (v55(v53, v54) !== false) {return v37(v53, v54)} else {return false}}, v5f = made(v5, 1)   // meaning
const v6 = (v56, v57) => {return v42(v57, v56, list(v58))}, v6f = made(v6, 1)   // variable
const v7 = (v59, v60, v61) => {return v42(v61, v59, v62(v63, v60))}, v7f = made(v7, 1)   // declare
const v8 = (v64, v65) => {if (v66(v64) !== false) {return v67(v63, v5(v64, v65))} else {return false}}, v8f = made(v8, 1)   // declaration?
const v9 = (v68, v69) => {return v62(v70, v62(v68, v69))}, v9f = made(v9, 1)   // id
const v10 = (v71, v72) => {if ((v67(v70, v71) !== false ? v67(v70, v72) : false) !== false) {const v73 = v71; const v74 = v78(v73), v75 = v79(v73); const v76 = v78(v75), v77 = v79(v75); const v80 = v72; const v81 = v78(v80), v82 = v79(v80); const v83 = v78(v82), v84 = v79(v82); const v85 = v5(v76, v77); const v86 = v5(v83, v84); if (((v87) => v87 !== false ? v87 : v86)(v85) !== false) {return v88(v85, v86)} else {return v88(v76, v83)}} else {return false}}, v10f = made(v10, 1)   // same
const v11 = (v89, v90) => {const v91 = v18(v89, v90, false); const v92 = v78(v91), v93 = v79(v91); if (v94(v93) !== false) {return v92} else {return v4("leftover terms", v90)}}, v11f = made(v11, 1)   // expression
const v12 = (v95) => {return ((v96) => v96 !== false ? v96 : ((v97) => v97 !== false ? v97 : v67(v98, v78(v95)))(v67(v99, v78(v95))))(v94(v95))}, v12f = made(v12, 1)   // ends
const v13 = (v100, v101) => {if (v12(v100) !== false) {return v4("expected an expression", v101)} else {if (v67(v102, v78(v100)) !== false) {return v62(v79(v78(v100)), v79(v100))} else {if (v67(v103, v78(v100)) !== false) {if (v104(v79(v78(v100))) !== false) {return v62(v17(v105(v78(v100)), v101), v79(v100))} else {return v4("expected one expression in ()", v101)}} else {if (v67(v106, v78(v100)) !== false) {return v62(v62(v107, v108(made((v109) => {return v17(v109, v101)}, 1), v79(v78(v100)))), v79(v100))} else {if (v66(v78(v100)) !== false) {const v110 = v5(v78(v100), v101); if (v111(v110) !== false) {return direct(v112(v110))(v79(v100), v101)} else {if (v67(v58, v110) !== false) {return v100} else {if (v110 !== false) {return v4(v52(v113(v78(v100)), " can only start a line"), v101)} else {if (v55(v114, v101) !== false) {return direct(v112(v37(v114, v101)))(v100, v101)} else {if (true !== false) {return v4(v52("unbound ", v113(v78(v100))), v101)} else {return undefined}}}}}} else {if (v55(v115, v101) !== false) {return v62(direct(v37(v115, v101))(v78(v100), v101), v79(v100))} else {if (true !== false) {return v100} else {return undefined}}}}}}}}, v13f = made(v13, 1)   // primary
const v14 = (v116, v117, v118) => {if (v55(v119, v118) !== false) {return direct(v37(v119, v118))(v116, v117, v118)} else {return list(v116, v117)}}, v14f = made(v14, 1)   // call
const v15 = (v120, v121, v122, v123) => {const v124 = v13(list(v120, v62(v102, v121), v62(v102, v122)), v123); const v125 = v78(v124), v126 = v79(v124); return v16(v125, v126, v123)}, v15f = made(v15, 1)   // infix
const v16 = (v127, v128, v129) => {if (v94(v128) !== false) {return v127} else {return v16(v14(v127, v79(v78(v128)), v129), v79(v128), v129)}}, v16f = made(v16, 1)   // calls
const v17 = (v130, v135) => {const v131 = v78(v130), v132 = v79(v130); const v133 = v78(v132), v134 = v79(v132); v2(v49, v133, v135); return v11(v134, v135)}, v17f = made(v17, 1)   // inner
const v18 = (v136, v137, v138) => {const v139 = v13(v136, v137); const v140 = v78(v139), v141 = v79(v139); return v19(v140, v141, v137, v138)}, v18f = made(v18, 1)   // fruit
const v19 = (v142, v143, v144, v145) => {if (v12(v143) !== false) {return v62(v142, v143)} else {const v146 = (v66(v78(v143)) !== false ? v21(v9(v78(v143), v144), v145, v144) : "operand"); if (v88(v146, "operand") !== false) {const v147 = v13(v143, v144); const v148 = v78(v147), v149 = v79(v147); return v19(v14(v142, v148, v144), v149, v144, v145)} else {if (v88(v146, "take") !== false) {const v150 = v18(v79(v143), v144, v9(v78(v143), v144)); const v151 = v78(v150), v152 = v79(v150); return v19(v15(v78(v143), v142, v151, v144), v152, v144, v145)} else {if (v88(v146, "stop") !== false) {return v62(v142, v143)} else {if (true !== false) {return v4(v46(list(v146, " ", v20(v145), " and ", v113(v78(v143)))), v144)} else {return undefined}}}}}}, v19f = made(v19, 1)   // grow
const v20 = (v153) => {if (v67(v70, v153) !== false) {return v113(v105(v153))} else {return ""}}, v20f = made(v20, 1)   // name
const v21 = (v154, v155, v156) => {const v157 = v1(v158, v156); const v159 = v1(v160, v156); const v161 = v1(v162, v156); if (((v163) => v163 !== false ? v163 : (v111(v5(v105(v154), v156)) !== false ? v164(v25(v154, v159)) : false))(v164(v157)) !== false) {return "operand"} else {const v165 = v166(v46(list(v20(v155), " ", v20(v154)))); const v167 = (v55(v165, v161) !== false ? v37(v165, v161) : null); return ((v168) => v168 !== false ? v168 : ((() => {const v169 = direct(direct(direct(v157)(v159))(v155))(v154); v42(v161, v165, v62(list(v155, v154, v169), v167)); return v169})()))(v22(v155, v154, v167))}}, v21f = made(v21, 1)   // ask
const v22 = (v170, v171, v172) => {if (v94(v172) !== false) {return false} else {const v173 = v78(v172); const v174 = v78(v173), v175 = v79(v173); const v176 = v78(v175), v177 = v79(v175); const v178 = v78(v177), v179 = v79(v177); if ((v10(v176, v171) !== false ? (v170 !== false ? v10(v174, v170) : v164(v174)) : false) !== false) {return v178} else {return v22(v170, v171, v79(v172))}}}, v22f = made(v22, 1)   // recall
const v23 = (v180, v181) => {((() => {const v182 = v1(v160, v181); return v2(v160, v183(v32(made((v184) => {return v164(v24(v184, v182))}, 1), v180), v182), v181)})()); return v2(v162, v185(false), v181)}, v23f = made(v23, 1)   // add-facts
const v24 = (v186, v187) => {if (v94(v187) !== false) {return false} else {return ((v188) => v188 !== false ? v188 : v24(v186, v79(v187)))(v88(v186, v78(v187)))}}, v24f = made(v24, 1)   // member
const v25 = (v189, v190) => {if (v94(v190) !== false) {return false} else {return ((v191) => v191 !== false ? v191 : v25(v189, v79(v190)))(v10(v189, v105(v78(v190))))}}, v25f = made(v25, 1)   // declared?
const v26 = (v192, v193) => {return v32(made((v194) => {return v194}, 1), v108(made((v195) => {return v27(direct(v195)(), v193)}, 1), v108(made((v196) => {return v28(v196, v193)}, 1), v192)))}, v26f = made(v26, 1)   // stage
const v27 = (v197, v198) => {((v197 !== false ? v88(v198, v1(v199, v198)) : false) !== false ? v2(v200, v62(v197, v1(v200, v198)), v198) : false); return v197}, v27f = made(v27, 1)   // record
const v28 = (v201, v206) => {const v202 = v78(v201), v203 = v79(v201); const v204 = v78(v203), v205 = v79(v203); v2(v49, v204, v206); const v207 = (v8(v78(v205), v206) !== false ? direct(v79(v5(v78(v205), v206)))(v79(v205), v206) : made(() => {return v29(v11(v205, v206), v206)}, 1)); return made(() => {v2(v49, v204, v206); return direct(v207)()}, 1)}, v28f = made(v28, 1)   // announce
const v29 = (v208, v209) => {if (v55(v210, v209) !== false) {return direct(v37(v210, v209))(v208, v209)} else {return v208}}, v29f = made(v29, 1)   // line-of
const v30 = (v211, v212) => {const v213 = v26(v211, v185(v212)); if ((v104(v211) !== false ? v164(v8(v105(v79(v78(v211))), v212)) : false) !== false) {return v78(v213)} else {return list(v183(v214, v213))}}, v30f = made(v30, 1)   // scoped
const v31 = (v215, v216) => {if (((v217) => v217 !== false ? v217 : v88(v78(v216), v215))(v12(v216)) !== false) {return v62(null, v216)} else {const v218 = v31(v215, v79(v216)); const v219 = v78(v218), v220 = v79(v218); return v62(v62(v78(v216), v219), v220)}}, v31f = made(v31, 1)   // split
const v32 = (v221, v222) => {if (v94(v222) !== false) {return null} else {if (direct(v221)(v78(v222)) !== false) {return v62(v78(v222), v32(v221, v79(v222)))} else {if (true !== false) {return v32(v221, v79(v222))} else {return undefined}}}}, v32f = made(v32, 1)   // filter
const v33 = (v223, v224, v225) => {const v226 = v185(v223); const v227 = v185(false); v42(v227, v47, v225); v42(v227, v49, 0); v42(v227, v160, null); v42(v227, v158, false); v42(v227, v200, null); v42(v227, v162, v185(false)); const v228 = v185(v226); v42(v228, v38, v227); v42(v228, v229, v185(v224)); const v230 = v185(v228); v42(v227, v199, v230); return v230}, v33f = made(v33, 1)   // new-scope
const v34 = (v231) => {v42(value(symbol("mycelium")), v232, v231); return v233(v234(v231), value(symbol("plain-table")))}, v34f = made(v34, 1)   // parse-file
const v37 = direct(primitive(symbol("eval")))
const v38 = symbol("%file")
const v42 = direct(value(symbol("put")), 1)
const v45 = direct(primitive(symbol("error")))
const v46 = direct(value(symbol("join")), 1)
const v47 = symbol("name")
const v48 = direct(primitive(symbol("show")))
const v49 = symbol("line")
const v52 = direct(primitive(symbol("string-append")))
const v55 = direct(primitive(symbol("bound?")))
const v58 = symbol("variable")
const v62 = direct(primitive(symbol("cons")))
const v63 = symbol("%declaration")
const v66 = direct(primitive(symbol("symbol?")))
const v67 = direct(value(symbol("is")), 1)
const v70 = symbol("%id")
const v78 = direct(primitive(symbol("car")))
const v79 = direct(primitive(symbol("cdr")))
const v88 = direct(primitive(symbol("eq?")))
const v94 = direct(primitive(symbol("null?")))
const v98 = symbol("alts")
const v99 = symbol("block")
const v102 = symbol("%done")
const v103 = symbol("parens")
const v104 = direct(value(symbol("one?")), 1)
const v105 = direct(value(symbol("second")), 1)
const v106 = symbol("brackets")
const v107 = symbol("%list")
const v108 = (v235, v236) => {if (v94(v236) !== false) {return null} else {return v62(direct(v235)(v78(v236)), v108(v235, v79(v236)))}}, v108f = made(v108, 1)   // map
const v111 = direct(primitive(symbol("operative?")))
const v112 = direct(primitive(symbol("wrap")))
const v113 = direct(primitive(symbol("symbol->string")))
const v114 = symbol("%unbound")
const v115 = symbol("%literal")
const v119 = symbol("%apply")
const v158 = symbol("rule")
const v160 = symbol("facts")
const v162 = symbol("memo")
const v164 = (v237) => {return v88(v237, false)}, v164f = made(v164, 1)   // not
const v166 = direct(primitive(symbol("string->symbol")))
const v183 = (v238, v239) => {if (v94(v238) !== false) {return v239} else {return v62(v78(v238), v183(v79(v238), v239))}}, v183f = made(v183, 1)   // append
const v185 = direct(primitive(symbol("extend")))
const v199 = symbol("exports")
const v200 = symbol("code")
const v210 = symbol("%line")
const v214 = cons(symbol("%λ"), cons(null, null))
const v229 = symbol("%values")
const v232 = symbol("current-file")
const v233 = direct(value(symbol("parse")), 1)
const v234 = direct(value(symbol("file-text")), 1)
return {"parse-file": v34f, "new-scope": v33f, "split": v31f, "scoped": v30f, "line-of": v29f, "announce": v28f, "record": v27f, "declared?": v25f, "member": v24f, "add-facts": v23f, "recall": v22f, "ask": v21f, "name": v20f, "grow": v19f, "fruit": v18f, "inner": v17f, "calls": v16f, "infix": v15f, "call": v14f, "primary": v13f, "ends": v12f, "expression": v11f, "same": v10f, "id": v9f, "declaration?": v8f, "declare": v7f, "variable": v6f, "meaning": v5f, "oops": v4f, "complain": v3f, "set": v2f, "get": v1f}

