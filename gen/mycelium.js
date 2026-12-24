// 8fe6b867bb446dc08c397daddd6c768d6570c5d2 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v40, v41, v42) => {return v43(list(v44, v41, list(v45, v42)), v40)}, v1f = made(v1, 1)   // put
const v2 = (v46, v47) => {if (v48(v47) !== false) {return v49(v50(v47), v46)} else {return false}}, v2f = made(v2, 1)   // is
const v3 = (v51) => {return v50(v52(v51))}, v3f = made(v3, 1)   // second
const v4 = (v53) => {if (v48(v53) !== false) {return v54(v52(v53))} else {return false}}, v4f = made(v4, 1)   // one?
const v5 = (v55) => {return v56(value(symbol("string-append")), v55)}, v5f = made(v5, 1)   // join
const v6 = (v57, v58, v59, v60, v61) => {const v62 = v63(value(symbol("newline")), v57, v58); if ((v62 !== false ? v64(v65(v59, v62)) : false) !== false) {return v6(v57, v62, v59, v66(v60, 1), v62)} else {return list(v60, v61)}}, v6f = made(v6, 1)   // new-lines
const v7 = (v67, v68, v69, v70, v71) => {const v72 = v63(value(symbol("blanks")), v67, v68); const v73 = v6(v67, v68, v72, v69, v70); const v74 = v50(v73), v75 = v52(v73); const v76 = v50(v75), v77 = v52(v75); const v78 = v63(value(symbol("token")), v67, v72); return list(v79(v67, v72, v78), v74, v80(v72, v76), ((v81) => v81 !== false ? v81 : v65(v69, v74))(v71), v49(v72, v68), made(() => {return v7(v67, v78, v74, v76, false)}, 1))}, v7f = made(v7, 1)   // lex
const v8 = (v82) => {const v83 = v50(v82), v84 = v52(v82); return v83}, v8f = made(v8, 1)   // text
const v9 = (v85) => {const v86 = v50(v85), v87 = v52(v85); const v88 = v50(v87), v89 = v52(v87); return v88}, v9f = made(v9, 1)   // line
const v10 = (v90) => {const v91 = v50(v90), v92 = v52(v90); const v93 = v50(v92), v94 = v52(v92); const v95 = v50(v94), v96 = v52(v94); return v95}, v10f = made(v10, 1)   // col
const v11 = (v97) => {const v98 = v50(v97), v99 = v52(v97); const v100 = v50(v99), v101 = v52(v99); const v102 = v50(v101), v103 = v52(v101); const v104 = v50(v103), v105 = v52(v103); return v104}, v11f = made(v11, 1)   // fresh?
const v12 = (v106) => {const v107 = v50(v106), v108 = v52(v106); const v109 = v50(v108), v110 = v52(v108); const v111 = v50(v110), v112 = v52(v110); const v113 = v50(v112), v114 = v52(v112); const v115 = v50(v114), v116 = v52(v114); return v115}, v12f = made(v12, 1)   // touching?
const v13 = (v117) => {const v118 = v50(v117), v119 = v52(v117); const v120 = v50(v119), v121 = v52(v119); const v122 = v50(v121), v123 = v52(v121); const v124 = v50(v123), v125 = v52(v123); const v126 = v50(v125), v127 = v52(v125); const v128 = v50(v127), v129 = v52(v127); return direct(v128)()}, v13f = made(v13, 1)   // next
const v14 = (v130) => {return v131(v5(list("line ", v132(v9(v130)), ": unexpected ", (v49(v8(v130), "") !== false ? "end of file" : v8(v130)))))}, v14f = made(v14, 1)   // stray
const v15 = (v133, v134) => {const v135 = v136(v133); return v43((v137(v135, v134) !== false ? v135 : v138), v134)}, v15f = made(v15, 1)   // lookup
const v16 = (v139, v140) => {const v141 = v50(v140), v142 = v52(v140); return v15(v8(v139), v141)}, v16f = made(v16, 1)   // rule
const v17 = (v143, v144) => {return ((v145) => v145 !== false ? v145 : direct(v3(v52(v144)))(v143))(v49(v16(v143, v144), v146))}, v17f = made(v17, 1)   // ends?
const v18 = (...v147) => {return false}, v18f = made(v18, 1)   // never
const v19 = (v148, v149, v150, v151) => {if (v17(v148, v151) !== false) {return v152(null, v148)} else {if (v49(v16(v148, v151), v153) !== false) {return v19(v13(v148), v149, v150, v151)} else {if ((v11(v148) !== false ? ((v154) => v154 !== false ? v154 : (v150 !== false ? v65(v10(v148), v150) : false))(v64(v65(v149, v10(v148)))) : false) !== false) {return v152(null, v148)} else {if ((v11(v148) !== false ? (v150 !== false ? v65(v150, v10(v148)) : false) : false) !== false) {return v14(v148)} else {if (true !== false) {const v155 = ((v156) => v156 !== false ? v156 : v10(v148))(v150); const v157 = v151; const v158 = v50(v157), v159 = v52(v157); const v160 = v50(v159), v161 = v52(v159); const v162 = v50(v161), v163 = v52(v161); const v164 = v20(v148, list(v158, v155, v162)); const v165 = v50(v164), v166 = v52(v164); const v167 = v152(v168, v152(v9(v148), v165)); const v169 = v19(v166, v149, v155, list(v30(v167, v158), v155, v162)); const v170 = v50(v169), v171 = v52(v169); return v152(v152(v167, v170), v171)} else {return undefined}}}}}}, v19f = made(v19, 1)   // groups
const v20 = (v172, v173) => {return direct(v50(v16(v172, v173)))(v172, v173)}, v20f = made(v20, 1)   // terms
const v21 = (v174, v175) => {if (((v176) => v176 !== false ? v176 : ((v177) => v177 !== false ? v177 : (v11(v174) !== false ? v64(direct(v52(v16(v174, v175)))(v174, v175)) : false))(v49(v16(v174, v175), v153)))(v17(v174, v175)) !== false) {return v152(null, v174)} else {return v20(v174, v175)}}, v21f = made(v21, 1)   // more
const v22 = (v178, v179, v180) => {const v181 = v21(v179, v180); const v182 = v50(v181), v183 = v52(v181); return v152(v152(v178, v182), v183)}, v22f = made(v22, 1)   // then-more
const v23 = (v184, v185) => {return v22(v50(v186(v8(v184))), v13(v184), v185)}, v23f = made(v23, 1)   // atom
const v24 = (v187, v188) => {const v189 = v19(v13(v187), v3(v188), false, v188); const v190 = v50(v189), v191 = v52(v189); return v152(list(v152(v192, v190)), v191)}, v24f = made(v24, 1)   // block
const v25 = (v193, v194) => {return made((v195, v196) => {const v197 = v19(v13(v195), -1, false, list(v50(v196), 0, value(symbol("never")))); const v198 = v50(v197), v199 = v52(v197); if (v49(v8(v199), v194) !== false) {return v22(v152(v193, v198), v13(v199), v196)} else {return v14((v49(v8(v199), "") !== false ? v195 : v199))}}, 1)}, v25f = made(v25, 1)   // nest
const v26 = (v200) => {return v49(v8(v200), "|")}, v26f = made(v26, 1)   // bar?
const v27 = (v201, v202, v203) => {if ((v26(v201) !== false ? ((v204) => v204 !== false ? v204 : v49(v10(v201), v202))(v64(v11(v201))) : false) !== false) {const v205 = v19(v13(v201), v202, false, list(v50(v203), v202, v28(v202, v3(v52(v203))))); const v206 = v50(v205), v207 = v52(v205); const v208 = v27(v207, v202, v203); const v209 = v50(v208), v210 = v52(v208); return v152(v152(v152(v192, v206), v209), v210)} else {return v152(null, v201)}}, v27f = made(v27, 1)   // alts
const v28 = (v211, v212) => {return made((v213) => {return ((v214) => v214 !== false ? v214 : (v26(v213) !== false ? ((v215) => v215 !== false ? v215 : v64(v65(v211, v10(v213))))(v64(v11(v213))) : false))(direct(v212)(v213))}, 1)}, v28f = made(v28, 1)   // outer
const v29 = (v216, ...v217) => {const v218 = v219(v216); v220(made((v221) => {const v222 = v50(v221), v223 = v52(v221); const v224 = v50(v223), v225 = v52(v223); return v1(v218, v136(v222), v224)}, 1), list(...v217)); return v218}, v29f = made(v29, 1)   // with
const v30 = (v226, v231) => {const v227 = v50(v226), v228 = v52(v226); const v229 = v50(v228), v230 = v52(v228); if ((v49((v48(v230) !== false ? v50(v230) : false), v232) !== false ? v4(v52(v230)) : false) !== false) {return direct(v43(v233, v39(v234(value(symbol("current-file")), v3(v230)))))(v231)} else {return v231}}, v30f = made(v30, 1)   // learn
const v31 = (v235, v236) => {const v237 = v19(v7(v235, 0, 1, 0, true), -1, false, list(v236, 0, value(symbol("never")))); const v238 = v50(v237), v239 = v52(v237); if (v49(v50(v239), "") !== false) {return v238} else {return v14(v239)}}, v31f = made(v31, 1)   // parse
const v32 = (v240, v241) => {if (v12(v240) !== false) {if (v49(v15(v8(v240), v241), v43(v138, v241)) !== false) {return v64(v63("\\x22", v8(v240), 0))} else {return false}} else {return false}}, v32f = made(v32, 1)   // word?
const v33 = (v242, v243, v244) => {const v245 = v13(v242); if (v32(v245, v244) !== false) {return v33(v245, v246(v243, v8(v245)), v244)} else {if ((v12(v245) !== false ? (v49(v8(v245), ":") !== false ? v32(v13(v245), v244) : false) : false) !== false) {return v33(v245, v246(v243, ":"), v244)} else {if (true !== false) {return v152(v243, v245)} else {return undefined}}}}, v33f = made(v33, 1)   // word
const v34 = (v247, v248) => {const v249 = v33(v247, v8(v247), v50(v248)); const v250 = v50(v249), v251 = v52(v249); if (v49(v250, "'") !== false) {const v252 = v20(v251, v248); const v253 = v50(v252), v254 = v52(v252); const v255 = v50(v253), v256 = v52(v253); return v152(v152(list(v257, v255), v256), v254)} else {if (v49(v250, ".") !== false) {return v22(v258, v251, v248)} else {if (true !== false) {return v22(v50(v186(v250)), v251, v248)} else {return undefined}}}}, v34f = made(v34, 1)   // spore
const v35 = (v259) => {if (v2(v168, v259) !== false) {const v260 = v36(v52(v52(v259))); if (v4(v260) !== false) {return v50(v260)} else {return v260}} else {if (((v261) => v261 !== false ? v261 : v2(v262, v259))(v2(v263, v259)) !== false) {if (v4(v52(v259)) !== false) {return v36(v52(v52(v3(v259))))} else {return v220(value(symbol("lower")), v52(v259))}} else {if (v2(v257, v259) !== false) {return list(v257, v35(v3(v259)))} else {if (true !== false) {return v259} else {return undefined}}}}}, v35f = made(v35, 1)   // lower
const v36 = (v264) => {if (v54(v264) !== false) {return null} else {if (v49(v50(v264), v258) !== false) {return v35(v3(v264))} else {if (true !== false) {return v265(v37(v50(v264)), v36(v52(v264)))} else {return undefined}}}}, v36f = made(v36, 1)   // elements
const v37 = (v266) => {if (v2(v192, v266) !== false) {return v220(value(symbol("lower")), v52(v266))} else {if (v2(v267, v266) !== false) {return v220(made((v268) => {const v269 = v50(v268), v270 = v52(v268); if (v4(v270) !== false) {return v35(v50(v270))} else {return list(v265(v271, v220(value(symbol("lower")), v270)))}}, 1), v52(v266))} else {if (true !== false) {return list(v35(v266))} else {return undefined}}}}, v37f = made(v37, 1)   // element
const v38 = (v272) => {return v220(value(symbol("lower")), v31(v272, value(symbol("mycelium-table"))))}, v38f = made(v38, 1)   // rewrite
let v275; const v39 = (...a) => (v275 ??= direct(value(symbol("load-mycelium")), 1))(...a)   // load-mycelium
const v43 = direct(primitive(symbol("eval")))
const v44 = primitive(symbol("define"))
const v45 = primitive(symbol("quote"))
const v48 = direct(primitive(symbol("pair?")))
const v49 = direct(primitive(symbol("eq?")))
const v50 = direct(primitive(symbol("car")))
const v52 = direct(primitive(symbol("cdr")))
const v54 = direct(primitive(symbol("null?")))
let v279; const v56 = (...a) => (v279 ??= direct(value(symbol("apply")), 1))(...a)   // apply
const v63 = direct(primitive(symbol("match-at")))
const v64 = (v280) => {return v49(v280, false)}, v64f = made(v64, 1)   // not
const v65 = direct(primitive(symbol("<")))
const v66 = direct(primitive(symbol("+")))
const v79 = direct(primitive(symbol("substring")))
const v80 = direct(primitive(symbol("-")))
const v131 = direct(primitive(symbol("error")))
const v132 = direct(primitive(symbol("show")))
const v136 = direct(primitive(symbol("string->symbol")))
const v137 = direct(primitive(symbol("bound?")))
const v138 = symbol("%atom")
const v146 = symbol("end")
const v152 = direct(primitive(symbol("cons")))
const v153 = symbol("separator")
const v168 = symbol("#%group")
const v186 = direct(primitive(symbol("read")))
const v192 = symbol("block")
const v219 = direct(primitive(symbol("extend")))
const v220 = (v281, v282) => {if (v54(v282) !== false) {return null} else {return v152(direct(v281)(v50(v282)), v220(v281, v52(v282)))}}, v220f = made(v220, 1)   // map
const v232 = symbol("syntax")
const v233 = symbol("extend-table")
const v234 = direct(value(symbol("beside")), 1)
const v246 = direct(primitive(symbol("string-append")))
const v257 = symbol("quote")
const v258 = symbol("%dot")
const v262 = symbol("brackets")
const v263 = symbol("parens")
const v265 = (v283, v284) => {if (v54(v283) !== false) {return v284} else {return v152(v50(v283), v265(v52(v283), v284))}}, v265f = made(v265, 1)   // append
const v267 = symbol("alts")
const v271 = cons(symbol("λ"), cons(null, null))
const v278 = direct(primitive(symbol("unwrap")))
return {"rewrite": v38f, "element": v37f, "elements": v36f, "lower": v35f, "spore": v34f, "word": v33f, "word?": v32f, "parse": v31f, "learn": v30f, "with": v29f, "alts": v27f, "bar?": v26f, "nest": v25f, "block": v24f, "atom": v23f, "then-more": v22f, "more": v21f, "terms": v20f, "groups": v19f, "never": v18f, "ends?": v17f, "rule": v16f, "lookup": v15f, "stray": v14f, "touching?": v12f, "fresh?": v11f, "col": v10f, "line": v9f, "text": v8f, "lex": v7f, "new-lines": v6f, "join": v5f, "one?": v4f, "second": v3f, "is": v2f, "put": v1f}

