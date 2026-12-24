// f6aa050e45ccef01bd6c653a52350bad411a494b digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v104, v105) => {return list(v104, v105)}, v1f = made(v1, 2)   // parsed
const v2 = (v106) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v106)}, v2f = made(v2, 1)   // result
const v3 = (v108) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v108))}, v3f = made(v3, 1)   // unused
const v4 = (v110, v111) => {return list(v110, v111)}, v4f = made(v4, 2)   // assumed
const v5 = (v112) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v112)}, v5f = made(v5, 1)   // scope
const v6 = (v113) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v113))}, v6f = made(v6, 1)   // own
const v7 = (v114, v115, v116) => {return list(v114, v115, v116)}, v7f = made(v7, 3)   // binder
const v8 = (v117) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v117)}, v8f = made(v8, 1)   // local
const v9 = (v118) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v118))}, v9f = made(v9, 1)   // domain
const v10 = (v119) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v119)))}, v10f = made(v10, 1)   // rank
const v11 = (v120, v121, v122) => {return list(v120, v121, v122)}, v11f = made(v11, 3)   // opened
const v12 = (v123) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v123))}, v12f = made(v12, 1)   // binders
const v13 = (v124) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v124)))}, v13f = made(v13, 1)   // remaining
const v14 = (v125, v126) => {return list(v125, v126)}, v14f = made(v14, 2)   // halves
const v15 = (v127) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v127)}, v15f = made(v15, 1)   // before
const v16 = (v128) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v128))}, v16f = made(v16, 1)   // equals
const v17 = (v129, v130) => {return list(v129, v130)}, v17f = made(v17, 2)   // unrolled
const v18 = (v131) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v131)}, v18f = made(v18, 1)   // end
const v19 = (v132) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v132))}, v19f = made(v19, 1)   // inputs
const v20 = (v133, v134, v135, v136) => {return list(v133, v134, v135, v136)}, v20f = made(v20, 4)   // case
const v21 = (v137) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v137)}, v21f = made(v21, 1)   // body
const v22 = (v138) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v138))}, v22f = made(v22, 1)   // shapes
const v23 = (v139) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v139)))}, v23f = made(v23, 1)   // clause
const v24 = (v140) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v140))))}, v24f = made(v24, 1)   // trees
const v25 = (v141, v142, v143, v144, v145) => {return list(v141, v142, v143, v144, v145)}, v25f = made(v25, 5)   // read_pattern
const v26 = (v146) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v146))}, v26f = made(v26, 1)   // shape
const v27 = (v147) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v147)))}, v27f = made(v27, 1)   // variables
const v28 = (v148) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v148))))}, v28f = made(v28, 1)   // tree
const v29 = (v149) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v149)))))}, v29f = made(v29, 1)   // respect
const v30 = (v150, v151, v152, v153, v154, v155) => {return list(v150, v151, v152, v153, v154, v155)}, v30f = made(v30, 6)   // read_patterns
const v31 = (v156) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v156))))))}, v31f = made(v31, 1)   // left
const v32 = (v157, v158, v159, v160) => {return list(v157, v158, v159, v160)}, v32f = made(v32, 4)   // facts
const v33 = (v161) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v161)}, v33f = made(v33, 1)   // maker
const v34 = (v162) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v162))}, v34f = made(v34, 1)   // parameters
const v35 = (v163) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v163)))}, v35f = made(v35, 1)   // signature
const v36 = (v164) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v164))))}, v36f = made(v36, 1)   // owner
const v37 = (v165, v166) => {return list(v165, v166)}, v37f = made(v37, 2)   // declared
const v38 = (v167) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v167)}, v38f = made(v38, 1)   // sibling
const v39 = (v168) => {return direct((v107 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v109 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v168))}, v39f = made(v39, 1)   // its_code
const v40 = (v169, v170) => {return list(v171("%typed"), v170, v169)}, v40f = made(v40, 2)   // typed
const v41 = (v172) => {return (v173(v174(v172), "list") !== false ? (v175(v176(v172)) !== false ? v173(v177(v178(v172)), "%typed") : false) : false)}, v41f = made(v41, 1)   // is_typed
const v42 = (v179, v180) => {if (v41(v180) !== false) {return v181(1, v180)} else {return v182(v179, "untyped expression")}}, v42f = made(v42, 2)   // type_of
const v43 = (v183) => {return v181(2, v183)}, v43f = made(v43, 1)   // code
const v44 = (v184, v185) => {return v186(v184, v43(v185))}, v44f = made(v44, 2)   // value
const v45 = (v187, v188, v189) => {if (v173(v190(v42(v187, v189)), "hole") !== false) {return direct(direct(v181(1, v42(v187, v189)))(v187))(v188)} else {if (v191((v192 ??= value(symbol("type"))), v188, v42(v187, v189)) !== false) {return v189} else {return (true !== false ? v182(v187, v193("expected ", v193(v194(v188), v193(", got ", v194(v42(v187, v189)))))) : undefined)}}}, v45f = made(v45, 3)   // expect
const v46 = (v195, v196, v197) => {if (v173(v190(v197), v196) !== false) {return v197} else {return v182(v195, v193("not ", v193(v198(v196, "wrong", "a type"), v193(": this has type ", v194(v197)))))}}, v46f = made(v46, 3)   // must_be
const v47 = (v199, v200) => {return v201(v46(v199, "U", v42(v199, v200)))}, v47f = made(v47, 2)   // level
const v48 = (v202) => {if (v173(v190(v202), "U") !== false) {return v203(v201(v202), 1)} else {if (v173(v190(v202), "made") !== false) {return v178(v204(v202))} else {if (v173(v190(v202), "stuck") !== false) {return v201(v205(v202))} else {return (true !== false ? v206(v207(made((v208) => {return v49(v209(v208), v210(v208))}, 1), v211(v202))) : undefined)}}}}, v48f = made(v48, 1)   // level_of
const v49 = (v212, v213) => {if (v173(v190(v212), "U") !== false) {return v48(v213)} else {if (v173(v190(v212), "Π") !== false) {const v214 = v55(v9(v212)); return v49(direct(v215(v212))(v214), direct(v213)(v214))} else {return (true !== false ? 0 : undefined)}}}, v49f = made(v49, 2)   // level_in
const v50 = (v216, v217) => {if (v41(v217) !== false) {return v193(v218(v219(v181(1, v217), v44(v216, v217), 0)), v193(" : ", v194(v181(1, v217))))} else {return v217}}, v50f = made(v50, 2)   // shown
const v51 = (v220, v221, v222) => {const v223 = v224(v222); v52(v220, v221, v222, v223); return v226(v221, v223)}, v51f = made(v51, 3)   // seen
const v52 = (v227, v228, v229, v230) => {if ((v173(v174(v228), "symbol") !== false ? (v231(v228, v229) !== false ? v41(v226(v228, v229)) : false) : false) !== false) {return v232(v230, v228, direct(v227)(v226(v228, v229)))} else {if (v173(v174(v228), "list") !== false) {return v207(made((v233) => {return v52(v227, v233, v229, v230)}, 1), v228)} else {return (true !== false ? false : undefined)}}}, v52f = made(v52, 4)   // look
const v53 = (v234, v235, v236, v237) => {if (v173(v236, "") !== false) {return direct(v237)(v42(v234, v235))} else {return v238(v237, v239(v46(v234, v236, v42(v234, v235))))}}, v53f = made(v53, 4)   // infer
const v54 = (v240) => {return v171(v193(v177(v240), v193("%", v241(v242(0)))))}, v54f = made(v54, 1)   // unique
const v55 = (v243) => {return v244(v243, v54(v171("y")))}, v55f = made(v55, 1)   // someone
const v56 = (v245, v246, v247) => {return v1(v245, v247)}, v56f = made(v56, 3)   // constant
const v57 = (v248, v249, v250, v251, v252) => {v253(v248, v249, direct((v254 ??= value(symbol("constant"))))(v40(v250, v251))); v255(v248, v58(v249), v250); return v255(v248, v250, v252)}, v57f = made(v57, 5)   // introduce
const v58 = (v256) => {return v171(v193(v177(v256), "%is"))}, v58f = made(v58, 1)   // symbol_of
const v59 = (v257, v258, v259) => {const v260 = v262(v257); const v261 = v54(v258); v57(v260, v258, v261, v259, v244(v259, v261)); v255(v260, v171("%locals"), v263(v61(v257), list(list(v261, v259)))); return v4(v260, v261)}, v59f = made(v59, 3)   // assume
const v60 = (v264, v265) => {if (v266(v264, v171("%codes")) !== false) {const v267 = v186(v264, v171("%codes")); return v232(v267, v171("codes"), v268(v265, v226(v171("codes"), v267)))} else {return v265}}, v60f = made(v60, 2)   // coded
const v61 = (v269) => {if (v266(v269, v171("%locals")) !== false) {return v186(v269, v171("%locals"))} else {return list()}}, v61f = made(v61, 1)   // locals
const v62 = (v270) => {if (v173(v174(v270), "list") !== false) {return v63(v239(v239(v181(1, v270))))} else {if (v173(v174(v270), "number") !== false) {if (v173(v270, 0) !== false) {return list(v171("zero"))} else {return list(v171("suc"), v271(v270, 1))}} else {return (true !== false ? list(v270) : undefined)}}}, v62f = made(v62, 1)   // words
const v63 = (v272) => {if (((() => {const v273 = v274(v275(v272), 3); if (v273 !== false) {return v273} else {return v175((v173(v174(v181(1, v272)), "symbol") !== false ? v276(v177(v181(1, v272))) : false))}})()) !== false) {return v272} else {return (true !== false ? list(v181(1, v272), v178(v272), (v173(v275(v272), 3) !== false ? v181(2, v272) : list(v171("parens"), v263(list(v171("group"), 0), v277(2, v272))))) : undefined)}}, v63f = made(v63, 1)   // prefixed
const v64 = (v278) => {if (v176(v239(v278)) !== false) {return v178(v278)} else {return v64(v239(v278))}}, v64f = made(v64, 1)   // last
const v65 = (v279, v280, v281) => {if (((() => {const v282 = v176(v280); if (v282 !== false) {return v282} else {return v175(v173(v190(v64(v62(v178(v280)))), v171("block")))}})()) !== false) {return v11(v279, v281, v280)} else {const v283 = v284(v279, v181(1, v64(v62(v178(v280))))); const v285 = v66(v279, v62(v178(v280)), v283, v47(v279, v283), v281); return v65(v5(v285), v239(v280), v12(v285))}}, v65f = made(v65, 3)   // telescope
const v66 = (v286, v287, v288, v289, v290) => {if (v176(v239(v287)) !== false) {return list(v286, v290)} else {return (true !== false ? ((() => {const v291 = v59(v286, v178(v287), v44(v286, v288)); return v66(v5(v291), v239(v287), v288, v289, v263(v290, list(v7(v6(v291), v43(v288), v289))))})()) : undefined)}}, v66f = made(v66, 5)   // named
const v67 = (v292, v293) => {if (v176(v292) !== false) {return v293} else {return v294(v8(v178(v292)), v67(v239(v292), v293))}}, v67f = made(v67, 2)   // lambdas
const v68 = (v295, v296) => {if (v176(v295) !== false) {return v296} else {return v297(list("Π", v9(v178(v295)), v294(v8(v178(v295)), v68(v239(v295), v296))))}}, v68f = made(v68, 2)   // products
const v69 = (v298, v299, v300, v301) => {if (v173(v298, 0) !== false) {return v1(direct(v299)(v300), v301)} else {const v302 = v303(v300, v301); return v69(v271(v298, 1), made((v304) => {return direct(direct(v299)(v300))(v2(v302))}, 1), v300, v3(v302))}}, v69f = made(v69, 4)   // reading
const v70 = (v305, v306, v307) => {const v308 = v65(v306, v307, list()); if (((() => {const v309 = v176(v12(v308)); if (v309 !== false) {return v309} else {return ((() => {const v310 = v176(v13(v308)); if (v310 !== false) {return v310} else {return v175(v173(v177(v178(v13(v308))), "→"))}})())}})()) !== false) {return v182(v306, "expected (x : A) →")} else {const v311 = v312(v5(v308), v239(v13(v308))); return v1(direct(direct(direct(direct(v305)(v306))(v5(v308)))(v12(v308)))(v2(v311)), v3(v311))}}, v70f = made(v70, 3)   // under_binders
const v71 = (v313, v314) => {return v1(v40(v297(list("U", v178(v314))), list("U", v203(v178(v314), 1))), v239(v314))}, v71f = made(v71, 2)   // universe
const v72 = (v315, v316, v317, v318) => {return v40(v68(v317, v43(v318)), list("U", v206(v268(v47(v316, v318), v207((v319 ??= value(symbol("rank"))), v317)))))}, v72f = made(v72, 4)   // product
const v73 = (v320, v321, v322, v323) => {return v40(v67(v322, v43(v323)), v186(v320, v68(v322, v219((v192 ??= value(symbol("type"))), v42(v321, v323), 0))))}, v73f = made(v73, 4)   // abstraction
let v329; const v74 = (...a) => (v329 ??= direct(value(symbol("function")), 3))(...a)   // function
const v75 = (v330, v331, v332) => {return direct(direct(direct(v198(v190(v42(v330, v331)), "apply", (v333 ??= value(symbol("call_function")))))(v330))(v331))(v332)}, v75f = made(v75, 3)   // application
let v340; const v76 = (...a) => (v340 ??= direct(value(symbol("call_function")), 3))(...a)   // call_function
const v77 = (v341, v342) => {if (v175(v173(v174(v342), "number")) !== false) {return v182(v341, "only numbers can be written here")} else {if (v173(v342, 0) !== false) {return v2(v303(v341, list(v171("zero"))))} else {return (true !== false ? v75(v341, v2(v303(v341, list(v171("suc")))), v77(v341, v271(v342, 1))) : undefined)}}}, v77f = made(v77, 2)   // number
const v78 = (v343, v344) => {const v345 = v79(v239(v64(v344))); const v346 = v312(v343, v239(v239(v178(v345)))); v47(v343, v2(v346)); const v347 = v44(v343, v2(v346)); if (v175(v176(v3(v346))) !== false) {return v83(v343, v178(v344), v43(v2(v346)), v347, v239(v178(v3(v346))))} else {if (v173(v275(v345), 2) !== false) {return v81(v343, v178(v344), v54(v178(v344)), v347, v43(v45(v343, v347, v284(v343, v181(1, v345)))))} else {return v182(v343, "expected def x : A = a")}}}, v78f = made(v78, 2)   // definition
const v79 = (v348) => {if ((v176(v239(v348)) !== false ? v175(v176(v16(v80(v178(v348))))) : false) !== false) {return list(v15(v80(v178(v348))), v263(v349(2, v178(v348)), v239(v16(v80(v178(v348))))))} else {return (true !== false ? v348 : undefined)}}, v79f = made(v79, 1)   // split_line
const v80 = (v350) => {if (((() => {const v351 = v176(v350); if (v351 !== false) {return v351} else {return v173(v177(v178(v350)), "=")}})()) !== false) {return v14(list(), v350)} else {return (true !== false ? ((() => {const v352 = v80(v239(v350)); return v14(v268(v178(v350), v15(v352)), v16(v352))})()) : undefined)}}, v80f = made(v80, 1)   // cut
const v81 = (v353, v354, v355, v356, v357) => {v57(v353, v354, v355, v356, v186(v353, v357)); return v1(v82(v355, v357), list())}, v81f = made(v81, 5)   // finish
const v82 = (v358, v359) => {v232((v361 ??= value(symbol("program"))), v358, v359); return list(v171("%define"), v358, v359)}, v82f = made(v82, 2)   // defined
const v83 = (v362, v363, v364, v365, v366) => {const v367 = v54(v363); const v368 = v262(v362); v57(v368, v363, v367, v365, v244(v365, v367)); const v369 = v207(direct(direct((v375 ??= value(symbol("one_case"))))(v368))(v364), v366); const v370 = (v376) => {return v175(v173(v174(v21(v376)), "function"))}; const v371 = v275(v24(v178(v369))); const v372 = (v377) => {return ((() => {const v378 = v379(v371, v380(v207(made((v381) => {return v382(v367, v24(v381), v21(v381))}, 1), v377))); if (v378 !== false) {return v378} else {return v182(v362, v193(v177(v363), " might not terminate"))}})())}; const v373 = v383(made(v370, 1), v369); (v384(made((v385) => {return v175(v173(v275(v24(v385)), v371))}, 1), v369) !== false ? v182(v362, "every case needs the same number of patterns") : false); ((() => {const v386 = v387(v207((v388 ??= value(symbol("shapes"))), v369)); if (v386 !== false) {return v386} else {return v182(v362, v193(v177(v363), " doesn't cover every case"))}})()); v372(v373); const v374 = list(list(list(list(list(v389("clauses"), list(v171("%constant"), v367)), v371), v297(v207((v390 ??= value(symbol("clause"))), v373))), v297(list())), v364); v255(v368, v367, v186(v362, v374)); v255(v362, v367, v186(v362, v374)); v372(v263(v373, v207(made((v391) => {return v20(direct(v21(v391))(v186(v362, v367)), v22(v391), list(), v24(v391))}, 1), v383(made((v392) => {return v175(v370(v392))}, 1), v369)))); return v81(v362, v363, v367, v365, v374)}, v83f = made(v83, 5)   // by_cases
const v84 = (v393, v394, v395) => {const v396 = v80(v239(v239(v181(1, v395)))); (v176(v16(v396)) !== false ? v182(v393, "a case needs an =") : false); const v397 = v86(v393, v394, v15(v396), list(), list(), list()); const v398 = v5(v397); const v399 = (v400) => {return v43(v45(v398, v400, v401(v398, v239(v16(v396)))))}; if (v176(v29(v397)) !== false) {const v402 = v399(v186(v398, v31(v397))); return v20(v402, v22(v397), v297(list(v297(v207((v403 ??= value(symbol("pattern_code"))), v22(v397))), v67(v27(v397), v402))), v24(v397))} else {return v20(made((v404) => {return v399(direct(v29(v397))(v238(v404, v207(made((v405) => {return v186(v398, v406(v405))}, 1), v349(v271(v275(v24(v397)), 1), v24(v397))))))}, 1), v22(v397), list(), v24(v397))}}, v84f = made(v84, 3)   // one_case
const v85 = (v407) => {if (v173(v407, "x") !== false) {return v407} else {if (v173(v33(v407), "other") !== false) {return v181(1, v407)} else {return v297(list(list(v171("%constant"), v33(v407)), v34(v407), v297(v207((v403 ??= value(symbol("pattern_code"))), v408(v407))), v409(v407)))}}}, v85f = made(v85, 1)   // pattern_code
const v86 = (v410, v411, v412, v413, v414, v415) => {if (v176(v412) !== false) {return v30(v410, v414, v415, v413, list(), v411)} else {if (v175(v173(v190(v186(v410, v411)), "Π")) !== false) {return v182(v410, v193("too many patterns for ", v194(v186(v410, v411))))} else {return (true !== false ? v87(v410, v411, v412, v413, v414, v415, v88(v410, v9(v186(v410, v411)), v178(v412))) : undefined)}}}, v86f = made(v86, 6)   // patterns
const v87 = (v416, v417, v418, v419, v420, v421, v422) => {const v423 = v5(v422); const v424 = v215(v186(v423, v417)); const v425 = (v426) => {return v86(v423, v426, v239(v418), v263(v419, list(v28(v422))), v263(v420, list(v26(v422))), v263(v421, v27(v422)))}; if (v176(v29(v422)) !== false) {return v425(v219((v192 ??= value(symbol("type"))), direct(v424)(v186(v423, v406(v28(v422)))), 0))} else {if (v176(v239(v418)) !== false) {return v30(v423, v263(v420, list(v26(v422))), v421, v263(v419, list(v28(v422))), direct(v29(v422))(v424), v417)} else {return v182(v416, "a case for a constructor to respect must have it as the last pattern")}}}, v87f = made(v87, 7)   // after
const v88 = (v427, v428, v429) => {if ((v173(v174(v178(v62(v429))), "symbol") !== false ? v266(v427, v97(v178(v62(v429)))) : false) !== false) {return v90(v427, v428, v186(v427, v97(v178(v62(v429)))), v239(v62(v429)))} else {if (v173(v174(v429), "symbol") !== false) {const v430 = v59(v427, v429, v428); return v25(v5(v430), "x", list(list(v6(v430))), v431(v6(v430), list()), list())} else {return (true !== false ? direct(direct(direct(v198(v190(v428), "pattern", (v432 ??= value(symbol("no_pattern")))))(v427))(v428))(v429) : undefined)}}}, v88f = made(v88, 3)   // pattern
const v89 = (v433, v434, v435) => {return v182(v433, v193("not a pattern for ", v194(v434)))}, v89f = made(v89, 3)   // no_pattern
const v90 = (v436, v437, v438, v439) => {((() => {const v446 = (v173(v190(v437), "made") !== false ? v173(v447(v437), v36(v438)) : false); if (v446 !== false) {return v446} else {return v182(v436, v193("not a pattern for ", v194(v437)))}})()); const v440 = v349(v34(v438), v448(v437)); const v441 = v86(v436, v219((v192 ??= value(symbol("type"))), v91(v35(v438), v207((v449 ??= value(symbol("worth"))), v440)), 0), v439, list(), list(), list()); const v442 = v5(v441); ((() => {const v450 = v176(v29(v441)); if (v450 !== false) {return v450} else {return v182(v436, "a case for a constructor to respect can't be inside another pattern")}})()); const v443 = v186(v442, v31(v441)); (v173(v190(v443), "Π") !== false ? v182(v436, "this constructor needs more patterns") : false); v93(v442, v448(v437), v448(v95(v436, v443))); const v444 = v92(v451(v33(v438), v440, 0), v207((v452 ??= value(symbol("whole"))), v24(v441))); const v445 = v453(v33(v438), v34(v438), v22(v441), v98(v36(v438)), v186(v436, v96(v36(v438)))); return v25(v442, v445, v27(v441), v431(v444, v24(v441)), direct(v198(v190(v443), "respects", made((v454) => {return list()}, 1)))(v443))}, v90f = made(v90, 4)   // constructed
const v91 = (v455, v456) => {if (v176(v456) !== false) {return v455} else {return v91(direct(v215(v455))(v178(v456)), v239(v456))}}, v91f = made(v91, 2)   // instance
const v92 = (v457, v458) => {if (v176(v458) !== false) {return v457} else {return v92(list(v457, v178(v458)), v239(v458))}}, v92f = made(v92, 2)   // applied
const v93 = (v459, v460, v461) => {if (v176(v460) !== false) {return true} else {return (v94(v459, v209(v178(v460)), v210(v178(v460)), v210(v178(v461))) !== false ? v93(v459, v239(v460), v239(v461)) : false)}}, v93f = made(v93, 3)   // solve
const v94 = (v462, v463, v464, v465) => {if (v191(v463, v464, v465) !== false) {return true} else {if ((v173(v190(v464), "stuck") !== false ? (v173(v174(direct(v466(v464))(0)), "symbol") !== false ? v175(v467(direct(v466(v464))(0), v219(v463, v465, 0))) : false) : false) !== false) {v255(v462, direct(v466(v464))(0), v465); return true} else {return (true !== false ? v182(v462, v193("this pattern is for ", v193(v218(v219(v463, v465, 0)), v193(", not ", v218(v219(v463, v464, 0)))))) : undefined)}}}, v94f = made(v94, 4)   // solve_one
const v95 = (v469, v470) => {return direct(direct(v198(v190(v470), "makes", made((v471, v472) => {return v472}, 2)))(v469))(v470)}, v95f = made(v95, 2)   // what_makes
const v96 = (v473) => {return v171(v193(v177(v473), "%all"))}, v96f = made(v96, 1)   // siblings_of
const v97 = (v474) => {return v171(v193(v177(v474), "%con"))}, v97f = made(v97, 1)   // facts_of
const v98 = (v475) => {return v171(v193(v177(v475), "%view"))}, v98f = made(v98, 1)   // view_of
const v99 = (v476, v477) => {const v478 = v65(v476, v239(v477), list()); (v176(v13(v478)) !== false ? v182(v476, "expected data D:") : false); const v479 = v312(v5(v478), v239(v239(v181(1, v178(v13(v478)))))); v47(v5(v478), v2(v479)); const v480 = v68(v12(v478), v43(v2(v479))); const v481 = v186(v476, v480); const v482 = v201(v46(v476, "U", v18(v101(v481, list())))); const v483 = v54(v178(v477)); v57(v476, v178(v477), v483, v481, v485(v481, v483, list(v482))); const v484 = v207(direct(direct(direct(direct(direct((v486 ??= value(symbol("constructor"))))(v476))(v5(v478)))(v12(v478)))(v483))(v482), (v176(v3(v479)) !== false ? list() : v239(v178(v3(v479))))); v255(v476, v96(v483), v207((v487 ??= value(symbol("sibling"))), v484)); v255(v476, v98(v483), made((v488) => {return v488}, 1)); return v1(v263(list(v171("%begin"), v100(v483, v480, list(v482)), v82(v98(v483), v294(v171("v"), v171("v")))), v207((v489 ??= value(symbol("its_code"))), v484)), list())}, v99f = made(v99, 2)   // data_type
const v100 = (v490, v491, v492) => {return v82(v490, list(list(list(v389("rigid"), v491), list(v171("%constant"), v490)), v297(v492)))}, v100f = made(v100, 3)   // rigid_code
const v101 = (v493, v494) => {if (v173(v190(v493), "Π") !== false) {const v495 = v55(v9(v493)); return v101(direct(v215(v493))(v495), v263(v494, list(v496(v9(v493), v495))))} else {return (true !== false ? v17(v493, v494) : undefined)}}, v101f = made(v101, 2)   // unroll
const v102 = (v497, v498, v499, v500, v501, v502) => {const v503 = v239(v239(v181(1, v502))); ((() => {const v512 = (v173(v275(v503), 2) !== false ? v173(v190(v64(v503)), v171("block")) : false); if (v512 !== false) {return v512} else {return v182(v497, "expected c : type")}})()); const v504 = v284(v498, v181(1, v64(v503))); const v505 = v68(v499, v43(v504)); const v506 = v186(v497, v505); const v507 = v101(v506, list()); const v508 = v95(v497, v18(v507)); const v509 = (v513) => {return v514(v349(v275(v499), v513), 0)}; const v510 = v277(v275(v499), v19(v507)); (v274(v501, v47(v498, v504)) !== false ? v182(v497, v193(v177(v178(v503)), v193(" is too big for U ", v241(v501)))) : false); (v384(made((v515) => {return v175(v103(v500, v209(v515)))}, 1), v510) !== false ? v182(v497, "a constructor can't take functions from its own data type") : false); ((() => {const v516 = (v173(v190(v508), "made") !== false ? (v173(v447(v508), v500) !== false ? v173(v509(v448(v508)), v509(v19(v507))) : false) : false); if (v516 !== false) {return v516} else {return v182(v497, v193("a constructor must make its own data type, not ", v194(v508)))}})()); const v511 = v54(v178(v503)); v57(v497, v178(v503), v511, v506, v485(v506, v511, list(v275(v499), v506))); v255(v497, v97(v178(v503)), v32(v511, v275(v499), v506, v500)); return v37(v517(v511, v275(v510)), v100(v511, v505, list(v275(v499), v505)))}, v102f = made(v102, 6)   // constructor
const v103 = (v518, v519) => {if (v173(v190(v519), "Π") !== false) {return (v175(v467(v518, v219((v192 ??= value(symbol("type"))), v9(v519), 0))) !== false ? v103(v518, direct(v215(v519))(v55(v9(v519)))) : false)} else {return (true !== false ? v175(v384(direct((v520 ??= value(symbol("mentions"))))(v518), ((v173(v190(v519), "made") !== false ? v173(v447(v519), v518) : false) !== false ? v514(v448(v519), 0) : list(v219((v192 ??= value(symbol("type"))), v519, 0))))) : undefined)}}, v103f = made(v103, 2)   // positive
let v107
let v109
const v171 = direct(primitive(symbol("string->symbol")))
const v173 = direct(primitive(symbol("equal?")))
const v174 = direct(primitive(symbol("kind")))
const v175 = (v521) => {return v522(v521, false)}, v175f = made(v175, 1)   // not
const v176 = direct(primitive(symbol("null?")))
const v177 = direct(value(symbol("name")), 1)
const v178 = direct(primitive(symbol("car")))
const v181 = direct(value(symbol("at")), 2)
const v182 = direct(value(symbol("complain")), 2)
const v186 = direct(value(symbol("evaluate")), 2)
const v190 = direct(value(symbol("tag")), 1)
const v191 = direct(value(symbol("equal")), 3)
let v192
const v193 = direct(primitive(symbol("string-append")))
const v194 = direct(value(symbol("type_text")), 1)
const v198 = direct(value(symbol("how")), 3)
const v201 = direct(value(symbol("index")), 1)
const v203 = direct(primitive(symbol("+")))
const v204 = direct(value(symbol("info")), 1)
const v205 = direct(value(symbol("its_type")), 1)
const v206 = direct(value(symbol("largest")), 1)
const v207 = (v523, v524) => {if (v176(v524) !== false) {return null} else {return v268(direct(v523)(v178(v524)), v207(v523, v239(v524)))}}, v207f = made(v207, 1)   // map
const v209 = direct(value(symbol("sort")), 1)
const v210 = direct(value(symbol("worth")), 1)
const v211 = direct(value(symbol("arguments")), 1)
const v215 = direct(value(symbol("family")), 1)
const v218 = direct(value(symbol("text")), 1)
const v219 = direct(value(symbol("quote")), 3)
const v224 = direct(primitive(symbol("extend")))
const v226 = direct(primitive(symbol("eval")))
const v231 = direct(primitive(symbol("bound?")))
const v232 = direct(value(symbol("put")), 3)
const v238 = direct(value(symbol("give")), 2)
const v239 = direct(primitive(symbol("cdr")))
const v241 = direct(primitive(symbol("show")))
const v242 = direct(value(symbol("fresh")), 1)
const v244 = direct(value(symbol("variable_of")), 2)
const v253 = direct(value(symbol("declare")), 3)
let v254
const v255 = direct(value(symbol("assign")), 3)
const v262 = direct(value(symbol("enter")), 1)
const v263 = (v525, v526) => {if (v176(v525) !== false) {return v526} else {return v268(v178(v525), v263(v239(v525), v526))}}, v263f = made(v263, 1)   // append
const v266 = direct(value(symbol("known")), 2)
const v268 = direct(primitive(symbol("cons")))
const v271 = direct(primitive(symbol("-")))
const v274 = direct(primitive(symbol("<")))
const v275 = direct(value(symbol("length")), 1)
const v276 = direct(value(symbol("symbolic")), 1)
const v277 = direct(value(symbol("drop")), 2)
const v284 = direct(value(symbol("group")), 2)
const v294 = direct(value(symbol("lambda")), 2)
const v297 = direct(value(symbol("data")), 1)
const v303 = direct(value(symbol("term")), 2)
const v312 = direct(value(symbol("fruit")), 2)
let v319
let v333
const v349 = direct(value(symbol("take")), 2)
let v361
let v375
const v379 = direct(value(symbol("terminates")), 2)
const v380 = direct(value(symbol("concat")), 1)
const v382 = direct(value(symbol("call_sizes")), 3)
const v383 = (v527, v528) => {if (v176(v528) !== false) {return null} else {if (direct(v527)(v178(v528)) !== false) {return v268(v178(v528), v383(v527, v239(v528)))} else {if (true !== false) {return v383(v527, v239(v528))} else {return undefined}}}}, v383f = made(v383, 1)   // filter
const v384 = (v529, v530) => {if (v176(v530) !== false) {return false} else {return ((v531) => v531 !== false ? v531 : v384(v529, v239(v530)))(direct(v529)(v178(v530)))}}, v384f = made(v384, 1)   // any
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
return {"positive": v103f, "constructor": v102f, "unroll": v101f, "rigid_code": v100f, "data_type": v99f, "view_of": v98f, "facts_of": v97f, "siblings_of": v96f, "what_makes": v95f, "solve_one": v94f, "solve": v93f, "applied": v92f, "instance": v91f, "constructed": v90f, "no_pattern": v89f, "pattern": v88f, "after": v87f, "patterns": v86f, "pattern_code": v85f, "one_case": v84f, "by_cases": v83f, "defined": v82f, "finish": v81f, "cut": v80f, "split_line": v79f, "definition": v78f, "number": v77f, "application": v75f, "abstraction": v73f, "product": v72f, "universe": v71f, "under_binders": v70f, "reading": v69f, "products": v68f, "lambdas": v67f, "named": v66f, "telescope": v65f, "last": v64f, "prefixed": v63f, "words": v62f, "locals": v61f, "coded": v60f, "assume": v59f, "symbol_of": v58f, "introduce": v57f, "constant": v56f, "someone": v55f, "unique": v54f, "infer": v53f, "look": v52f, "seen": v51f, "shown": v50f, "level_in": v49f, "level_of": v48f, "level": v47f, "must_be": v46f, "expect": v45f, "value": v44f, "code": v43f, "type_of": v42f, "is_typed": v41f, "typed": v40f, "its_code": v39f, "sibling": v38f, "declared": v37f, "owner": v36f, "signature": v35f, "parameters": v34f, "maker": v33f, "facts": v32f, "left": v31f, "read_patterns": v30f, "respect": v29f, "tree": v28f, "variables": v27f, "shape": v26f, "read_pattern": v25f, "trees": v24f, "clause": v23f, "shapes": v22f, "body": v21f, "case": v20f, "inputs": v19f, "end": v18f, "unrolled": v17f, "equals": v16f, "before": v15f, "halves": v14f, "remaining": v13f, "binders": v12f, "opened": v11f, "rank": v10f, "domain": v9f, "local": v8f, "binder": v7f, "own": v6f, "scope": v5f, "assumed": v4f, "unused": v3f, "result": v2f, "parsed": v1f}

