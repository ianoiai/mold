// 2240bd036892b656808af72db5e17c24214b1dd2 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v41, v42, v43) => {return v44(list(v45, v42, list(v46, v43)), v41)}, v1f = made(v1, 1)   // put
const v2 = (v47, v48) => {if (v49(v48) !== false) {return v50(v51(v48), v47)} else {return false}}, v2f = made(v2, 1)   // is
const v3 = (v52) => {return v51(v53(v52))}, v3f = made(v3, 1)   // second
const v4 = (v54) => {if (v49(v54) !== false) {return v55(v53(v54))} else {return false}}, v4f = made(v4, 1)   // one?
const v5 = (v56) => {return v57(value(symbol("string-append")), v56)}, v5f = made(v5, 1)   // join
const v6 = (v58, v59, v60, v61, v62) => {const v63 = v64(value(symbol("newline")), v58, v59); if ((v63 !== false ? v65(v66(v60, v63)) : false) !== false) {return v6(v58, v63, v60, v67(v61, 1), v63)} else {return list(v61, v62)}}, v6f = made(v6, 1)   // new-lines
const v7 = (v68, v69, v70, v71, v72) => {const v73 = v64(value(symbol("blanks")), v68, v69); const v74 = v6(v68, v69, v73, v70, v71); const v75 = v51(v74), v76 = v53(v74); const v77 = v51(v76), v78 = v53(v76); const v79 = v64(value(symbol("token")), v68, v73); return list(v80(v68, v73, v79), v75, v81(v73, v77), ((v82) => v82 !== false ? v82 : v66(v70, v75))(v72), v50(v73, v69), made(() => {return v7(v68, v79, v75, v77, false)}, 1))}, v7f = made(v7, 1)   // lex
const v8 = (v83) => {const v84 = v51(v83), v85 = v53(v83); return v84}, v8f = made(v8, 1)   // text
const v9 = (v86) => {const v87 = v51(v86), v88 = v53(v86); const v89 = v51(v88), v90 = v53(v88); return v89}, v9f = made(v9, 1)   // line
const v10 = (v91) => {const v92 = v51(v91), v93 = v53(v91); const v94 = v51(v93), v95 = v53(v93); const v96 = v51(v95), v97 = v53(v95); return v96}, v10f = made(v10, 1)   // col
const v11 = (v98) => {const v99 = v51(v98), v100 = v53(v98); const v101 = v51(v100), v102 = v53(v100); const v103 = v51(v102), v104 = v53(v102); const v105 = v51(v104), v106 = v53(v104); return v105}, v11f = made(v11, 1)   // fresh?
const v12 = (v107) => {const v108 = v51(v107), v109 = v53(v107); const v110 = v51(v109), v111 = v53(v109); const v112 = v51(v111), v113 = v53(v111); const v114 = v51(v113), v115 = v53(v113); const v116 = v51(v115), v117 = v53(v115); return v116}, v12f = made(v12, 1)   // touching?
const v13 = (v118) => {const v119 = v51(v118), v120 = v53(v118); const v121 = v51(v120), v122 = v53(v120); const v123 = v51(v122), v124 = v53(v122); const v125 = v51(v124), v126 = v53(v124); const v127 = v51(v126), v128 = v53(v126); const v129 = v51(v128), v130 = v53(v128); return direct(v129)()}, v13f = made(v13, 1)   // next
const v14 = (v131) => {return v132(v5(list("line ", v133(v9(v131)), ": unexpected ", (v50(v8(v131), "") !== false ? "end of file" : v8(v131)))))}, v14f = made(v14, 1)   // stray
const v15 = (v134, v135) => {const v136 = v137(v134); return v44((v138(v136, v135) !== false ? v136 : v139), v135)}, v15f = made(v15, 1)   // lookup
const v16 = (v140, v141) => {const v142 = v51(v141), v143 = v53(v141); return v15(v8(v140), v142)}, v16f = made(v16, 1)   // rule
const v17 = (v144, v145) => {return ((v146) => v146 !== false ? v146 : direct(v3(v53(v145)))(v144))(v50(v16(v144, v145), v147))}, v17f = made(v17, 1)   // ends?
const v18 = (...v148) => {return false}, v18f = made(v18, 1)   // never
const v19 = (v149, v150, v151, v152) => {if (v17(v149, v152) !== false) {return v153(null, v149)} else {if (v50(v16(v149, v152), v154) !== false) {return v19(v13(v149), v150, v151, v152)} else {if ((v11(v149) !== false ? ((v155) => v155 !== false ? v155 : (v151 !== false ? v66(v10(v149), v151) : false))(v65(v66(v150, v10(v149)))) : false) !== false) {return v153(null, v149)} else {if ((v11(v149) !== false ? (v151 !== false ? v66(v151, v10(v149)) : false) : false) !== false) {return v14(v149)} else {if (true !== false) {const v156 = ((v157) => v157 !== false ? v157 : v10(v149))(v151); const v158 = v152; const v159 = v51(v158), v160 = v53(v158); const v161 = v51(v160), v162 = v53(v160); const v163 = v51(v162), v164 = v53(v162); const v165 = v20(v149, list(v159, v156, v163)); const v166 = v51(v165), v167 = v53(v165); const v168 = v153(v169, v153(v9(v149), v166)); const v170 = v19(v167, v150, v156, list(v31(v168, v159), v156, v163)); const v171 = v51(v170), v172 = v53(v170); return v153(v153(v168, v171), v172)} else {return undefined}}}}}}, v19f = made(v19, 1)   // groups
const v20 = (v173, v174) => {return direct(v51(v16(v173, v174)))(v173, v174)}, v20f = made(v20, 1)   // terms
const v21 = (v175, v176) => {if (((v177) => v177 !== false ? v177 : ((v178) => v178 !== false ? v178 : (v11(v175) !== false ? v65(direct(v53(v16(v175, v176)))(v175, v176)) : false))(v50(v16(v175, v176), v154)))(v17(v175, v176)) !== false) {return v153(null, v175)} else {return v20(v175, v176)}}, v21f = made(v21, 1)   // more
const v22 = (v179, v180, v181) => {if (v23(v180) !== false) {return v22(list(v182, list(v169, v9(v180), v51(v183(v8(v13(v180)))), v179)), v13(v13(v180)), v181)} else {const v184 = v21(v180, v181); const v185 = v51(v184), v186 = v53(v184); return v153(v153(v179, v185), v186)}}, v22f = made(v22, 1)   // then-more
const v23 = (v187) => {if ((v50(v8(v187), ".") !== false ? v12(v187) : false) !== false) {if (v12(v13(v187)) !== false) {return v64("[\\p{L}_]", v8(v13(v187)), 0)} else {return false}} else {return false}}, v23f = made(v23, 1)   // field?
const v24 = (v188, v189) => {return v22(v51(v183(v8(v188))), v13(v188), v189)}, v24f = made(v24, 1)   // atom
const v25 = (v190, v191) => {const v192 = v19(v13(v190), v3(v191), false, v191); const v193 = v51(v192), v194 = v53(v192); return v153(list(v153(v195, v193)), v194)}, v25f = made(v25, 1)   // block
const v26 = (v196, v197) => {return made((v198, v199) => {const v200 = v19(v13(v198), -1, false, list(v51(v199), 0, value(symbol("never")))); const v201 = v51(v200), v202 = v53(v200); if (v50(v8(v202), v197) !== false) {return v22(v153(v196, v201), v13(v202), v199)} else {return v14((v50(v8(v202), "") !== false ? v198 : v202))}}, 1)}, v26f = made(v26, 1)   // nest
const v27 = (v203) => {return v50(v8(v203), "|")}, v27f = made(v27, 1)   // bar?
const v28 = (v204, v205, v206) => {if ((v27(v204) !== false ? ((v207) => v207 !== false ? v207 : v50(v10(v204), v205))(v65(v11(v204))) : false) !== false) {const v208 = v19(v13(v204), v205, false, list(v51(v206), v205, v29(v205, v3(v53(v206))))); const v209 = v51(v208), v210 = v53(v208); const v211 = v28(v210, v205, v206); const v212 = v51(v211), v213 = v53(v211); return v153(v153(v153(v195, v209), v212), v213)} else {return v153(null, v204)}}, v28f = made(v28, 1)   // alts
const v29 = (v214, v215) => {return made((v216) => {return ((v217) => v217 !== false ? v217 : (v27(v216) !== false ? ((v218) => v218 !== false ? v218 : v65(v66(v214, v10(v216))))(v65(v11(v216))) : false))(direct(v215)(v216))}, 1)}, v29f = made(v29, 1)   // outer
const v30 = (v219, ...v220) => {const v221 = v222(v219); v223(made((v224) => {const v225 = v51(v224), v226 = v53(v224); const v227 = v51(v226), v228 = v53(v226); return v1(v221, v137(v225), v227)}, 1), list(...v220)); return v221}, v30f = made(v30, 1)   // with
const v31 = (v229, v234) => {const v230 = v51(v229), v231 = v53(v229); const v232 = v51(v231), v233 = v53(v231); if ((v50((v49(v233) !== false ? v51(v233) : false), v235) !== false ? v4(v53(v233)) : false) !== false) {return direct(v44(v236, v40(v237(value(symbol("current-file")), v3(v233)))))(v234)} else {return v234}}, v31f = made(v31, 1)   // learn
const v32 = (v238, v239) => {const v240 = v19(v7(v238, 0, 1, 0, true), -1, false, list(v239, 0, value(symbol("never")))); const v241 = v51(v240), v242 = v53(v240); if (v50(v51(v242), "") !== false) {return v241} else {return v14(v242)}}, v32f = made(v32, 1)   // parse
const v33 = (v243, v244) => {if (v12(v243) !== false) {if (v50(v15(v8(v243), v244), v44(v139, v244)) !== false) {return v65(v64("\\x22", v8(v243), 0))} else {return false}} else {return false}}, v33f = made(v33, 1)   // word?
const v34 = (v245, v246, v247) => {const v248 = v13(v245); if (v33(v248, v247) !== false) {return v34(v248, v249(v246, v8(v248)), v247)} else {if ((v12(v248) !== false ? (v50(v8(v248), ":") !== false ? v33(v13(v248), v247) : false) : false) !== false) {return v34(v248, v249(v246, ":"), v247)} else {if (true !== false) {return v153(v246, v248)} else {return undefined}}}}, v34f = made(v34, 1)   // word
const v35 = (v250, v251) => {const v252 = v34(v250, v8(v250), v51(v251)); const v253 = v51(v252), v254 = v53(v252); if (v50(v253, "'") !== false) {const v255 = v20(v254, v251); const v256 = v51(v255), v257 = v53(v255); const v258 = v51(v256), v259 = v53(v256); return v153(v153(list(v260, v258), v259), v257)} else {if (v50(v253, ".") !== false) {return v22(v261, v254, v251)} else {if (true !== false) {return v22(v51(v183(v253)), v254, v251)} else {return undefined}}}}, v35f = made(v35, 1)   // spore
const v36 = (v262) => {if (v2(v169, v262) !== false) {const v263 = v37(v53(v53(v262))); if (v4(v263) !== false) {return v51(v263)} else {return v263}} else {if (((v264) => v264 !== false ? v264 : v2(v265, v262))(v2(v182, v262)) !== false) {if (v4(v53(v262)) !== false) {return v37(v53(v53(v3(v262))))} else {return v223(value(symbol("lower")), v53(v262))}} else {if (v2(v260, v262) !== false) {return list(v260, v36(v3(v262)))} else {if (true !== false) {return v262} else {return undefined}}}}}, v36f = made(v36, 1)   // lower
const v37 = (v266) => {if (v55(v266) !== false) {return null} else {if (v50(v51(v266), v261) !== false) {return v36(v3(v266))} else {if (true !== false) {return v267(v38(v51(v266)), v37(v53(v266)))} else {return undefined}}}}, v37f = made(v37, 1)   // elements
const v38 = (v268) => {if (v2(v195, v268) !== false) {return v223(value(symbol("lower")), v53(v268))} else {if (v2(v269, v268) !== false) {return v223(made((v270) => {const v271 = v51(v270), v272 = v53(v270); if (v4(v272) !== false) {return v36(v51(v272))} else {return list(v267(v273, v223(value(symbol("lower")), v272)))}}, 1), v53(v268))} else {if (true !== false) {return list(v36(v268))} else {return undefined}}}}, v38f = made(v38, 1)   // element
const v39 = (v274) => {return v223(value(symbol("lower")), v32(v274, value(symbol("mycelium-table"))))}, v39f = made(v39, 1)   // rewrite
let v277; const v40 = (...a) => (v277 ??= direct(value(symbol("load-mycelium")), 1))(...a)   // load-mycelium
const v44 = direct(primitive(symbol("eval")))
const v45 = primitive(symbol("define"))
const v46 = primitive(symbol("quote"))
const v49 = direct(primitive(symbol("pair?")))
const v50 = direct(primitive(symbol("eq?")))
const v51 = direct(primitive(symbol("car")))
const v53 = direct(primitive(symbol("cdr")))
const v55 = direct(primitive(symbol("null?")))
let v281; const v57 = (...a) => (v281 ??= direct(value(symbol("apply")), 1))(...a)   // apply
const v64 = direct(primitive(symbol("match-at")))
const v65 = (v282) => {return v50(v282, false)}, v65f = made(v65, 1)   // not
const v66 = direct(primitive(symbol("<")))
const v67 = direct(primitive(symbol("+")))
const v80 = direct(primitive(symbol("substring")))
const v81 = direct(primitive(symbol("-")))
const v132 = direct(primitive(symbol("error")))
const v133 = direct(primitive(symbol("show")))
const v137 = direct(primitive(symbol("string->symbol")))
const v138 = direct(primitive(symbol("bound?")))
const v139 = symbol("%atom")
const v147 = symbol("end")
const v153 = direct(primitive(symbol("cons")))
const v154 = symbol("separator")
const v169 = symbol("#%group")
const v182 = symbol("parens")
const v183 = direct(primitive(symbol("read")))
const v195 = symbol("block")
const v222 = direct(primitive(symbol("extend")))
const v223 = (v283, v284) => {if (v55(v284) !== false) {return null} else {return v153(direct(v283)(v51(v284)), v223(v283, v53(v284)))}}, v223f = made(v223, 1)   // map
const v235 = symbol("syntax")
const v236 = symbol("extend-table")
const v237 = direct(value(symbol("beside")), 1)
const v249 = direct(primitive(symbol("string-append")))
const v260 = symbol("quote")
const v261 = symbol("%dot")
const v265 = symbol("brackets")
const v267 = (v285, v286) => {if (v55(v285) !== false) {return v286} else {return v153(v51(v285), v267(v53(v285), v286))}}, v267f = made(v267, 1)   // append
const v269 = symbol("alts")
const v273 = cons(symbol("λ"), cons(null, null))
const v280 = direct(primitive(symbol("unwrap")))
return {"rewrite": v39f, "element": v38f, "elements": v37f, "lower": v36f, "spore": v35f, "word": v34f, "word?": v33f, "parse": v32f, "learn": v31f, "with": v30f, "alts": v28f, "bar?": v27f, "nest": v26f, "block": v25f, "atom": v24f, "field?": v23f, "then-more": v22f, "more": v21f, "terms": v20f, "groups": v19f, "never": v18f, "ends?": v17f, "rule": v16f, "lookup": v15f, "stray": v14f, "touching?": v12f, "fresh?": v11f, "col": v10f, "line": v9f, "text": v8f, "lex": v7f, "new-lines": v6f, "join": v5f, "one?": v4f, "second": v3f, "is": v2f, "put": v1f}

