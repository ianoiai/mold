// 9d667bcac3f32e4c5c5f27127456d6e27a8b4e16 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v106, v107) => {return list(v106, v107)}, v1f = made(v1, 2)   // parsed
const v2 = (v108) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v108)}, v2f = made(v2, 1)   // result
const v3 = (v110) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v110))}, v3f = made(v3, 1)   // unused
const v4 = (v112, v113) => {return list(v112, v113)}, v4f = made(v4, 2)   // assumed
const v5 = (v114) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v114)}, v5f = made(v5, 1)   // scope
const v6 = (v115) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v115))}, v6f = made(v6, 1)   // own
const v7 = (v116, v117) => {return list(v116, v117)}, v7f = made(v7, 2)   // assumption
const v8 = (v118) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v118)}, v8f = made(v8, 1)   // local
const v9 = (v119) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v119))}, v9f = made(v9, 1)   // its_sort
const v10 = (v120, v121, v122) => {return list(v120, v121, v122)}, v10f = made(v10, 3)   // binder
const v11 = (v123) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v123))}, v11f = made(v11, 1)   // domain
const v12 = (v124) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v124)))}, v12f = made(v12, 1)   // rank
const v13 = (v125, v126, v127) => {return list(v125, v126, v127)}, v13f = made(v13, 3)   // opened
const v14 = (v128) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v128))}, v14f = made(v14, 1)   // binders
const v15 = (v129) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v129)))}, v15f = made(v15, 1)   // remaining
const v16 = (v130, v131) => {return list(v130, v131)}, v16f = made(v16, 2)   // halves
const v17 = (v132) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v132)}, v17f = made(v17, 1)   // before
const v18 = (v133) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v133))}, v18f = made(v18, 1)   // equals
const v19 = (v134, v135) => {return list(v134, v135)}, v19f = made(v19, 2)   // unrolled
const v20 = (v136) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v136)}, v20f = made(v20, 1)   // end
const v21 = (v137) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v137))}, v21f = made(v21, 1)   // inputs
const v22 = (v138, v139, v140, v141) => {return list(v138, v139, v140, v141)}, v22f = made(v22, 4)   // case
const v23 = (v142) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v142)}, v23f = made(v23, 1)   // body
const v24 = (v143) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v143))}, v24f = made(v24, 1)   // shapes
const v25 = (v144) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v144)))}, v25f = made(v25, 1)   // clause
const v26 = (v145) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v145))))}, v26f = made(v26, 1)   // trees
const v27 = (v146, v147, v148, v149, v150) => {return list(v146, v147, v148, v149, v150)}, v27f = made(v27, 5)   // read_pattern
const v28 = (v151) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v151))}, v28f = made(v28, 1)   // shape
const v29 = (v152) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v152)))}, v29f = made(v29, 1)   // variables
const v30 = (v153) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v153))))}, v30f = made(v30, 1)   // tree
const v31 = (v154) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v154)))))}, v31f = made(v31, 1)   // respect
const v32 = (v155, v156, v157, v158, v159, v160) => {return list(v155, v156, v157, v158, v159, v160)}, v32f = made(v32, 6)   // read_patterns
const v33 = (v161) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v161))))))}, v33f = made(v33, 1)   // left
const v34 = (v162, v163, v164, v165) => {return list(v162, v163, v164, v165)}, v34f = made(v34, 4)   // facts
const v35 = (v166) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v166)}, v35f = made(v35, 1)   // maker
const v36 = (v167) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v167))}, v36f = made(v36, 1)   // parameters
const v37 = (v168) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v168)))}, v37f = made(v37, 1)   // signature
const v38 = (v169) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v169))))}, v38f = made(v38, 1)   // owner
const v39 = (v170, v171) => {return list(v170, v171)}, v39f = made(v39, 2)   // declared
const v40 = (v172) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v172)}, v40f = made(v40, 1)   // sibling
const v41 = (v173) => {return direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v111 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v173))}, v41f = made(v41, 1)   // its_code
const v42 = (v174, v175) => {return list(v176("%typed"), v175, v174)}, v42f = made(v42, 2)   // typed
const v43 = (v177) => {return (v178(v179(v177), "list") !== false ? (v180(v181(v177)) !== false ? v178(v182(v183(v177)), "%typed") : false) : false)}, v43f = made(v43, 1)   // is_typed
const v44 = (v184, v185) => {if (v43(v185) !== false) {return v186(1, v185)} else {return v187(v184, "untyped expression")}}, v44f = made(v44, 2)   // type_of
const v45 = (v188) => {return v186(2, v188)}, v45f = made(v45, 1)   // code
const v46 = (v189, v190) => {return v191(v189, v45(v190))}, v46f = made(v46, 2)   // value
const v47 = (v192, v193, v194) => {if (v178(v195(v44(v192, v194)), "hole") !== false) {return direct(direct(v186(1, v44(v192, v194)))(v192))(v193)} else {if (v196((v197 ??= value(symbol("type"))), v193, v44(v192, v194)) !== false) {return v194} else {return (true !== false ? v187(v192, v198("expected ", v198(v199(v193), v198(", got ", v199(v44(v192, v194)))))) : undefined)}}}, v47f = made(v47, 3)   // expect
const v48 = (v200, v201, v202) => {if (v178(v195(v202), v201) !== false) {return v202} else {return v187(v200, v198("not ", v198(v203(v201, "wrong", "a type"), v198(": this has type ", v199(v202)))))}}, v48f = made(v48, 3)   // must_be
const v49 = (v204, v205) => {return v206(v48(v204, "U", v44(v204, v205)))}, v49f = made(v49, 2)   // level
const v50 = (v207) => {if (v178(v195(v207), "U") !== false) {return v208(v206(v207), 1)} else {if (v178(v195(v207), "made") !== false) {return v183(v209(v207))} else {if (v178(v195(v207), "stuck") !== false) {return v206(v210(v207))} else {return (true !== false ? v211(v212(made((v213) => {return v51(v214(v213), v215(v213))}, 1), v216(v207))) : undefined)}}}}, v50f = made(v50, 1)   // level_of
const v51 = (v217, v218) => {if (v178(v195(v217), "U") !== false) {return v50(v218)} else {if (v178(v195(v217), "Π") !== false) {const v219 = v57(v11(v217)); return v51(direct(v220(v217))(v219), direct(v218)(v219))} else {return (true !== false ? 0 : undefined)}}}, v51f = made(v51, 2)   // level_in
const v52 = (v221, v222) => {if (v43(v222) !== false) {return v198(v223(v224(v186(1, v222), v46(v221, v222), 0)), v198(" : ", v199(v186(1, v222))))} else {return v222}}, v52f = made(v52, 2)   // shown
const v53 = (v225) => {if (v43(v225) !== false) {return v45(v225)} else {return v225}}, v53f = made(v53, 1)   // as_code
const v54 = (v226, v227) => {if (v43(v227) !== false) {return v46(v226, v227)} else {return v227}}, v54f = made(v54, 2)   // as_value
const v55 = (v228, v229, v230, v231) => {if (v178(v230, "") !== false) {return direct(v231)(v44(v228, v229))} else {return v232(v231, v233(v48(v228, v230, v44(v228, v229))))}}, v55f = made(v55, 4)   // infer
const v56 = (v234) => {return v176(v198(v182(v234), v198("%", v235(v236(0)))))}, v56f = made(v56, 1)   // unique
const v57 = (v237) => {return v238(v237, v56(v176("y")))}, v57f = made(v57, 1)   // someone
const v58 = (v239, v240, v241) => {return v1(v239, v241)}, v58f = made(v58, 3)   // constant
const v59 = (v242, v243, v244, v245, v246) => {v247(v242, v243, direct((v248 ??= value(symbol("constant"))))(v42(v244, v245))); v249(v242, v60(v243), v244); return v249(v242, v244, v246)}, v59f = made(v59, 5)   // introduce
const v60 = (v250) => {return v176(v198(v182(v250), "%is"))}, v60f = made(v60, 1)   // symbol_of
const v61 = (v251, v252, v253) => {const v254 = v256(v251); const v255 = v56(v252); v59(v254, v252, v255, v253, v238(v253, v255)); v249(v254, v176("%locals"), v257(v63(v251), list(v7(v255, v253)))); return v4(v254, v255)}, v61f = made(v61, 3)   // assume
const v62 = (v258, v259) => {if (v260(v258, v176("%codes")) !== false) {const v261 = v191(v258, v176("%codes")); return v262(v261, v176("codes"), v263(v259, v264(v176("codes"), v261)))} else {return v259}}, v62f = made(v62, 2)   // coded
const v63 = (v265) => {if (v260(v265, v176("%locals")) !== false) {return v191(v265, v176("%locals"))} else {return list()}}, v63f = made(v63, 1)   // locals
const v64 = (v266) => {if (v178(v179(v266), "list") !== false) {return v65(v233(v233(v186(1, v266))))} else {if (v178(v179(v266), "number") !== false) {if (v178(v266, 0) !== false) {return list(v176("zero"))} else {return list(v176("suc"), v267(v266, 1))}} else {return (true !== false ? list(v266) : undefined)}}}, v64f = made(v64, 1)   // words
const v65 = (v268) => {if (((() => {const v269 = v270(v271(v268), 3); if (v269 !== false) {return v269} else {return v180((v178(v179(v186(1, v268)), "symbol") !== false ? v272(v182(v186(1, v268))) : false))}})()) !== false) {return v268} else {return (true !== false ? list(v186(1, v268), v183(v268), (v178(v271(v268), 3) !== false ? v186(2, v268) : list(v176("parens"), v257(list(v176("group"), 0), v273(2, v268))))) : undefined)}}, v65f = made(v65, 1)   // prefixed
const v66 = (v274) => {if (v181(v233(v274)) !== false) {return v183(v274)} else {return v66(v233(v274))}}, v66f = made(v66, 1)   // last
const v67 = (v275, v276, v277) => {if (((() => {const v278 = v181(v276); if (v278 !== false) {return v278} else {return v180(v178(v195(v66(v64(v183(v276)))), v176("block")))}})()) !== false) {return v13(v275, v277, v276)} else {const v279 = v280(v275, v186(1, v66(v64(v183(v276))))); const v281 = v68(v275, v64(v183(v276)), v279, v49(v275, v279), v277); return v67(v5(v281), v233(v276), v14(v281))}}, v67f = made(v67, 3)   // telescope
const v68 = (v282, v283, v284, v285, v286) => {if (v181(v233(v283)) !== false) {return list(v282, v286)} else {return (true !== false ? ((() => {const v287 = v61(v282, v183(v283), v46(v282, v284)); return v68(v5(v287), v233(v283), v284, v285, v257(v286, list(v10(v6(v287), v45(v284), v285))))})()) : undefined)}}, v68f = made(v68, 5)   // named
const v69 = (v288, v289) => {if (v181(v288) !== false) {return v289} else {return v290(v8(v183(v288)), v69(v233(v288), v289))}}, v69f = made(v69, 2)   // lambdas
const v70 = (v291, v292) => {if (v181(v291) !== false) {return v292} else {return v293(list("Π", v11(v183(v291)), v290(v8(v183(v291)), v70(v233(v291), v292))))}}, v70f = made(v70, 2)   // products
const v71 = (v294, v295, v296, v297) => {if (v178(v294, 0) !== false) {return v1(direct(v295)(v296), v297)} else {const v298 = v299(v296, v297); return v71(v267(v294, 1), made((v300) => {return direct(direct(v295)(v296))(v2(v298))}, 1), v296, v3(v298))}}, v71f = made(v71, 4)   // reading
const v72 = (v301, v302, v303) => {const v304 = v67(v302, v303, list()); if (((() => {const v305 = v181(v14(v304)); if (v305 !== false) {return v305} else {return ((() => {const v306 = v181(v15(v304)); if (v306 !== false) {return v306} else {return v180(v178(v182(v183(v15(v304))), "→"))}})())}})()) !== false) {return v187(v302, "expected (x : A) →")} else {const v307 = v308(v5(v304), v233(v15(v304))); return v1(direct(direct(direct(direct(v301)(v302))(v5(v304)))(v14(v304)))(v2(v307)), v3(v307))}}, v72f = made(v72, 3)   // under_binders
const v73 = (v309, v310) => {return v1(v42(v293(list("U", v183(v310))), list("U", v208(v183(v310), 1))), v233(v310))}, v73f = made(v73, 2)   // universe
const v74 = (v311, v312, v313, v314) => {return v42(v70(v313, v45(v314)), list("U", v211(v263(v49(v312, v314), v212((v315 ??= value(symbol("rank"))), v313)))))}, v74f = made(v74, 4)   // product
const v75 = (v316, v317, v318, v319) => {return v42(v69(v318, v45(v319)), v191(v316, v70(v318, v224((v197 ??= value(symbol("type"))), v44(v317, v319), 0))))}, v75f = made(v75, 4)   // abstraction
const v76 = (v320, v321, v322) => {return v55(v320, v321, "U", made((v323) => {return v55(v320, v322, "U", made((v324) => {return v42(((() => {const v325 = v53(v321); const v326 = v53(v322); return v293(list("Π", v325, v290(v176("_"), v326)))})()), list("U", v327(v323, v324)))}, 1))}, 1))}, v76f = made(v76, 3)   // function
const v77 = (v328, v329, v330) => {return direct(direct(direct(v203(v195(v44(v328, v329)), "apply", (v331 ??= value(symbol("call_function")))))(v328))(v329))(v330)}, v77f = made(v77, 3)   // application
const v78 = (v332, v333, v334) => {return v55(v332, v333, "Π", made((v335, v336) => {const v337 = v47(v332, v335, v334); return v42(((() => {const v338 = v53(v337); const v339 = v53(v333); return list(v339, v338)})()), ((() => {const v340 = v54(v332, v337); return direct(v336)(v340)})()))}, 2))}, v78f = made(v78, 3)   // call_function
const v79 = (v341, v342) => {if (v180(v178(v179(v342), "number")) !== false) {return v187(v341, "only numbers can be written here")} else {if (v178(v342, 0) !== false) {return v2(v299(v341, list(v176("zero"))))} else {return (true !== false ? v77(v341, v2(v299(v341, list(v176("suc")))), v79(v341, v267(v342, 1))) : undefined)}}}, v79f = made(v79, 2)   // number
const v80 = (v343, v344) => {const v345 = v81(v233(v66(v344))); const v346 = v308(v343, v233(v233(v183(v345)))); v49(v343, v2(v346)); const v347 = v46(v343, v2(v346)); if (v180(v181(v3(v346))) !== false) {return v85(v343, v183(v344), v45(v2(v346)), v347, v233(v183(v3(v346))))} else {if (v178(v271(v345), 2) !== false) {return v83(v343, v183(v344), v56(v183(v344)), v347, v45(v47(v343, v347, v280(v343, v186(1, v345)))))} else {return v187(v343, "expected def x : A = a")}}}, v80f = made(v80, 2)   // definition
const v81 = (v348) => {if ((v181(v233(v348)) !== false ? v180(v181(v18(v82(v183(v348))))) : false) !== false) {return list(v17(v82(v183(v348))), v257(v349(2, v183(v348)), v233(v18(v82(v183(v348))))))} else {return (true !== false ? v348 : undefined)}}, v81f = made(v81, 1)   // split_line
const v82 = (v350) => {if (((() => {const v351 = v181(v350); if (v351 !== false) {return v351} else {return v178(v182(v183(v350)), "=")}})()) !== false) {return v16(list(), v350)} else {return (true !== false ? ((() => {const v352 = v82(v233(v350)); return v16(v263(v183(v350), v17(v352)), v18(v352))})()) : undefined)}}, v82f = made(v82, 1)   // cut
const v83 = (v353, v354, v355, v356, v357) => {v59(v353, v354, v355, v356, v191(v353, v357)); return v1(v84(v355, v357), list())}, v83f = made(v83, 5)   // finish
const v84 = (v358, v359) => {v262((v361 ??= value(symbol("program"))), v358, v359); return list(v176("%define"), v358, v359)}, v84f = made(v84, 2)   // defined
const v85 = (v362, v363, v364, v365, v366) => {const v367 = v56(v363); const v368 = v256(v362); v59(v368, v363, v367, v365, v238(v365, v367)); const v369 = v212(direct(direct((v375 ??= value(symbol("one_case"))))(v368))(v364), v366); const v370 = (v376) => {return v180(v178(v179(v23(v376)), "function"))}; const v371 = v271(v26(v183(v369))); const v372 = (v377) => {return ((() => {const v378 = v379(v371, v380(v212(made((v381) => {return v382(v367, v26(v381), v23(v381))}, 1), v377))); if (v378 !== false) {return v378} else {return v187(v362, v198(v182(v363), " might not terminate"))}})())}; const v373 = v383(made(v370, 1), v369); (v384(made((v385) => {return v180(v178(v271(v26(v385)), v371))}, 1), v369) !== false ? v187(v362, "every case needs the same number of patterns") : false); ((() => {const v386 = v387(v212((v388 ??= value(symbol("shapes"))), v369)); if (v386 !== false) {return v386} else {return v187(v362, v198(v182(v363), " doesn't cover every case"))}})()); v372(v373); const v374 = list(list(list(list(list(v389("clauses"), list(v176("%constant"), v367)), v371), v293(v212((v390 ??= value(symbol("clause"))), v373))), v293(list())), v364); v249(v368, v367, v191(v362, v374)); v249(v362, v367, v191(v362, v374)); v372(v257(v373, v212(made((v391) => {return v22(direct(v23(v391))(v191(v362, v367)), v24(v391), list(), v26(v391))}, 1), v383(made((v392) => {return v180(v370(v392))}, 1), v369)))); return v83(v362, v363, v367, v365, v374)}, v85f = made(v85, 5)   // by_cases
const v86 = (v393, v394, v395) => {const v396 = v82(v233(v233(v186(1, v395)))); (v181(v18(v396)) !== false ? v187(v393, "a case needs an =") : false); const v397 = v88(v393, v394, v17(v396), list(), list(), list()); const v398 = v5(v397); const v399 = (v400) => {return v45(v47(v398, v400, v401(v398, v233(v18(v396)))))}; if (v181(v31(v397)) !== false) {const v402 = v399(v191(v398, v33(v397))); return v22(v402, v24(v397), v293(list(v293(v212((v403 ??= value(symbol("pattern_code"))), v24(v397))), v69(v29(v397), v402))), v26(v397))} else {return v22(made((v404) => {return v399(direct(v31(v397))(v232(v404, v212(made((v405) => {return v191(v398, v406(v405))}, 1), v349(v267(v271(v26(v397)), 1), v26(v397))))))}, 1), v24(v397), list(), v26(v397))}}, v86f = made(v86, 3)   // one_case
const v87 = (v407) => {if (v178(v407, "x") !== false) {return v407} else {if (v178(v35(v407), "other") !== false) {return v186(1, v407)} else {return v293(list(list(v176("%constant"), v35(v407)), v36(v407), v293(v212((v403 ??= value(symbol("pattern_code"))), v408(v407))), v409(v407)))}}}, v87f = made(v87, 1)   // pattern_code
const v88 = (v410, v411, v412, v413, v414, v415) => {if (v181(v412) !== false) {return v32(v410, v414, v415, v413, list(), v411)} else {if (v180(v178(v195(v191(v410, v411)), "Π")) !== false) {return v187(v410, v198("too many patterns for ", v199(v191(v410, v411))))} else {return (true !== false ? v89(v410, v411, v412, v413, v414, v415, v90(v410, v11(v191(v410, v411)), v183(v412))) : undefined)}}}, v88f = made(v88, 6)   // patterns
const v89 = (v416, v417, v418, v419, v420, v421, v422) => {const v423 = v5(v422); const v424 = v220(v191(v423, v417)); const v425 = (v426) => {return v88(v423, v426, v233(v418), v257(v419, list(v30(v422))), v257(v420, list(v28(v422))), v257(v421, v29(v422)))}; if (v181(v31(v422)) !== false) {return v425(v224((v197 ??= value(symbol("type"))), direct(v424)(v191(v423, v406(v30(v422)))), 0))} else {if (v181(v233(v418)) !== false) {return v32(v423, v257(v420, list(v28(v422))), v421, v257(v419, list(v30(v422))), direct(v31(v422))(v424), v417)} else {return v187(v416, "a case for a constructor to respect must have it as the last pattern")}}}, v89f = made(v89, 7)   // after
const v90 = (v427, v428, v429) => {if ((v178(v179(v183(v64(v429))), "symbol") !== false ? v260(v427, v99(v183(v64(v429)))) : false) !== false) {return v92(v427, v428, v191(v427, v99(v183(v64(v429)))), v233(v64(v429)))} else {if (v178(v179(v429), "symbol") !== false) {const v430 = v61(v427, v429, v428); return v27(v5(v430), "x", list(list(v6(v430))), v431(v6(v430), list()), list())} else {return (true !== false ? direct(direct(direct(v203(v195(v428), "pattern", (v432 ??= value(symbol("no_pattern")))))(v427))(v428))(v429) : undefined)}}}, v90f = made(v90, 3)   // pattern
const v91 = (v433, v434, v435) => {return v187(v433, v198("not a pattern for ", v199(v434)))}, v91f = made(v91, 3)   // no_pattern
const v92 = (v436, v437, v438, v439) => {((() => {const v446 = (v178(v195(v437), "made") !== false ? v178(v447(v437), v38(v438)) : false); if (v446 !== false) {return v446} else {return v187(v436, v198("not a pattern for ", v199(v437)))}})()); const v440 = v349(v36(v438), v448(v437)); const v441 = v88(v436, v224((v197 ??= value(symbol("type"))), v93(v37(v438), v212((v449 ??= value(symbol("worth"))), v440)), 0), v439, list(), list(), list()); const v442 = v5(v441); ((() => {const v450 = v181(v31(v441)); if (v450 !== false) {return v450} else {return v187(v436, "a case for a constructor to respect can't be inside another pattern")}})()); const v443 = v191(v442, v33(v441)); (v178(v195(v443), "Π") !== false ? v187(v436, "this constructor needs more patterns") : false); v95(v442, v448(v437), v448(v97(v436, v443))); const v444 = v94(v451(v35(v438), v440, 0), v212((v452 ??= value(symbol("whole"))), v26(v441))); const v445 = v453(v35(v438), v36(v438), v24(v441), v100(v38(v438)), v191(v436, v98(v38(v438)))); return v27(v442, v445, v29(v441), v431(v444, v26(v441)), direct(v203(v195(v443), "respects", made((v454) => {return list()}, 1)))(v443))}, v92f = made(v92, 4)   // constructed
const v93 = (v455, v456) => {if (v181(v456) !== false) {return v455} else {return v93(direct(v220(v455))(v183(v456)), v233(v456))}}, v93f = made(v93, 2)   // instance
const v94 = (v457, v458) => {if (v181(v458) !== false) {return v457} else {return v94(list(v457, v183(v458)), v233(v458))}}, v94f = made(v94, 2)   // applied
const v95 = (v459, v460, v461) => {if (v181(v460) !== false) {return true} else {return (v96(v459, v214(v183(v460)), v215(v183(v460)), v215(v183(v461))) !== false ? v95(v459, v233(v460), v233(v461)) : false)}}, v95f = made(v95, 3)   // solve
const v96 = (v462, v463, v464, v465) => {if (v196(v463, v464, v465) !== false) {return true} else {if ((v178(v195(v464), "stuck") !== false ? (v178(v179(direct(v466(v464))(0)), "symbol") !== false ? v180(v467(direct(v466(v464))(0), v224(v463, v465, 0))) : false) : false) !== false) {v249(v462, direct(v466(v464))(0), v465); return true} else {return (true !== false ? v187(v462, v198("this pattern is for ", v198(v223(v224(v463, v465, 0)), v198(", not ", v223(v224(v463, v464, 0)))))) : undefined)}}}, v96f = made(v96, 4)   // solve_one
const v97 = (v469, v470) => {return direct(direct(v203(v195(v470), "makes", made((v471, v472) => {return v472}, 2)))(v469))(v470)}, v97f = made(v97, 2)   // what_makes
const v98 = (v473) => {return v176(v198(v182(v473), "%all"))}, v98f = made(v98, 1)   // siblings_of
const v99 = (v474) => {return v176(v198(v182(v474), "%con"))}, v99f = made(v99, 1)   // facts_of
const v100 = (v475) => {return v176(v198(v182(v475), "%view"))}, v100f = made(v100, 1)   // view_of
const v101 = (v476, v477) => {const v478 = v67(v476, v233(v477), list()); (v181(v15(v478)) !== false ? v187(v476, "expected data D:") : false); const v479 = v308(v5(v478), v233(v233(v186(1, v183(v15(v478)))))); v49(v5(v478), v2(v479)); const v480 = v70(v14(v478), v45(v2(v479))); const v481 = v191(v476, v480); const v482 = v206(v48(v476, "U", v20(v103(v481, list())))); const v483 = v56(v183(v477)); v59(v476, v183(v477), v483, v481, v485(v481, v483, list(v482))); const v484 = v212(direct(direct(direct(direct(direct((v486 ??= value(symbol("constructor"))))(v476))(v5(v478)))(v14(v478)))(v483))(v482), (v181(v3(v479)) !== false ? list() : v233(v183(v3(v479))))); v249(v476, v98(v483), v212((v487 ??= value(symbol("sibling"))), v484)); v249(v476, v100(v483), made((v488) => {return v488}, 1)); return v1(v257(list(v176("%begin"), v102(v483, v480, list(v482)), v84(v100(v483), v290(v176("v"), v176("v")))), v212((v489 ??= value(symbol("its_code"))), v484)), list())}, v101f = made(v101, 2)   // data_type
const v102 = (v490, v491, v492) => {return v84(v490, list(list(list(v389("rigid"), v491), list(v176("%constant"), v490)), v293(v492)))}, v102f = made(v102, 3)   // rigid_code
const v103 = (v493, v494) => {if (v178(v195(v493), "Π") !== false) {const v495 = v57(v11(v493)); return v103(direct(v220(v493))(v495), v257(v494, list(v496(v11(v493), v495))))} else {return (true !== false ? v19(v493, v494) : undefined)}}, v103f = made(v103, 2)   // unroll
const v104 = (v497, v498, v499, v500, v501, v502) => {const v503 = v233(v233(v186(1, v502))); ((() => {const v512 = (v178(v271(v503), 2) !== false ? v178(v195(v66(v503)), v176("block")) : false); if (v512 !== false) {return v512} else {return v187(v497, "expected c : type")}})()); const v504 = v280(v498, v186(1, v66(v503))); const v505 = v70(v499, v45(v504)); const v506 = v191(v497, v505); const v507 = v103(v506, list()); const v508 = v97(v497, v20(v507)); const v509 = (v513) => {return v514(v349(v271(v499), v513), 0)}; const v510 = v273(v271(v499), v21(v507)); (v270(v501, v49(v498, v504)) !== false ? v187(v497, v198(v182(v183(v503)), v198(" is too big for U ", v235(v501)))) : false); (v384(made((v515) => {return v180(v105(v500, v214(v515)))}, 1), v510) !== false ? v187(v497, "a constructor can't take functions from its own data type") : false); ((() => {const v516 = (v178(v195(v508), "made") !== false ? (v178(v447(v508), v500) !== false ? v178(v509(v448(v508)), v509(v21(v507))) : false) : false); if (v516 !== false) {return v516} else {return v187(v497, v198("a constructor must make its own data type, not ", v199(v508)))}})()); const v511 = v56(v183(v503)); v59(v497, v183(v503), v511, v506, v485(v506, v511, list(v271(v499), v506))); v249(v497, v99(v183(v503)), v34(v511, v271(v499), v506, v500)); return v39(v517(v511, v271(v510)), v102(v511, v505, list(v271(v499), v505)))}, v104f = made(v104, 6)   // constructor
const v105 = (v518, v519) => {if (v178(v195(v519), "Π") !== false) {return (v180(v467(v518, v224((v197 ??= value(symbol("type"))), v11(v519), 0))) !== false ? v105(v518, direct(v220(v519))(v57(v11(v519)))) : false)} else {return (true !== false ? v180(v384(direct((v520 ??= value(symbol("mentions"))))(v518), ((v178(v195(v519), "made") !== false ? v178(v447(v519), v518) : false) !== false ? v514(v448(v519), 0) : list(v224((v197 ??= value(symbol("type"))), v519, 0))))) : undefined)}}, v105f = made(v105, 2)   // positive
let v109
let v111
const v176 = direct(primitive(symbol("string->symbol")))
const v178 = direct(primitive(symbol("equal?")))
const v179 = direct(primitive(symbol("kind")))
const v180 = (v521) => {return v522(v521, false)}, v180f = made(v180, 1)   // not
const v181 = direct(primitive(symbol("null?")))
const v182 = direct(value(symbol("name")), 1)
const v183 = direct(primitive(symbol("car")))
const v186 = direct(value(symbol("at")), 2)
const v187 = direct(value(symbol("complain")), 2)
const v191 = direct(value(symbol("evaluate")), 2)
const v195 = direct(value(symbol("tag")), 1)
const v196 = direct(value(symbol("equal")), 3)
let v197
const v198 = direct(primitive(symbol("string-append")))
const v199 = direct(value(symbol("type_text")), 1)
const v203 = direct(value(symbol("how")), 3)
const v206 = direct(value(symbol("index")), 1)
const v208 = direct(primitive(symbol("+")))
const v209 = direct(value(symbol("info")), 1)
const v210 = direct(value(symbol("its_type")), 1)
const v211 = direct(value(symbol("largest")), 1)
const v212 = (v523, v524) => {if (v181(v524) !== false) {return null} else {return v263(direct(v523)(v183(v524)), v212(v523, v233(v524)))}}, v212f = made(v212, 1)   // map
const v214 = direct(value(symbol("sort")), 1)
const v215 = direct(value(symbol("worth")), 1)
const v216 = direct(value(symbol("arguments")), 1)
const v220 = direct(value(symbol("family")), 1)
const v223 = direct(value(symbol("text")), 1)
const v224 = direct(value(symbol("quote")), 3)
const v232 = direct(value(symbol("give")), 2)
const v233 = direct(primitive(symbol("cdr")))
const v235 = direct(primitive(symbol("show")))
const v236 = direct(value(symbol("fresh")), 1)
const v238 = direct(value(symbol("variable_of")), 2)
const v247 = direct(value(symbol("declare")), 3)
let v248
const v249 = direct(value(symbol("assign")), 3)
const v256 = direct(value(symbol("enter")), 1)
const v257 = (v525, v526) => {if (v181(v525) !== false) {return v526} else {return v263(v183(v525), v257(v233(v525), v526))}}, v257f = made(v257, 1)   // append
const v260 = direct(value(symbol("known")), 2)
const v262 = direct(value(symbol("put")), 3)
const v263 = direct(primitive(symbol("cons")))
const v264 = direct(primitive(symbol("eval")))
const v267 = direct(primitive(symbol("-")))
const v270 = direct(primitive(symbol("<")))
const v271 = direct(value(symbol("length")), 1)
const v272 = direct(value(symbol("symbolic")), 1)
const v273 = direct(value(symbol("drop")), 2)
const v280 = direct(value(symbol("group")), 2)
const v290 = direct(value(symbol("lambda")), 2)
const v293 = direct(value(symbol("data")), 1)
const v299 = direct(value(symbol("term")), 2)
const v308 = direct(value(symbol("fruit")), 2)
let v315
const v327 = direct(value(symbol("larger")), 2)
let v331
const v349 = direct(value(symbol("take")), 2)
let v361
let v375
const v379 = direct(value(symbol("terminates")), 2)
const v380 = direct(value(symbol("concat")), 1)
const v382 = direct(value(symbol("call_sizes")), 3)
const v383 = (v527, v528) => {if (v181(v528) !== false) {return null} else {if (direct(v527)(v183(v528)) !== false) {return v263(v183(v528), v383(v527, v233(v528)))} else {if (true !== false) {return v383(v527, v233(v528))} else {return undefined}}}}, v383f = made(v383, 1)   // filter
const v384 = (v529, v530) => {if (v181(v530) !== false) {return false} else {return ((v531) => v531 !== false ? v531 : v384(v529, v233(v530)))(direct(v529)(v183(v530)))}}, v384f = made(v384, 1)   // any
const v387 = direct(value(symbol("covers")), 1)
let v388
const v389 = direct(value(symbol("builtin")), 1)
let v390
const v401 = direct(value(symbol("expression")), 2)
let v403
const v406 = direct(value(symbol("whole")), 1)
const v408 = direct(value(symbol("inner")), 1)
const v409 = direct(value(symbol("view")), 1)
const v431 = direct(value(symbol("argument_tree")), 2)
let v432
const v447 = direct(value(symbol("atom")), 1)
const v448 = direct(value(symbol("operands")), 1)
let v449
const v451 = direct(value(symbol("call")), 3)
let v452
const v453 = direct(value(symbol("constructor_shape")), 5)
const v466 = direct(value(symbol("unstuck")), 1)
const v467 = direct(value(symbol("mentions")), 2)
const v485 = direct(value(symbol("rigid")), 3)
let v486
let v487
let v489
const v496 = direct(value(symbol("argument")), 2)
const v514 = direct(value(symbol("codes")), 2)
const v517 = direct(value(symbol("alternative")), 2)
let v520
const v522 = direct(primitive(symbol("eq?")))
return {"positive": v105f, "constructor": v104f, "unroll": v103f, "rigid_code": v102f, "data_type": v101f, "view_of": v100f, "facts_of": v99f, "siblings_of": v98f, "what_makes": v97f, "solve_one": v96f, "solve": v95f, "applied": v94f, "instance": v93f, "constructed": v92f, "no_pattern": v91f, "pattern": v90f, "after": v89f, "patterns": v88f, "pattern_code": v87f, "one_case": v86f, "by_cases": v85f, "defined": v84f, "finish": v83f, "cut": v82f, "split_line": v81f, "definition": v80f, "number": v79f, "call_function": v78f, "application": v77f, "function": v76f, "abstraction": v75f, "product": v74f, "universe": v73f, "under_binders": v72f, "reading": v71f, "products": v70f, "lambdas": v69f, "named": v68f, "telescope": v67f, "last": v66f, "prefixed": v65f, "words": v64f, "locals": v63f, "coded": v62f, "assume": v61f, "symbol_of": v60f, "introduce": v59f, "constant": v58f, "someone": v57f, "unique": v56f, "infer": v55f, "as_value": v54f, "as_code": v53f, "shown": v52f, "level_in": v51f, "level_of": v50f, "level": v49f, "must_be": v48f, "expect": v47f, "value": v46f, "code": v45f, "type_of": v44f, "is_typed": v43f, "typed": v42f, "its_code": v41f, "sibling": v40f, "declared": v39f, "owner": v38f, "signature": v37f, "parameters": v36f, "maker": v35f, "facts": v34f, "left": v33f, "read_patterns": v32f, "respect": v31f, "tree": v30f, "variables": v29f, "shape": v28f, "read_pattern": v27f, "trees": v26f, "clause": v25f, "shapes": v24f, "body": v23f, "case": v22f, "inputs": v21f, "end": v20f, "unrolled": v19f, "equals": v18f, "before": v17f, "halves": v16f, "remaining": v15f, "binders": v14f, "opened": v13f, "rank": v12f, "domain": v11f, "binder": v10f, "its_sort": v9f, "local": v8f, "assumption": v7f, "own": v6f, "scope": v5f, "assumed": v4f, "unused": v3f, "result": v2f, "parsed": v1f}

