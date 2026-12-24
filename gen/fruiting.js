// 06fa582c47c2c4586dcc7df8ad8d33b6dd3c29ef digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v36, v37) => {return v38(v36, v38(v39, v37))}, v1f = made(v1, 1)   // get
const v2 = (v40, v41, v42) => {return v43(v38(v39, v42), v40, v41)}, v2f = made(v2, 1)   // set
const v3 = (v44, v45) => {return v46(v47(list(v1(v48, v45), ":", v49(v1(v50, v45)), ": ", v44)))}, v3f = made(v3, 1)   // complain
const v4 = (v51, v52) => {return v3(v53("fruit: ", v51), v52)}, v4f = made(v4, 1)   // oops
const v5 = (v54, v55) => {if (v56(v54, v55) !== false) {return v38(v54, v55)} else {return false}}, v5f = made(v5, 1)   // meaning
const v6 = (v57, v58) => {return v43(v58, v57, list(v59))}, v6f = made(v6, 1)   // variable
const v7 = (v60, v61, v62) => {return v43(v62, v60, v63(v64, v61))}, v7f = made(v7, 1)   // declare
const v8 = (v65, v66) => {if (v67(v65) !== false) {return v68(v64, v5(v65, v66))} else {return false}}, v8f = made(v8, 1)   // declaration?
const v9 = (v69, v70) => {return v63(v71, v63(v69, v70))}, v9f = made(v9, 1)   // id
const v10 = (v72, v73) => {if ((v68(v71, v72) !== false ? v68(v71, v73) : false) !== false) {const v74 = v72; const v75 = v79(v74), v76 = v80(v74); const v77 = v79(v76), v78 = v80(v76); const v81 = v73; const v82 = v79(v81), v83 = v80(v81); const v84 = v79(v83), v85 = v80(v83); const v86 = v5(v77, v78); const v87 = v5(v84, v85); if (((v88) => v88 !== false ? v88 : v87)(v86) !== false) {return v89(v86, v87)} else {return v89(v77, v84)}} else {return false}}, v10f = made(v10, 1)   // same
const v11 = (v90, v91) => {const v92 = v18(v90, v91, false); const v93 = v79(v92), v94 = v80(v92); if (v95(v94) !== false) {return v93} else {return v4("leftover terms", v91)}}, v11f = made(v11, 1)   // expression
const v12 = (v96) => {return ((v97) => v97 !== false ? v97 : ((v98) => v98 !== false ? v98 : v68(v99, v79(v96)))(v68(v100, v79(v96))))(v95(v96))}, v12f = made(v12, 1)   // ends
const v13 = (v101, v102) => {if (v12(v101) !== false) {return v4("expected an expression", v102)} else {if (v68(v103, v79(v101)) !== false) {return v63(v80(v79(v101)), v80(v101))} else {if (v68(v104, v79(v101)) !== false) {if (v105(v80(v79(v101))) !== false) {return v63(v17(v106(v79(v101)), v102), v80(v101))} else {return v4("expected one expression in ()", v102)}} else {if (v68(v107, v79(v101)) !== false) {return v63(v63(v108, v109(made((v110) => {return v17(v110, v102)}, 1), v80(v79(v101)))), v80(v101))} else {if (v67(v79(v101)) !== false) {const v111 = v5(v79(v101), v102); if (v112(v111) !== false) {return direct(v113(v111))(v80(v101), v102)} else {if (v68(v59, v111) !== false) {return v101} else {if (v111 !== false) {return v4(v53(v114(v79(v101)), " can only start a line"), v102)} else {if (v56(v115, v102) !== false) {return direct(v113(v38(v115, v102)))(v101, v102)} else {if (true !== false) {return v4(v53("unbound ", v114(v79(v101))), v102)} else {return undefined}}}}}} else {if (v56(v116, v102) !== false) {return v63(direct(v38(v116, v102))(v79(v101), v102), v80(v101))} else {if (true !== false) {return v101} else {return undefined}}}}}}}}, v13f = made(v13, 1)   // primary
const v14 = (v117, v118, v119) => {if (v56(v120, v119) !== false) {return direct(v38(v120, v119))(v117, v118, v119)} else {return list(v117, v118)}}, v14f = made(v14, 1)   // call
const v15 = (v121, v122, v123, v124) => {const v125 = v13(list(v121, v63(v103, v122), v63(v103, v123)), v124); const v126 = v79(v125), v127 = v80(v125); return v16(v126, v127, v124)}, v15f = made(v15, 1)   // infix
const v16 = (v128, v129, v130) => {if (v95(v129) !== false) {return v128} else {return v16(v14(v128, v80(v79(v129)), v130), v80(v129), v130)}}, v16f = made(v16, 1)   // calls
const v17 = (v131, v136) => {const v132 = v79(v131), v133 = v80(v131); const v134 = v79(v133), v135 = v80(v133); v2(v50, v134, v136); return v11(v135, v136)}, v17f = made(v17, 1)   // inner
const v18 = (v137, v138, v139) => {const v140 = v13(v137, v138); const v141 = v79(v140), v142 = v80(v140); return v19(v141, v142, v138, v139)}, v18f = made(v18, 1)   // fruit
const v19 = (v143, v144, v145, v146) => {if (v12(v144) !== false) {return v63(v143, v144)} else {const v147 = (v67(v79(v144)) !== false ? v21(v9(v79(v144), v145), v146, v145) : "operand"); if (v89(v147, "operand") !== false) {const v148 = v13(v144, v145); const v149 = v79(v148), v150 = v80(v148); return v19(v14(v143, v149, v145), v150, v145, v146)} else {if (v89(v147, "take") !== false) {const v151 = v18(v80(v144), v145, v9(v79(v144), v145)); const v152 = v79(v151), v153 = v80(v151); return v19(v15(v79(v144), v143, v152, v145), v153, v145, v146)} else {if (v89(v147, "stop") !== false) {return v63(v143, v144)} else {if (true !== false) {return v4(v47(list(v147, " ", v20(v146), " and ", v114(v79(v144)))), v145)} else {return undefined}}}}}}, v19f = made(v19, 1)   // grow
const v20 = (v154) => {if (v68(v71, v154) !== false) {return v114(v106(v154))} else {return ""}}, v20f = made(v20, 1)   // name
const v21 = (v155, v156, v157) => {const v158 = v1(v159, v157); const v160 = v1(v161, v157); const v162 = v1(v163, v157); if (((v164) => v164 !== false ? v164 : (v112(v5(v106(v155), v157)) !== false ? v165(v25(v155, v160)) : false))(v165(v158)) !== false) {return "operand"} else {const v166 = v167(v47(list(v20(v156), " ", v20(v155)))); const v168 = (v56(v166, v162) !== false ? v38(v166, v162) : null); return ((v169) => v169 !== false ? v169 : ((() => {const v170 = direct(direct(direct(v158)(v160))(v156))(v155); v43(v162, v166, v63(list(v156, v155, v170), v168)); return v170})()))(v22(v156, v155, v168))}}, v21f = made(v21, 1)   // ask
const v22 = (v171, v172, v173) => {if (v95(v173) !== false) {return false} else {const v174 = v79(v173); const v175 = v79(v174), v176 = v80(v174); const v177 = v79(v176), v178 = v80(v176); const v179 = v79(v178), v180 = v80(v178); if ((v10(v177, v172) !== false ? (v171 !== false ? v10(v175, v171) : v165(v175)) : false) !== false) {return v179} else {return v22(v171, v172, v80(v173))}}}, v22f = made(v22, 1)   // recall
const v23 = (v181, v182) => {((() => {const v183 = v1(v161, v182); return v2(v161, v184(v33(made((v185) => {return v165(v24(v185, v183))}, 1), v181), v183), v182)})()); return v2(v163, v186(false), v182)}, v23f = made(v23, 1)   // add-facts
const v24 = (v187, v188) => {if (v95(v188) !== false) {return false} else {return ((v189) => v189 !== false ? v189 : v24(v187, v80(v188)))(v89(v187, v79(v188)))}}, v24f = made(v24, 1)   // member
const v25 = (v190, v191) => {if (v95(v191) !== false) {return false} else {return ((v192) => v192 !== false ? v192 : v25(v190, v80(v191)))(v10(v190, v106(v79(v191))))}}, v25f = made(v25, 1)   // declared?
const v26 = (v193, v194) => {return v195(value(symbol("join-lists")), v109(made((v196) => {return v109(made((v197) => {return v28(v197, v194)}, 1), direct(v196)())}, 1), v109(made((v198) => {return v29(v198, v194)}, 1), v193)))}, v26f = made(v26, 1)   // stage
const v27 = (...v199) => {if (v95(list(...v199)) !== false) {return null} else {return v184(v79(list(...v199)), v195(value(symbol("join-lists")), v80(list(...v199))))}}, v27f = made(v27, 1)   // join-lists
const v28 = (v200, v201) => {(v89(v201, v1(v202, v201)) !== false ? v2(v203, v63(v200, v1(v203, v201)), v201) : false); return v200}, v28f = made(v28, 1)   // record
const v29 = (v204, v209) => {const v205 = v79(v204), v206 = v80(v204); const v207 = v79(v206), v208 = v80(v206); v2(v50, v207, v209); const v210 = (v8(v79(v208), v209) !== false ? direct(v80(v5(v79(v208), v209)))(v80(v208), v209) : made(() => {return list(v30(v11(v208, v209), v209))}, 1)); return made(() => {v2(v50, v207, v209); return direct(v210)()}, 1)}, v29f = made(v29, 1)   // announce
const v30 = (v211, v212) => {if (v56(v213, v212) !== false) {return direct(v38(v213, v212))(v211, v212)} else {return v211}}, v30f = made(v30, 1)   // line-of
const v31 = (v214, v215) => {const v216 = v26(v214, v186(v215)); if ((v105(v214) !== false ? v165(v8(v106(v80(v79(v214))), v215)) : false) !== false) {return v79(v216)} else {return list(v184(v217, v216))}}, v31f = made(v31, 1)   // scoped
const v32 = (v218, v219) => {if (((v220) => v220 !== false ? v220 : v89(v79(v219), v218))(v12(v219)) !== false) {return v63(null, v219)} else {const v221 = v32(v218, v80(v219)); const v222 = v79(v221), v223 = v80(v221); return v63(v63(v79(v219), v222), v223)}}, v32f = made(v32, 1)   // split
const v33 = (v224, v225) => {if (v95(v225) !== false) {return null} else {if (direct(v224)(v79(v225)) !== false) {return v63(v79(v225), v33(v224, v80(v225)))} else {if (true !== false) {return v33(v224, v80(v225))} else {return undefined}}}}, v33f = made(v33, 1)   // filter
const v34 = (v226, v227, v228) => {const v229 = v186(v226); const v230 = v186(false); v43(v230, v48, v228); v43(v230, v50, 0); v43(v230, v161, null); v43(v230, v159, false); v43(v230, v203, null); v43(v230, v163, v186(false)); const v231 = v186(v229); v43(v231, v39, v230); v43(v231, v232, v186(v227)); const v233 = v186(v231); v43(v230, v202, v233); return v233}, v34f = made(v34, 1)   // new-scope
const v35 = (v234) => {v43(value(symbol("mycelium")), v235, v234); return v236(v237(v234), value(symbol("plain-table")))}, v35f = made(v35, 1)   // parse-file
const v38 = direct(primitive(symbol("eval")))
const v39 = symbol("%file")
const v43 = direct(value(symbol("put")), 1)
const v46 = direct(primitive(symbol("error")))
const v47 = direct(value(symbol("join")), 1)
const v48 = symbol("name")
const v49 = direct(primitive(symbol("show")))
const v50 = symbol("line")
const v53 = direct(primitive(symbol("string-append")))
const v56 = direct(primitive(symbol("bound?")))
const v59 = symbol("variable")
const v63 = direct(primitive(symbol("cons")))
const v64 = symbol("%declaration")
const v67 = direct(primitive(symbol("symbol?")))
const v68 = direct(value(symbol("is")), 1)
const v71 = symbol("%id")
const v79 = direct(primitive(symbol("car")))
const v80 = direct(primitive(symbol("cdr")))
const v89 = direct(primitive(symbol("eq?")))
const v95 = direct(primitive(symbol("null?")))
const v99 = symbol("alts")
const v100 = symbol("block")
const v103 = symbol("%done")
const v104 = symbol("parens")
const v105 = direct(value(symbol("one?")), 1)
const v106 = direct(value(symbol("second")), 1)
const v107 = symbol("brackets")
const v108 = symbol("%list")
const v109 = (v238, v239) => {if (v95(v239) !== false) {return null} else {return v63(direct(v238)(v79(v239)), v109(v238, v80(v239)))}}, v109f = made(v109, 1)   // map
const v112 = direct(primitive(symbol("operative?")))
const v113 = direct(primitive(symbol("wrap")))
const v114 = direct(primitive(symbol("symbol->string")))
const v115 = symbol("%unbound")
const v116 = symbol("%literal")
const v120 = symbol("%apply")
const v159 = symbol("rule")
const v161 = symbol("facts")
const v163 = symbol("memo")
const v165 = (v240) => {return v89(v240, false)}, v165f = made(v165, 1)   // not
const v167 = direct(primitive(symbol("string->symbol")))
const v184 = (v241, v242) => {if (v95(v241) !== false) {return v242} else {return v63(v79(v241), v184(v80(v241), v242))}}, v184f = made(v184, 1)   // append
const v186 = direct(primitive(symbol("extend")))
let v246; const v195 = (...a) => (v246 ??= direct(value(symbol("apply")), 1))(...a)   // apply
const v202 = symbol("exports")
const v203 = symbol("code")
const v213 = symbol("%line")
const v217 = cons(symbol("%λ"), cons(null, null))
const v232 = symbol("%values")
const v235 = symbol("current-file")
const v236 = direct(value(symbol("parse")), 1)
const v237 = direct(value(symbol("file-text")), 1)
const v245 = direct(primitive(symbol("unwrap")))
return {"parse-file": v35f, "new-scope": v34f, "split": v32f, "scoped": v31f, "line-of": v30f, "announce": v29f, "record": v28f, "join-lists": v27f, "declared?": v25f, "member": v24f, "add-facts": v23f, "recall": v22f, "ask": v21f, "name": v20f, "grow": v19f, "fruit": v18f, "inner": v17f, "calls": v16f, "infix": v15f, "call": v14f, "primary": v13f, "ends": v12f, "expression": v11f, "same": v10f, "id": v9f, "declaration?": v8f, "declare": v7f, "variable": v6f, "meaning": v5f, "oops": v4f, "complain": v3f, "set": v2f, "get": v1f}

