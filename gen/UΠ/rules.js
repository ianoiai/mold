// 8b8e0071439e04b8c62dfb64a0b5341ade2a527f digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v110, v111) => {return list(v110, v111)}, v1f = made(v1, 2)   // parsed
const v2 = (v112) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v112)}, v2f = made(v2, 1)   // result
const v3 = (v114) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v114))}, v3f = made(v3, 1)   // unused
const v4 = (v116, v117) => {return list(v116, v117)}, v4f = made(v4, 2)   // assumed
const v5 = (v118) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v118)}, v5f = made(v5, 1)   // scope
const v6 = (v119) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v119))}, v6f = made(v6, 1)   // own
const v7 = (v120, v121) => {return list(v120, v121)}, v7f = made(v7, 2)   // assumption
const v8 = (v122) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v122)}, v8f = made(v8, 1)   // local
const v9 = (v123) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v123))}, v9f = made(v9, 1)   // its_sort
const v10 = (v124, v125, v126) => {return list(v124, v125, v126)}, v10f = made(v10, 3)   // binder
const v11 = (v127) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v127))}, v11f = made(v11, 1)   // domain
const v12 = (v128) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v128)))}, v12f = made(v12, 1)   // rank
const v13 = (v129, v130, v131) => {return list(v129, v130, v131)}, v13f = made(v13, 3)   // opened
const v14 = (v132) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v132))}, v14f = made(v14, 1)   // binders
const v15 = (v133) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v133)))}, v15f = made(v15, 1)   // remaining
const v16 = (v134, v135) => {return list(v134, v135)}, v16f = made(v16, 2)   // halves
const v17 = (v136) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v136)}, v17f = made(v17, 1)   // before
const v18 = (v137) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v137))}, v18f = made(v18, 1)   // equals
const v19 = (v138, v139) => {return list(v138, v139)}, v19f = made(v19, 2)   // unrolled
const v20 = (v140) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v140)}, v20f = made(v20, 1)   // end
const v21 = (v141) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v141))}, v21f = made(v21, 1)   // inputs
const v22 = (v142, v143, v144, v145) => {return list(v142, v143, v144, v145)}, v22f = made(v22, 4)   // case
const v23 = (v146) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v146)}, v23f = made(v23, 1)   // body
const v24 = (v147) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v147))}, v24f = made(v24, 1)   // shapes
const v25 = (v148) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v148)))}, v25f = made(v25, 1)   // clause
const v26 = (v149) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v149))))}, v26f = made(v26, 1)   // trees
const v27 = (v150, v151, v152, v153, v154) => {return list(v150, v151, v152, v153, v154)}, v27f = made(v27, 5)   // read_pattern
const v28 = (v155) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v155))}, v28f = made(v28, 1)   // shape
const v29 = (v156) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v156)))}, v29f = made(v29, 1)   // variables
const v30 = (v157) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v157))))}, v30f = made(v30, 1)   // tree
const v31 = (v158) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v158)))))}, v31f = made(v31, 1)   // respect
const v32 = (v159, v160, v161, v162, v163, v164) => {return list(v159, v160, v161, v162, v163, v164)}, v32f = made(v32, 6)   // read_patterns
const v33 = (v165) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v165))))))}, v33f = made(v33, 1)   // left
const v34 = (v166, v167, v168, v169) => {return list(v166, v167, v168, v169)}, v34f = made(v34, 4)   // facts
const v35 = (v170) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v170)}, v35f = made(v35, 1)   // maker
const v36 = (v171) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v171))}, v36f = made(v36, 1)   // parameters
const v37 = (v172) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v172)))}, v37f = made(v37, 1)   // signature
const v38 = (v173) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v173))))}, v38f = made(v38, 1)   // owner
const v39 = (v174, v175) => {return list(v174, v175)}, v39f = made(v39, 2)   // declared
const v40 = (v176) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v176)}, v40f = made(v40, 1)   // sibling
const v41 = (v177) => {return direct((v113 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v115 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v177))}, v41f = made(v41, 1)   // its_code
const v42 = (v178, v179) => {return list(v180("%typed"), v179, v178)}, v42f = made(v42, 2)   // typed
const v43 = (v181) => {return (v182(v183(v181), "list") !== false ? (v184(v185(v181)) !== false ? v182(v186(v187(v181)), "%typed") : false) : false)}, v43f = made(v43, 1)   // is_typed
const v44 = (v188, v189) => {if (v43(v189) !== false) {return v190(1, v189)} else {return v191(v188, "untyped expression")}}, v44f = made(v44, 2)   // type_of
const v45 = (v192) => {return v190(2, v192)}, v45f = made(v45, 1)   // code
const v46 = (v193, v194) => {if (v182(v195(v194), 4) !== false) {return direct(v190(3, v194))(v193)} else {return v196(v193, v45(v194))}}, v46f = made(v46, 2)   // value
const v47 = (v197, v198, v199) => {if (v182(v200(v44(v197, v199)), "hole") !== false) {return direct(direct(v190(1, v44(v197, v199)))(v197))(v198)} else {if (v201((v202 ??= value(symbol("type"))), v198, v44(v197, v199)) !== false) {return v199} else {return (true !== false ? v191(v197, v203("expected ", v203(v204(v198), v203(", got ", v204(v44(v197, v199)))))) : undefined)}}}, v47f = made(v47, 3)   // expect
const v48 = (v205, v206, v207) => {if (v182(v200(v207), v206) !== false) {return v207} else {return v191(v205, v203("not ", v203(v208(v206, "wrong", "a type"), v203(": this has type ", v204(v207)))))}}, v48f = made(v48, 3)   // must_be
const v49 = (v209, v210) => {return v211(v48(v209, "U", v44(v209, v210)))}, v49f = made(v49, 2)   // level
const v50 = (v212) => {if (v182(v200(v212), "U") !== false) {return v213(v211(v212), 1)} else {if (v182(v200(v212), "made") !== false) {return v187(v214(v212))} else {if (v182(v200(v212), "stuck") !== false) {return v211(v215(v212))} else {return (true !== false ? v216(v217(made((v218) => {return v51(v219(v218), v220(v218))}, 1), v221(v212))) : undefined)}}}}, v50f = made(v50, 1)   // level_of
const v51 = (v222, v223) => {if (v182(v200(v222), "U") !== false) {return v50(v223)} else {if (v182(v200(v222), "Π") !== false) {const v224 = v57(v11(v222)); return v51(direct(v225(v222))(v224), direct(v223)(v224))} else {return (true !== false ? 0 : undefined)}}}, v51f = made(v51, 2)   // level_in
const v52 = (v226, v227) => {if (v43(v227) !== false) {return v203(v228(v229(v190(1, v227), v46(v226, v227), 0)), v203(" : ", v204(v190(1, v227))))} else {return v227}}, v52f = made(v52, 2)   // shown
const v53 = (v230) => {if (v43(v230) !== false) {return v45(v230)} else {return v230}}, v53f = made(v53, 1)   // as_code
const v54 = (v231, v232) => {if (v43(v232) !== false) {return v46(v231, v232)} else {return v232}}, v54f = made(v54, 2)   // as_value
const v55 = (v233, v234, v235, v236) => {if (v182(v235, "") !== false) {return direct(v236)(v44(v233, v234))} else {return v237(v236, v238(v48(v233, v235, v44(v233, v234))))}}, v55f = made(v55, 4)   // infer
const v56 = (v239) => {return v180(v203(v186(v239), v203("%", v240(v241(0)))))}, v56f = made(v56, 1)   // unique
const v57 = (v242) => {return v243(v242, v56(v180("y")))}, v57f = made(v57, 1)   // someone
const v58 = (v244, v245, v246) => {return v1(v244, v246)}, v58f = made(v58, 3)   // constant
const v59 = (v247, v248, v249, v250, v251) => {v252(v247, v248, direct((v253 ??= value(symbol("constant"))))(v42(v249, v250))); v254(v247, v60(v248), v249); v254(v247, v249, v251); return v255((v256 ??= value(symbol("typings"))), v249, v250)}, v59f = made(v59, 5)   // introduce
const v60 = (v257) => {return v180(v203(v186(v257), "%is"))}, v60f = made(v60, 1)   // symbol_of
const v61 = (v258, v259, v260) => {const v261 = v263(v258); const v262 = v56(v259); v59(v261, v259, v262, v260, v243(v260, v262)); v254(v261, v180("%locals"), v264(v63(v258), list(v7(v262, v260)))); return v4(v261, v262)}, v61f = made(v61, 3)   // assume
const v62 = (v265, v266) => {if (v267(v265, v180("%codes")) !== false) {const v268 = v196(v265, v180("%codes")); return v255(v268, v180("codes"), v269(v266, v270(v180("codes"), v268)))} else {return v266}}, v62f = made(v62, 2)   // coded
const v63 = (v271) => {if (v267(v271, v180("%locals")) !== false) {return v196(v271, v180("%locals"))} else {return list()}}, v63f = made(v63, 1)   // locals
const v64 = (v272) => {if (v182(v183(v272), "list") !== false) {return v65(v238(v238(v190(1, v272))))} else {if (v182(v183(v272), "number") !== false) {if (v182(v272, 0) !== false) {return list(v180("zero"))} else {return list(v180("suc"), v273(v272, 1))}} else {return (true !== false ? list(v272) : undefined)}}}, v64f = made(v64, 1)   // words
const v65 = (v274) => {if (((() => {const v275 = v276(v195(v274), 3); if (v275 !== false) {return v275} else {return v184((v182(v183(v190(1, v274)), "symbol") !== false ? v277(v186(v190(1, v274))) : false))}})()) !== false) {return v274} else {return (true !== false ? list(v190(1, v274), v187(v274), (v182(v195(v274), 3) !== false ? v190(2, v274) : list(v180("parens"), v264(list(v180("group"), 0), v278(2, v274))))) : undefined)}}, v65f = made(v65, 1)   // prefixed
const v66 = (v279) => {if (v185(v238(v279)) !== false) {return v187(v279)} else {return v66(v238(v279))}}, v66f = made(v66, 1)   // last
const v67 = (v280, v281, v282) => {if (((() => {const v283 = v185(v281); if (v283 !== false) {return v283} else {return v184(v182(v200(v66(v64(v187(v281)))), v180("block")))}})()) !== false) {return v13(v280, v282, v281)} else {const v284 = v285(v280, v190(1, v66(v64(v187(v281))))); const v286 = v68(v280, v64(v187(v281)), v284, v49(v280, v284), v282); return v67(v5(v286), v238(v281), v14(v286))}}, v67f = made(v67, 3)   // telescope
const v68 = (v287, v288, v289, v290, v291) => {if (v185(v238(v288)) !== false) {return list(v287, v291)} else {return (true !== false ? ((() => {const v292 = v61(v287, v187(v288), v46(v287, v289)); return v68(v5(v292), v238(v288), v289, v290, v264(v291, list(v10(v6(v292), v45(v289), v290))))})()) : undefined)}}, v68f = made(v68, 5)   // named
const v69 = (v293, v294) => {if (v185(v293) !== false) {return v294} else {return v295(v8(v187(v293)), v69(v238(v293), v294))}}, v69f = made(v69, 2)   // lambdas
const v70 = (v296, v297) => {if (v185(v296) !== false) {return v297} else {return v298(list("Π", v11(v187(v296)), v295(v8(v187(v296)), v70(v238(v296), v297))))}}, v70f = made(v70, 2)   // products
const v71 = (v299, v300, v301, v302) => {const v303 = v46(v299, v301); const v304 = list(v45(v300), v45(v301)); return v264(v42(v304, direct(v302)(v303)), list(v72(v299, v304, made((v305) => {return direct(v46(v299, v300))(v303)}, 1))))}, v71f = made(v71, 4)   // call_of
const v72 = (v306, v307, v308) => {const v309 = v73(0); const v310 = v313(false); const v311 = v180("v"); const v312 = (v314) => {if (v184((v182(v314, v306) !== false ? v182(v73(0), v309) : false)) !== false) {return v196(v314, v307)} else {return (true !== false ? ((() => {(v316(v311, v310) !== false ? false : v255(v310, v311, direct(v308)(0))); return v270(v311, v310)})()) : undefined)}}; return made(v312, 1)}, v72f = made(v72, 3)   // kept
const v73 = (v317) => {return v270(v180("n"), (v318 ??= value(symbol("decisions"))))}, v73f = made(v73, 1)   // decided
const v74 = (v319, v320, v321) => {v255((v318 ??= value(symbol("decisions"))), v180("n"), v213(v73(0), 1)); return v254(v319, v320, v321)}, v74f = made(v74, 3)   // decide
const v75 = (v323, v324, v325, v326) => {if (v182(v323, 0) !== false) {return v1(direct(v324)(v325), v326)} else {const v327 = v328(v325, v326); return v75(v273(v323, 1), made((v329) => {return direct(direct(v324)(v325))(v2(v327))}, 1), v325, v3(v327))}}, v75f = made(v75, 4)   // reading
const v76 = (v330, v331, v332) => {const v333 = v67(v331, v332, list()); if (((() => {const v334 = v185(v14(v333)); if (v334 !== false) {return v334} else {return ((() => {const v335 = v185(v15(v333)); if (v335 !== false) {return v335} else {return v184(v182(v186(v187(v15(v333))), "→"))}})())}})()) !== false) {return v191(v331, "expected (x : A) →")} else {const v336 = v337(v5(v333), v238(v15(v333))); return v1(direct(direct(direct(direct(v330)(v331))(v5(v333)))(v14(v333)))(v2(v336)), v3(v336))}}, v76f = made(v76, 3)   // under_binders
const v77 = (v338, v339) => {return v1(v42(v298(list("U", v187(v339))), list("U", v213(v187(v339), 1))), v238(v339))}, v77f = made(v77, 2)   // universe
const v78 = (v340, v341, v342, v343) => {return v42(v70(v342, v45(v343)), list("U", v216(v269(v49(v341, v343), v217((v344 ??= value(symbol("rank"))), v342)))))}, v78f = made(v78, 4)   // product
const v79 = (v345, v346, v347, v348) => {return v42(v69(v347, v45(v348)), v196(v345, v70(v347, v229((v202 ??= value(symbol("type"))), v44(v346, v348), 0))))}, v79f = made(v79, 4)   // abstraction
const v80 = (v349, v350, v351) => {return v55(v349, v350, "U", made((v352) => {return v55(v349, v351, "U", made((v353) => {return v42(((() => {const v354 = v53(v350); const v355 = v53(v351); return v298(list("Π", v354, v295(v180("_"), v355)))})()), list("U", v356(v352, v353)))}, 1))}, 1))}, v80f = made(v80, 3)   // function
const v81 = (v357, v358, v359) => {return direct(direct(direct(v208(v200(v44(v357, v358)), "apply", (v360 ??= value(symbol("call_function")))))(v357))(v358))(v359)}, v81f = made(v81, 3)   // application
const v82 = (v361, v362, v363) => {return v55(v361, v362, "Π", made((v364, v365) => {const v366 = v47(v361, v364, v363); return v71(v361, v362, v366, v365)}, 2))}, v82f = made(v82, 3)   // call_function
const v83 = (v367, v368) => {if (v184(v182(v183(v368), "number")) !== false) {return v191(v367, "only numbers can be written here")} else {if (v182(v368, 0) !== false) {return v2(v328(v367, list(v180("zero"))))} else {return (true !== false ? v81(v367, v2(v328(v367, list(v180("suc")))), v83(v367, v273(v368, 1))) : undefined)}}}, v83f = made(v83, 2)   // number
const v84 = (v369, v370) => {const v371 = v85(v238(v66(v370))); const v372 = v337(v369, v238(v238(v187(v371)))); v49(v369, v2(v372)); const v373 = v46(v369, v2(v372)); if (v184(v185(v3(v372))) !== false) {return v89(v369, v187(v370), v45(v2(v372)), v373, v238(v187(v3(v372))))} else {if (v182(v195(v371), 2) !== false) {return v87(v369, v187(v370), v56(v187(v370)), v373, v45(v47(v369, v373, v285(v369, v190(1, v371)))))} else {return v191(v369, "expected def x : A = a")}}}, v84f = made(v84, 2)   // definition
const v85 = (v374) => {if ((v185(v238(v374)) !== false ? v184(v185(v18(v86(v187(v374))))) : false) !== false) {return list(v17(v86(v187(v374))), v264(v375(2, v187(v374)), v238(v18(v86(v187(v374))))))} else {return (true !== false ? v374 : undefined)}}, v85f = made(v85, 1)   // split_line
const v86 = (v376) => {if (((() => {const v377 = v185(v376); if (v377 !== false) {return v377} else {return v182(v186(v187(v376)), "=")}})()) !== false) {return v16(list(), v376)} else {return (true !== false ? ((() => {const v378 = v86(v238(v376)); return v16(v269(v187(v376), v17(v378)), v18(v378))})()) : undefined)}}, v86f = made(v86, 1)   // cut
const v87 = (v379, v380, v381, v382, v383) => {v59(v379, v380, v381, v382, v196(v379, v383)); return v1(v88(v381, v383), list())}, v87f = made(v87, 5)   // finish
const v88 = (v384, v385) => {v255((v387 ??= value(symbol("program"))), v384, v385); return list(v180("%define"), v384, v385)}, v88f = made(v88, 2)   // defined
const v89 = (v388, v389, v390, v391, v392) => {const v393 = v56(v389); const v394 = v263(v388); v59(v394, v389, v393, v391, v243(v391, v393)); const v395 = v217(direct(direct((v401 ??= value(symbol("one_case"))))(v394))(v390), v392); const v396 = (v402) => {return v184(v182(v183(v23(v402)), "function"))}; const v397 = v195(v26(v187(v395))); const v398 = (v403) => {return ((() => {const v404 = v405(v397, v406(v217(made((v407) => {return v408(v393, v26(v407), v23(v407))}, 1), v403))); if (v404 !== false) {return v404} else {return v191(v388, v203(v186(v389), " might not terminate"))}})())}; const v399 = v409(made(v396, 1), v395); (v410(made((v411) => {return v184(v182(v195(v26(v411)), v397))}, 1), v395) !== false ? v191(v388, "every case needs the same number of patterns") : false); ((() => {const v412 = v413(v217((v414 ??= value(symbol("shapes"))), v395)); if (v412 !== false) {return v412} else {return v191(v388, v203(v186(v389), " doesn't cover every case"))}})()); v398(v399); const v400 = list(list(list(list(list(v415("clauses"), list(v180("%constant"), v393)), v397), v298(v217((v416 ??= value(symbol("clause"))), v399))), v298(list())), v390); v74(v394, v393, v196(v388, v400)); v254(v388, v393, v196(v388, v400)); v398(v264(v399, v217(made((v417) => {return v22(direct(v23(v417))(v196(v388, v393)), v24(v417), list(), v26(v417))}, 1), v409(made((v418) => {return v184(v396(v418))}, 1), v395)))); return v87(v388, v389, v393, v391, v400)}, v89f = made(v89, 5)   // by_cases
const v90 = (v419, v420, v421) => {const v422 = v86(v238(v238(v190(1, v421)))); (v185(v18(v422)) !== false ? v191(v419, "a case needs an =") : false); const v423 = v92(v419, v420, v17(v422), list(), list(), list()); const v424 = v5(v423); const v425 = (v426) => {return v45(v47(v424, v426, v427(v424, v238(v18(v422)))))}; if (v185(v31(v423)) !== false) {const v428 = v425(v196(v424, v33(v423))); return v22(v428, v24(v423), v298(list(v298(v217((v429 ??= value(symbol("pattern_code"))), v24(v423))), v69(v29(v423), v428))), v26(v423))} else {return v22(made((v430) => {return v425(direct(v31(v423))(v237(v430, v217(made((v431) => {return v196(v424, v432(v431))}, 1), v375(v273(v195(v26(v423)), 1), v26(v423))))))}, 1), v24(v423), list(), v26(v423))}}, v90f = made(v90, 3)   // one_case
const v91 = (v433) => {if (v182(v433, "x") !== false) {return v433} else {if (v182(v35(v433), "other") !== false) {return v190(1, v433)} else {return v298(list(list(v180("%constant"), v35(v433)), v36(v433), v298(v217((v429 ??= value(symbol("pattern_code"))), v434(v433))), v435(v433)))}}}, v91f = made(v91, 1)   // pattern_code
const v92 = (v436, v437, v438, v439, v440, v441) => {if (v185(v438) !== false) {return v32(v436, v440, v441, v439, list(), v437)} else {if (v184(v182(v200(v196(v436, v437)), "Π")) !== false) {return v191(v436, v203("too many patterns for ", v204(v196(v436, v437))))} else {return (true !== false ? v93(v436, v437, v438, v439, v440, v441, v94(v436, v11(v196(v436, v437)), v187(v438))) : undefined)}}}, v92f = made(v92, 6)   // patterns
const v93 = (v442, v443, v444, v445, v446, v447, v448) => {const v449 = v5(v448); const v450 = v225(v196(v449, v443)); const v451 = (v452) => {return v92(v449, v452, v238(v444), v264(v445, list(v30(v448))), v264(v446, list(v28(v448))), v264(v447, v29(v448)))}; if (v185(v31(v448)) !== false) {return v451(v229((v202 ??= value(symbol("type"))), direct(v450)(v196(v449, v432(v30(v448)))), 0))} else {if (v185(v238(v444)) !== false) {return v32(v449, v264(v446, list(v28(v448))), v447, v264(v445, list(v30(v448))), direct(v31(v448))(v450), v443)} else {return v191(v442, "a case for a constructor to respect must have it as the last pattern")}}}, v93f = made(v93, 7)   // after
const v94 = (v453, v454, v455) => {if ((v182(v183(v187(v64(v455))), "symbol") !== false ? v267(v453, v103(v187(v64(v455)))) : false) !== false) {return v96(v453, v454, v196(v453, v103(v187(v64(v455)))), v238(v64(v455)))} else {if (v182(v183(v455), "symbol") !== false) {const v456 = v61(v453, v455, v454); return v27(v5(v456), "x", list(list(v6(v456))), v457(v6(v456), list()), list())} else {return (true !== false ? direct(direct(direct(v208(v200(v454), "pattern", (v458 ??= value(symbol("no_pattern")))))(v453))(v454))(v455) : undefined)}}}, v94f = made(v94, 3)   // pattern
const v95 = (v459, v460, v461) => {return v191(v459, v203("not a pattern for ", v204(v460)))}, v95f = made(v95, 3)   // no_pattern
const v96 = (v462, v463, v464, v465) => {((() => {const v472 = (v182(v200(v463), "made") !== false ? v182(v473(v463), v38(v464)) : false); if (v472 !== false) {return v472} else {return v191(v462, v203("not a pattern for ", v204(v463)))}})()); const v466 = v375(v36(v464), v474(v463)); const v467 = v92(v462, v229((v202 ??= value(symbol("type"))), v97(v37(v464), v217((v475 ??= value(symbol("worth"))), v466)), 0), v465, list(), list(), list()); const v468 = v5(v467); ((() => {const v476 = v185(v31(v467)); if (v476 !== false) {return v476} else {return v191(v462, "a case for a constructor to respect can't be inside another pattern")}})()); const v469 = v196(v468, v33(v467)); (v182(v200(v469), "Π") !== false ? v191(v462, "this constructor needs more patterns") : false); v99(v468, v474(v463), v474(v101(v462, v469))); const v470 = v98(v477(v35(v464), v466, 0), v217((v478 ??= value(symbol("whole"))), v26(v467))); const v471 = v479(v35(v464), v36(v464), v24(v467), v104(v38(v464)), v196(v462, v102(v38(v464)))); return v27(v468, v471, v29(v467), v457(v470, v26(v467)), direct(v208(v200(v469), "respects", made((v480) => {return list()}, 1)))(v469))}, v96f = made(v96, 4)   // constructed
const v97 = (v481, v482) => {if (v185(v482) !== false) {return v481} else {return v97(direct(v225(v481))(v187(v482)), v238(v482))}}, v97f = made(v97, 2)   // instance
const v98 = (v483, v484) => {if (v185(v484) !== false) {return v483} else {return v98(list(v483, v187(v484)), v238(v484))}}, v98f = made(v98, 2)   // applied
const v99 = (v485, v486, v487) => {if (v185(v486) !== false) {return true} else {return (v100(v485, v219(v187(v486)), v220(v187(v486)), v220(v187(v487))) !== false ? v99(v485, v238(v486), v238(v487)) : false)}}, v99f = made(v99, 3)   // solve
const v100 = (v488, v489, v490, v491) => {if (v201(v489, v490, v491) !== false) {return true} else {if ((v182(v200(v490), "stuck") !== false ? (v182(v183(direct(v492(v490))(0)), "symbol") !== false ? v184(v493(direct(v492(v490))(0), v229(v489, v491, 0))) : false) : false) !== false) {v74(v488, direct(v492(v490))(0), v491); return true} else {return (true !== false ? v191(v488, v203("this pattern is for ", v203(v228(v229(v489, v491, 0)), v203(", not ", v228(v229(v489, v490, 0)))))) : undefined)}}}, v100f = made(v100, 4)   // solve_one
const v101 = (v495, v496) => {return direct(direct(v208(v200(v496), "makes", made((v497, v498) => {return v498}, 2)))(v495))(v496)}, v101f = made(v101, 2)   // what_makes
const v102 = (v499) => {return v180(v203(v186(v499), "%all"))}, v102f = made(v102, 1)   // siblings_of
const v103 = (v500) => {return v180(v203(v186(v500), "%con"))}, v103f = made(v103, 1)   // facts_of
const v104 = (v501) => {return v180(v203(v186(v501), "%view"))}, v104f = made(v104, 1)   // view_of
const v105 = (v502, v503) => {const v504 = v67(v502, v238(v503), list()); (v185(v15(v504)) !== false ? v191(v502, "expected data D:") : false); const v505 = v337(v5(v504), v238(v238(v190(1, v187(v15(v504)))))); v49(v5(v504), v2(v505)); const v506 = v70(v14(v504), v45(v2(v505))); const v507 = v196(v502, v506); const v508 = v211(v48(v502, "U", v20(v107(v507, list())))); const v509 = v56(v187(v503)); v59(v502, v187(v503), v509, v507, v511(v507, v509, list(v508))); const v510 = v217(direct(direct(direct(direct(direct((v512 ??= value(symbol("constructor"))))(v502))(v5(v504)))(v14(v504)))(v509))(v508), (v185(v3(v505)) !== false ? list() : v238(v187(v3(v505))))); v254(v502, v102(v509), v217((v513 ??= value(symbol("sibling"))), v510)); v254(v502, v104(v509), made((v514) => {return v514}, 1)); return v1(v264(list(v180("%begin"), v106(v509, v506, list(v508)), v88(v104(v509), v295(v180("v"), v180("v")))), v217((v515 ??= value(symbol("its_code"))), v510)), list())}, v105f = made(v105, 2)   // data_type
const v106 = (v516, v517, v518) => {return v88(v516, list(list(list(v415("rigid"), v517), list(v180("%constant"), v516)), v298(v518)))}, v106f = made(v106, 3)   // rigid_code
const v107 = (v519, v520) => {if (v182(v200(v519), "Π") !== false) {const v521 = v57(v11(v519)); return v107(direct(v225(v519))(v521), v264(v520, list(v522(v11(v519), v521))))} else {return (true !== false ? v19(v519, v520) : undefined)}}, v107f = made(v107, 2)   // unroll
const v108 = (v523, v524, v525, v526, v527, v528) => {const v529 = v238(v238(v190(1, v528))); ((() => {const v538 = (v182(v195(v529), 2) !== false ? v182(v200(v66(v529)), v180("block")) : false); if (v538 !== false) {return v538} else {return v191(v523, "expected c : type")}})()); const v530 = v285(v524, v190(1, v66(v529))); const v531 = v70(v525, v45(v530)); const v532 = v196(v523, v531); const v533 = v107(v532, list()); const v534 = v101(v523, v20(v533)); const v535 = (v539) => {return v540(v375(v195(v525), v539), 0)}; const v536 = v278(v195(v525), v21(v533)); (v276(v527, v49(v524, v530)) !== false ? v191(v523, v203(v186(v187(v529)), v203(" is too big for U ", v240(v527)))) : false); (v410(made((v541) => {return v184(v109(v526, v219(v541)))}, 1), v536) !== false ? v191(v523, "a constructor can't take functions from its own data type") : false); ((() => {const v542 = (v182(v200(v534), "made") !== false ? (v182(v473(v534), v526) !== false ? v182(v535(v474(v534)), v535(v21(v533))) : false) : false); if (v542 !== false) {return v542} else {return v191(v523, v203("a constructor must make its own data type, not ", v204(v534)))}})()); const v537 = v56(v187(v529)); v59(v523, v187(v529), v537, v532, v511(v532, v537, list(v195(v525), v532))); v254(v523, v103(v187(v529)), v34(v537, v195(v525), v532, v526)); return v39(v543(v537, v195(v536)), v106(v537, v531, list(v195(v525), v531)))}, v108f = made(v108, 6)   // constructor
const v109 = (v544, v545) => {if (v182(v200(v545), "Π") !== false) {return (v184(v493(v544, v229((v202 ??= value(symbol("type"))), v11(v545), 0))) !== false ? v109(v544, direct(v225(v545))(v57(v11(v545)))) : false)} else {return (true !== false ? v184(v410(direct((v546 ??= value(symbol("mentions"))))(v544), ((v182(v200(v545), "made") !== false ? v182(v473(v545), v544) : false) !== false ? v540(v474(v545), 0) : list(v229((v202 ??= value(symbol("type"))), v545, 0))))) : undefined)}}, v109f = made(v109, 2)   // positive
let v113
let v115
const v180 = direct(primitive(symbol("string->symbol")))
const v182 = direct(primitive(symbol("equal?")))
const v183 = direct(primitive(symbol("kind")))
const v184 = (v547) => {return v548(v547, false)}, v184f = made(v184, 1)   // not
const v185 = direct(primitive(symbol("null?")))
const v186 = direct(value(symbol("name")), 1)
const v187 = direct(primitive(symbol("car")))
const v190 = direct(value(symbol("at")), 2)
const v191 = direct(value(symbol("complain")), 2)
const v195 = direct(value(symbol("length")), 1)
const v196 = direct(value(symbol("evaluate")), 2)
const v200 = direct(value(symbol("tag")), 1)
const v201 = direct(value(symbol("equal")), 3)
let v202
const v203 = direct(primitive(symbol("string-append")))
const v204 = direct(value(symbol("type_text")), 1)
const v208 = direct(value(symbol("how")), 3)
const v211 = direct(value(symbol("index")), 1)
const v213 = direct(primitive(symbol("+")))
const v214 = direct(value(symbol("info")), 1)
const v215 = direct(value(symbol("its_type")), 1)
const v216 = direct(value(symbol("largest")), 1)
const v217 = (v549, v550) => {if (v185(v550) !== false) {return null} else {return v269(direct(v549)(v187(v550)), v217(v549, v238(v550)))}}, v217f = made(v217, 1)   // map
const v219 = direct(value(symbol("sort")), 1)
const v220 = direct(value(symbol("worth")), 1)
const v221 = direct(value(symbol("arguments")), 1)
const v225 = direct(value(symbol("family")), 1)
const v228 = direct(value(symbol("text")), 1)
const v229 = direct(value(symbol("quote")), 3)
const v237 = direct(value(symbol("give")), 2)
const v238 = direct(primitive(symbol("cdr")))
const v240 = direct(primitive(symbol("show")))
const v241 = direct(value(symbol("fresh")), 1)
const v243 = direct(value(symbol("variable_of")), 2)
const v252 = direct(value(symbol("declare")), 3)
let v253
const v254 = direct(value(symbol("assign")), 3)
const v255 = direct(value(symbol("put")), 3)
let v256
const v263 = direct(value(symbol("enter")), 1)
const v264 = (v551, v552) => {if (v185(v551) !== false) {return v552} else {return v269(v187(v551), v264(v238(v551), v552))}}, v264f = made(v264, 1)   // append
const v267 = direct(value(symbol("known")), 2)
const v269 = direct(primitive(symbol("cons")))
const v270 = direct(primitive(symbol("eval")))
const v273 = direct(primitive(symbol("-")))
const v276 = direct(primitive(symbol("<")))
const v277 = direct(value(symbol("symbolic")), 1)
const v278 = direct(value(symbol("drop")), 2)
const v285 = direct(value(symbol("group")), 2)
const v295 = direct(value(symbol("lambda")), 2)
const v298 = direct(value(symbol("data")), 1)
const v313 = direct(primitive(symbol("extend")))
const v316 = direct(primitive(symbol("bound?")))
let v318
const v328 = direct(value(symbol("term")), 2)
const v337 = direct(value(symbol("fruit")), 2)
let v344
const v356 = direct(value(symbol("larger")), 2)
let v360
const v375 = direct(value(symbol("take")), 2)
let v387
let v401
const v405 = direct(value(symbol("terminates")), 2)
const v406 = direct(value(symbol("concat")), 1)
const v408 = direct(value(symbol("call_sizes")), 3)
const v409 = (v553, v554) => {if (v185(v554) !== false) {return null} else {if (direct(v553)(v187(v554)) !== false) {return v269(v187(v554), v409(v553, v238(v554)))} else {if (true !== false) {return v409(v553, v238(v554))} else {return undefined}}}}, v409f = made(v409, 1)   // filter
const v410 = (v555, v556) => {if (v185(v556) !== false) {return false} else {return ((v557) => v557 !== false ? v557 : v410(v555, v238(v556)))(direct(v555)(v187(v556)))}}, v410f = made(v410, 1)   // any
const v413 = direct(value(symbol("covers")), 1)
let v414
const v415 = direct(value(symbol("builtin")), 1)
let v416
const v427 = direct(value(symbol("expression")), 2)
let v429
const v432 = direct(value(symbol("whole")), 1)
const v434 = direct(value(symbol("inner")), 1)
const v435 = direct(value(symbol("view")), 1)
const v457 = direct(value(symbol("argument_tree")), 2)
let v458
const v473 = direct(value(symbol("atom")), 1)
const v474 = direct(value(symbol("operands")), 1)
let v475
const v477 = direct(value(symbol("call")), 3)
let v478
const v479 = direct(value(symbol("constructor_shape")), 5)
const v492 = direct(value(symbol("unstuck")), 1)
const v493 = direct(value(symbol("mentions")), 2)
const v511 = direct(value(symbol("rigid")), 3)
let v512
let v513
let v515
const v522 = direct(value(symbol("argument")), 2)
const v540 = direct(value(symbol("codes")), 2)
const v543 = direct(value(symbol("alternative")), 2)
let v546
const v548 = direct(primitive(symbol("eq?")))
return {"positive": v109f, "constructor": v108f, "unroll": v107f, "rigid_code": v106f, "data_type": v105f, "view_of": v104f, "facts_of": v103f, "siblings_of": v102f, "what_makes": v101f, "solve_one": v100f, "solve": v99f, "applied": v98f, "instance": v97f, "constructed": v96f, "no_pattern": v95f, "pattern": v94f, "after": v93f, "patterns": v92f, "pattern_code": v91f, "one_case": v90f, "by_cases": v89f, "defined": v88f, "finish": v87f, "cut": v86f, "split_line": v85f, "definition": v84f, "number": v83f, "call_function": v82f, "application": v81f, "function": v80f, "abstraction": v79f, "product": v78f, "universe": v77f, "under_binders": v76f, "reading": v75f, "decide": v74f, "decided": v73f, "kept": v72f, "call_of": v71f, "products": v70f, "lambdas": v69f, "named": v68f, "telescope": v67f, "last": v66f, "prefixed": v65f, "words": v64f, "locals": v63f, "coded": v62f, "assume": v61f, "symbol_of": v60f, "introduce": v59f, "constant": v58f, "someone": v57f, "unique": v56f, "infer": v55f, "as_value": v54f, "as_code": v53f, "shown": v52f, "level_in": v51f, "level_of": v50f, "level": v49f, "must_be": v48f, "expect": v47f, "value": v46f, "code": v45f, "type_of": v44f, "is_typed": v43f, "typed": v42f, "its_code": v41f, "sibling": v40f, "declared": v39f, "owner": v38f, "signature": v37f, "parameters": v36f, "maker": v35f, "facts": v34f, "left": v33f, "read_patterns": v32f, "respect": v31f, "tree": v30f, "variables": v29f, "shape": v28f, "read_pattern": v27f, "trees": v26f, "clause": v25f, "shapes": v24f, "body": v23f, "case": v22f, "inputs": v21f, "end": v20f, "unrolled": v19f, "equals": v18f, "before": v17f, "halves": v16f, "remaining": v15f, "binders": v14f, "opened": v13f, "rank": v12f, "domain": v11f, "binder": v10f, "its_sort": v9f, "local": v8f, "assumption": v7f, "own": v6f, "scope": v5f, "assumed": v4f, "unused": v3f, "result": v2f, "parsed": v1f}

