// dcf05eb392e81e8b72ddac1f0c3db48728dfe8b3 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v40, v41, v42) => {return v43(list(v44, v41, list(v45, v42)), v40)}, v1f = made(v1, 1)   // put
const v2 = (v46, v47) => {if (v48(v47) !== false) {return v49(v50(v47), v46)} else {return false}}, v2f = made(v2, 1)   // is
const v3 = (v51) => {return v50(v52(v51))}, v3f = made(v3, 1)   // second
const v4 = (v53) => {if (v48(v53) !== false) {return v54(v52(v53))} else {return false}}, v4f = made(v4, 1)   // one?
const v5 = (v55) => {return v56(value(symbol("string-append")), v55)}, v5f = made(v5, 1)   // join
const v6 = (v57, v58, v59, v60, v61) => {const v62 = v63(value(symbol("newline")), v57, v58); if ((v62 !== false ? v64(v65(v59, v62)) : false) !== false) {return v6(v57, v62, v59, v66(v60, 1), v62)} else {return list(v60, v61)}}, v6f = made(v6, 1)   // new-lines
const v7 = (v67, v68, v69, v70, v71) => {const v72 = v63(value(symbol("blanks")), v67, v68); const v73 = v6(v67, v68, v72, v69, v70); const v74 = v50(v73), v75 = v52(v73); const v76 = v50(v75), v77 = v52(v75); const v78 = v63(value(symbol("token")), v67, v72); return list(v79(v67, v72, v78), v74, v80(v72, v76), ((v81) => v81 !== false ? v81 : v65(v69, v74))(v71), v72, v78, made(() => {return v7(v67, v78, v74, v76, false)}, 1))}, v7f = made(v7, 1)   // lex
const v8 = (v82) => {const v83 = v50(v82), v84 = v52(v82); return v83}, v8f = made(v8, 1)   // text
const v9 = (v85) => {const v86 = v50(v85), v87 = v52(v85); const v88 = v50(v87), v89 = v52(v87); return v88}, v9f = made(v9, 1)   // line
const v10 = (v90) => {const v91 = v50(v90), v92 = v52(v90); const v93 = v50(v92), v94 = v52(v92); const v95 = v50(v94), v96 = v52(v94); return v95}, v10f = made(v10, 1)   // col
const v11 = (v97) => {const v98 = v50(v97), v99 = v52(v97); const v100 = v50(v99), v101 = v52(v99); const v102 = v50(v101), v103 = v52(v101); const v104 = v50(v103), v105 = v52(v103); return v104}, v11f = made(v11, 1)   // fresh?
const v12 = (v106) => {const v107 = v50(v106), v108 = v52(v106); const v109 = v50(v108), v110 = v52(v108); const v111 = v50(v110), v112 = v52(v110); const v113 = v50(v112), v114 = v52(v112); const v115 = v50(v114), v116 = v52(v114); const v117 = v50(v116), v118 = v52(v116); const v119 = v50(v118), v120 = v52(v118); return direct(v119)()}, v12f = made(v12, 1)   // next
const v13 = (v121, v136) => {const v122 = v50(v121), v123 = v52(v121); const v124 = v50(v123), v125 = v52(v123); const v126 = v50(v125), v127 = v52(v125); const v128 = v50(v127), v129 = v52(v127); const v130 = v50(v129), v131 = v52(v129); const v132 = v50(v131), v133 = v52(v131); const v134 = v50(v133), v135 = v52(v133); const v137 = v50(v136), v138 = v52(v136); const v139 = v50(v138), v140 = v52(v138); const v141 = v50(v140), v142 = v52(v140); const v143 = v50(v142), v144 = v52(v142); const v145 = v50(v144), v146 = v52(v144); return v49(v132, v145)}, v13f = made(v13, 1)   // touching?
const v14 = (v147) => {return v148(v5(list("line ", v149(v9(v147)), ": unexpected ", (v49(v8(v147), "") !== false ? "end of file" : v8(v147)))))}, v14f = made(v14, 1)   // stray
const v15 = (v150, v151) => {const v152 = v153(v150); return v43((v154(v152, v151) !== false ? v152 : v155), v151)}, v15f = made(v15, 1)   // lookup
const v16 = (v156, v157) => {const v158 = v50(v157), v159 = v52(v157); return v15(v8(v156), v158)}, v16f = made(v16, 1)   // rule
const v17 = (v160, v161) => {return ((v162) => v162 !== false ? v162 : direct(v3(v52(v161)))(v160))(v49(v16(v160, v161), v163))}, v17f = made(v17, 1)   // ends?
const v18 = (...v164) => {return false}, v18f = made(v18, 1)   // never
const v19 = (v165, v166, v167, v168) => {if (v17(v165, v168) !== false) {return v169(null, v165)} else {if (v49(v16(v165, v168), v170) !== false) {return v19(v12(v165), v166, v167, v168)} else {if ((v11(v165) !== false ? ((v171) => v171 !== false ? v171 : (v167 !== false ? v65(v10(v165), v167) : false))(v64(v65(v166, v10(v165)))) : false) !== false) {return v169(null, v165)} else {if ((v11(v165) !== false ? (v167 !== false ? v65(v167, v10(v165)) : false) : false) !== false) {return v14(v165)} else {if (true !== false) {const v172 = ((v173) => v173 !== false ? v173 : v10(v165))(v167); const v174 = v168; const v175 = v50(v174), v176 = v52(v174); const v177 = v50(v176), v178 = v52(v176); const v179 = v50(v178), v180 = v52(v178); const v181 = v20(v165, list(v175, v172, v179)); const v182 = v50(v181), v183 = v52(v181); const v184 = v169(v185, v169(v9(v165), v182)); const v186 = v19(v183, v166, v172, list(v30(v184, v175), v172, v179)); const v187 = v50(v186), v188 = v52(v186); return v169(v169(v184, v187), v188)} else {return undefined}}}}}}, v19f = made(v19, 1)   // groups
const v20 = (v189, v190) => {return direct(v50(v16(v189, v190)))(v189, v190)}, v20f = made(v20, 1)   // terms
const v21 = (v191, v192) => {if (((v193) => v193 !== false ? v193 : ((v194) => v194 !== false ? v194 : (v11(v191) !== false ? v64(direct(v52(v16(v191, v192)))(v191, v192)) : false))(v49(v16(v191, v192), v170)))(v17(v191, v192)) !== false) {return v169(null, v191)} else {return v20(v191, v192)}}, v21f = made(v21, 1)   // more
const v22 = (v195, v196, v197) => {const v198 = v21(v196, v197); const v199 = v50(v198), v200 = v52(v198); return v169(v169(v195, v199), v200)}, v22f = made(v22, 1)   // then-more
const v23 = (v201, v202) => {return v22(v50(v203(v8(v201))), v12(v201), v202)}, v23f = made(v23, 1)   // atom
const v24 = (v204, v205) => {const v206 = v19(v12(v204), v3(v205), false, v205); const v207 = v50(v206), v208 = v52(v206); return v169(list(v169(v209, v207)), v208)}, v24f = made(v24, 1)   // block
const v25 = (v210, v211) => {return made((v212, v213) => {const v214 = v19(v12(v212), -1, false, list(v50(v213), 0, value(symbol("never")))); const v215 = v50(v214), v216 = v52(v214); if (v49(v8(v216), v211) !== false) {return v22(v169(v210, v215), v12(v216), v213)} else {return v14((v49(v8(v216), "") !== false ? v212 : v216))}}, 1)}, v25f = made(v25, 1)   // nest
const v26 = (v217) => {return v49(v8(v217), "|")}, v26f = made(v26, 1)   // bar?
const v27 = (v218, v219, v220) => {if ((v26(v218) !== false ? ((v221) => v221 !== false ? v221 : v49(v10(v218), v219))(v64(v11(v218))) : false) !== false) {const v222 = v19(v12(v218), v219, false, list(v50(v220), v219, v28(v219, v3(v52(v220))))); const v223 = v50(v222), v224 = v52(v222); const v225 = v27(v224, v219, v220); const v226 = v50(v225), v227 = v52(v225); return v169(v169(v169(v209, v223), v226), v227)} else {return v169(null, v218)}}, v27f = made(v27, 1)   // alts
const v28 = (v228, v229) => {return made((v230) => {return ((v231) => v231 !== false ? v231 : (v26(v230) !== false ? ((v232) => v232 !== false ? v232 : v64(v65(v228, v10(v230))))(v64(v11(v230))) : false))(direct(v229)(v230))}, 1)}, v28f = made(v28, 1)   // outer
const v29 = (v233, ...v234) => {const v235 = v236(v233); v237(made((v238) => {const v239 = v50(v238), v240 = v52(v238); const v241 = v50(v240), v242 = v52(v240); return v1(v235, v153(v239), v241)}, 1), list(...v234)); return v235}, v29f = made(v29, 1)   // with
const v30 = (v243, v248) => {const v244 = v50(v243), v245 = v52(v243); const v246 = v50(v245), v247 = v52(v245); if ((v49((v48(v247) !== false ? v50(v247) : false), v249) !== false ? v4(v52(v247)) : false) !== false) {return direct(v43(v250, v39(v251(value(symbol("current-file")), v3(v247)))))(v248)} else {return v248}}, v30f = made(v30, 1)   // learn
const v31 = (v252, v253) => {const v254 = v19(v7(v252, 0, 1, 0, true), -1, false, list(v253, 0, value(symbol("never")))); const v255 = v50(v254), v256 = v52(v254); if (v49(v50(v256), "") !== false) {return v255} else {return v14(v256)}}, v31f = made(v31, 1)   // parse
const v32 = (v257, v258, v259) => {if (v13(v257, v258) !== false) {if (v49(v15(v8(v258), v259), v43(v155, v259)) !== false) {return v64(v63("\\x22", v8(v258), 0))} else {return false}} else {return false}}, v32f = made(v32, 1)   // word?
const v33 = (v260, v261, v262) => {const v263 = v12(v260); if (v32(v260, v263, v262) !== false) {return v33(v263, v264(v261, v8(v263)), v262)} else {if ((v13(v260, v263) !== false ? (v49(v8(v263), ":") !== false ? v32(v263, v12(v263), v262) : false) : false) !== false) {return v33(v263, v264(v261, ":"), v262)} else {if (true !== false) {return v169(v261, v263)} else {return undefined}}}}, v33f = made(v33, 1)   // word
const v34 = (v265, v266) => {const v267 = v33(v265, v8(v265), v50(v266)); const v268 = v50(v267), v269 = v52(v267); if (v49(v268, "'") !== false) {const v270 = v20(v269, v266); const v271 = v50(v270), v272 = v52(v270); const v273 = v50(v271), v274 = v52(v271); return v169(v169(list(v275, v273), v274), v272)} else {if (v49(v268, ".") !== false) {return v22(v276, v269, v266)} else {if (true !== false) {return v22(v50(v203(v268)), v269, v266)} else {return undefined}}}}, v34f = made(v34, 1)   // spore
const v35 = (v277) => {if (v2(v185, v277) !== false) {const v278 = v36(v52(v52(v277))); if (v4(v278) !== false) {return v50(v278)} else {return v278}} else {if (((v279) => v279 !== false ? v279 : v2(v280, v277))(v2(v281, v277)) !== false) {if (v4(v52(v277)) !== false) {return v36(v52(v52(v3(v277))))} else {return v237(value(symbol("lower")), v52(v277))}} else {if (v2(v275, v277) !== false) {return list(v275, v35(v3(v277)))} else {if (true !== false) {return v277} else {return undefined}}}}}, v35f = made(v35, 1)   // lower
const v36 = (v282) => {if (v54(v282) !== false) {return null} else {if (v49(v50(v282), v276) !== false) {return v35(v3(v282))} else {if (true !== false) {return v283(v37(v50(v282)), v36(v52(v282)))} else {return undefined}}}}, v36f = made(v36, 1)   // elements
const v37 = (v284) => {if (v2(v209, v284) !== false) {return v237(value(symbol("lower")), v52(v284))} else {if (v2(v285, v284) !== false) {return v237(made((v286) => {const v287 = v50(v286), v288 = v52(v286); if (v4(v288) !== false) {return v35(v50(v288))} else {return list(v283(v289, v237(value(symbol("lower")), v288)))}}, 1), v52(v284))} else {if (true !== false) {return list(v35(v284))} else {return undefined}}}}, v37f = made(v37, 1)   // element
const v38 = (v290) => {return v237(value(symbol("lower")), v31(v290, value(symbol("mycelium-table"))))}, v38f = made(v38, 1)   // rewrite
let v293; const v39 = (...a) => (v293 ??= direct(value(symbol("load-mycelium")), 1))(...a)   // load-mycelium
const v43 = direct(primitive(symbol("eval")))
const v44 = primitive(symbol("define"))
const v45 = primitive(symbol("quote"))
const v48 = direct(primitive(symbol("pair?")))
const v49 = direct(primitive(symbol("eq?")))
const v50 = direct(primitive(symbol("car")))
const v52 = direct(primitive(symbol("cdr")))
const v54 = direct(primitive(symbol("null?")))
let v297; const v56 = (...a) => (v297 ??= direct(value(symbol("apply")), 1))(...a)   // apply
const v63 = direct(primitive(symbol("match-at")))
const v64 = (v298) => {return v49(v298, false)}, v64f = made(v64, 1)   // not
const v65 = direct(primitive(symbol("<")))
const v66 = direct(primitive(symbol("+")))
const v79 = direct(primitive(symbol("substring")))
const v80 = direct(primitive(symbol("-")))
const v148 = direct(primitive(symbol("error")))
const v149 = direct(primitive(symbol("show")))
const v153 = direct(primitive(symbol("string->symbol")))
const v154 = direct(primitive(symbol("bound?")))
const v155 = symbol("%atom")
const v163 = symbol("end")
const v169 = direct(primitive(symbol("cons")))
const v170 = symbol("separator")
const v185 = symbol("#%group")
const v203 = direct(primitive(symbol("read")))
const v209 = symbol("block")
const v236 = direct(primitive(symbol("extend")))
const v237 = (v299, v300) => {if (v54(v300) !== false) {return null} else {return v169(direct(v299)(v50(v300)), v237(v299, v52(v300)))}}, v237f = made(v237, 1)   // map
const v249 = symbol("syntax")
const v250 = symbol("extend-table")
const v251 = direct(value(symbol("beside")), 1)
const v264 = direct(primitive(symbol("string-append")))
const v275 = symbol("quote")
const v276 = symbol("%dot")
const v280 = symbol("brackets")
const v281 = symbol("parens")
const v283 = (v301, v302) => {if (v54(v301) !== false) {return v302} else {return v169(v50(v301), v283(v52(v301), v302))}}, v283f = made(v283, 1)   // append
const v285 = symbol("alts")
const v289 = cons(symbol("λ"), cons(null, null))
const v296 = direct(primitive(symbol("unwrap")))
return {"rewrite": v38f, "element": v37f, "elements": v36f, "lower": v35f, "spore": v34f, "word": v33f, "word?": v32f, "parse": v31f, "learn": v30f, "with": v29f, "alts": v27f, "bar?": v26f, "nest": v25f, "block": v24f, "atom": v23f, "then-more": v22f, "more": v21f, "terms": v20f, "groups": v19f, "never": v18f, "ends?": v17f, "rule": v16f, "lookup": v15f, "stray": v14f, "touching?": v13f, "fresh?": v11f, "col": v10f, "line": v9f, "text": v8f, "lex": v7f, "new-lines": v6f, "join": v5f, "one?": v4f, "second": v3f, "is": v2f, "put": v1f}

