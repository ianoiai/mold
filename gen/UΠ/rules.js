// 0f2549b954c0d1fdaf3984cae6335cedfe6e642b digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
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
const v59 = (v247, v248, v249, v250, v251) => {v252(v247, v248, direct((v253 ??= value(symbol("constant"))))(v42(v249, v250))); v254(v247, v60(v248), v249); return v254(v247, v249, v251)}, v59f = made(v59, 5)   // introduce
const v60 = (v255) => {return v180(v203(v186(v255), "%is"))}, v60f = made(v60, 1)   // symbol_of
const v61 = (v256, v257, v258) => {const v259 = v261(v256); const v260 = v56(v257); v59(v259, v257, v260, v258, v243(v258, v260)); v254(v259, v180("%locals"), v262(v63(v256), list(v7(v260, v258)))); return v4(v259, v260)}, v61f = made(v61, 3)   // assume
const v62 = (v263, v264) => {if (v265(v263, v180("%codes")) !== false) {const v266 = v196(v263, v180("%codes")); return v267(v266, v180("codes"), v268(v264, v269(v180("codes"), v266)))} else {return v264}}, v62f = made(v62, 2)   // coded
const v63 = (v270) => {if (v265(v270, v180("%locals")) !== false) {return v196(v270, v180("%locals"))} else {return list()}}, v63f = made(v63, 1)   // locals
const v64 = (v271) => {if (v182(v183(v271), "list") !== false) {return v65(v238(v238(v190(1, v271))))} else {if (v182(v183(v271), "number") !== false) {if (v182(v271, 0) !== false) {return list(v180("zero"))} else {return list(v180("suc"), v272(v271, 1))}} else {return (true !== false ? list(v271) : undefined)}}}, v64f = made(v64, 1)   // words
const v65 = (v273) => {if (((() => {const v274 = v275(v195(v273), 3); if (v274 !== false) {return v274} else {return v184((v182(v183(v190(1, v273)), "symbol") !== false ? v276(v186(v190(1, v273))) : false))}})()) !== false) {return v273} else {return (true !== false ? list(v190(1, v273), v187(v273), (v182(v195(v273), 3) !== false ? v190(2, v273) : list(v180("parens"), v262(list(v180("group"), 0), v277(2, v273))))) : undefined)}}, v65f = made(v65, 1)   // prefixed
const v66 = (v278) => {if (v185(v238(v278)) !== false) {return v187(v278)} else {return v66(v238(v278))}}, v66f = made(v66, 1)   // last
const v67 = (v279, v280, v281) => {if (((() => {const v282 = v185(v280); if (v282 !== false) {return v282} else {return v184(v182(v200(v66(v64(v187(v280)))), v180("block")))}})()) !== false) {return v13(v279, v281, v280)} else {const v283 = v284(v279, v190(1, v66(v64(v187(v280))))); const v285 = v68(v279, v64(v187(v280)), v283, v49(v279, v283), v281); return v67(v5(v285), v238(v280), v14(v285))}}, v67f = made(v67, 3)   // telescope
const v68 = (v286, v287, v288, v289, v290) => {if (v185(v238(v287)) !== false) {return list(v286, v290)} else {return (true !== false ? ((() => {const v291 = v61(v286, v187(v287), v46(v286, v288)); return v68(v5(v291), v238(v287), v288, v289, v262(v290, list(v10(v6(v291), v45(v288), v289))))})()) : undefined)}}, v68f = made(v68, 5)   // named
const v69 = (v292, v293) => {if (v185(v292) !== false) {return v293} else {return v294(v8(v187(v292)), v69(v238(v292), v293))}}, v69f = made(v69, 2)   // lambdas
const v70 = (v295, v296) => {if (v185(v295) !== false) {return v296} else {return v297(list("Π", v11(v187(v295)), v294(v8(v187(v295)), v70(v238(v295), v296))))}}, v70f = made(v70, 2)   // products
const v71 = (v298, v299, v300, v301) => {const v302 = v46(v298, v300); const v303 = list(v45(v299), v45(v300)); return v262(v42(v303, direct(v301)(v302)), list(v72(v298, v303, made((v304) => {return direct(v46(v298, v299))(v302)}, 1))))}, v71f = made(v71, 4)   // call_of
const v72 = (v305, v306, v307) => {const v308 = v73(0); const v309 = v312(false); const v310 = v180("v"); const v311 = (v313) => {if (v184((v182(v313, v305) !== false ? v182(v73(0), v308) : false)) !== false) {return v196(v313, v306)} else {return (true !== false ? ((() => {(v315(v310, v309) !== false ? false : v267(v309, v310, direct(v307)(0))); return v269(v310, v309)})()) : undefined)}}; return made(v311, 1)}, v72f = made(v72, 3)   // kept
const v73 = (v316) => {return v269(v180("n"), (v317 ??= value(symbol("decisions"))))}, v73f = made(v73, 1)   // decided
const v74 = (v318, v319, v320) => {v267((v317 ??= value(symbol("decisions"))), v180("n"), v213(v73(0), 1)); return v254(v318, v319, v320)}, v74f = made(v74, 3)   // decide
const v75 = (v322, v323, v324, v325) => {if (v182(v322, 0) !== false) {return v1(direct(v323)(v324), v325)} else {const v326 = v327(v324, v325); return v75(v272(v322, 1), made((v328) => {return direct(direct(v323)(v324))(v2(v326))}, 1), v324, v3(v326))}}, v75f = made(v75, 4)   // reading
const v76 = (v329, v330, v331) => {const v332 = v67(v330, v331, list()); if (((() => {const v333 = v185(v14(v332)); if (v333 !== false) {return v333} else {return ((() => {const v334 = v185(v15(v332)); if (v334 !== false) {return v334} else {return v184(v182(v186(v187(v15(v332))), "→"))}})())}})()) !== false) {return v191(v330, "expected (x : A) →")} else {const v335 = v336(v5(v332), v238(v15(v332))); return v1(direct(direct(direct(direct(v329)(v330))(v5(v332)))(v14(v332)))(v2(v335)), v3(v335))}}, v76f = made(v76, 3)   // under_binders
const v77 = (v337, v338) => {return v1(v42(v297(list("U", v187(v338))), list("U", v213(v187(v338), 1))), v238(v338))}, v77f = made(v77, 2)   // universe
const v78 = (v339, v340, v341, v342) => {return v42(v70(v341, v45(v342)), list("U", v216(v268(v49(v340, v342), v217((v343 ??= value(symbol("rank"))), v341)))))}, v78f = made(v78, 4)   // product
const v79 = (v344, v345, v346, v347) => {return v42(v69(v346, v45(v347)), v196(v344, v70(v346, v229((v202 ??= value(symbol("type"))), v44(v345, v347), 0))))}, v79f = made(v79, 4)   // abstraction
const v80 = (v348, v349, v350) => {return v55(v348, v349, "U", made((v351) => {return v55(v348, v350, "U", made((v352) => {return v42(((() => {const v353 = v53(v349); const v354 = v53(v350); return v297(list("Π", v353, v294(v180("_"), v354)))})()), list("U", v355(v351, v352)))}, 1))}, 1))}, v80f = made(v80, 3)   // function
const v81 = (v356, v357, v358) => {return direct(direct(direct(v208(v200(v44(v356, v357)), "apply", (v359 ??= value(symbol("call_function")))))(v356))(v357))(v358)}, v81f = made(v81, 3)   // application
const v82 = (v360, v361, v362) => {return v55(v360, v361, "Π", made((v363, v364) => {const v365 = v47(v360, v363, v362); return v71(v360, v361, v365, v364)}, 2))}, v82f = made(v82, 3)   // call_function
const v83 = (v366, v367) => {if (v184(v182(v183(v367), "number")) !== false) {return v191(v366, "only numbers can be written here")} else {if (v182(v367, 0) !== false) {return v2(v327(v366, list(v180("zero"))))} else {return (true !== false ? v81(v366, v2(v327(v366, list(v180("suc")))), v83(v366, v272(v367, 1))) : undefined)}}}, v83f = made(v83, 2)   // number
const v84 = (v368, v369) => {const v370 = v85(v238(v66(v369))); const v371 = v336(v368, v238(v238(v187(v370)))); v49(v368, v2(v371)); const v372 = v46(v368, v2(v371)); if (v184(v185(v3(v371))) !== false) {return v89(v368, v187(v369), v45(v2(v371)), v372, v238(v187(v3(v371))))} else {if (v182(v195(v370), 2) !== false) {return v87(v368, v187(v369), v56(v187(v369)), v372, v45(v47(v368, v372, v284(v368, v190(1, v370)))))} else {return v191(v368, "expected def x : A = a")}}}, v84f = made(v84, 2)   // definition
const v85 = (v373) => {if ((v185(v238(v373)) !== false ? v184(v185(v18(v86(v187(v373))))) : false) !== false) {return list(v17(v86(v187(v373))), v262(v374(2, v187(v373)), v238(v18(v86(v187(v373))))))} else {return (true !== false ? v373 : undefined)}}, v85f = made(v85, 1)   // split_line
const v86 = (v375) => {if (((() => {const v376 = v185(v375); if (v376 !== false) {return v376} else {return v182(v186(v187(v375)), "=")}})()) !== false) {return v16(list(), v375)} else {return (true !== false ? ((() => {const v377 = v86(v238(v375)); return v16(v268(v187(v375), v17(v377)), v18(v377))})()) : undefined)}}, v86f = made(v86, 1)   // cut
const v87 = (v378, v379, v380, v381, v382) => {v59(v378, v379, v380, v381, v196(v378, v382)); return v1(v88(v380, v382), list())}, v87f = made(v87, 5)   // finish
const v88 = (v383, v384) => {v267((v386 ??= value(symbol("program"))), v383, v384); return list(v180("%define"), v383, v384)}, v88f = made(v88, 2)   // defined
const v89 = (v387, v388, v389, v390, v391) => {const v392 = v56(v388); const v393 = v261(v387); v59(v393, v388, v392, v390, v243(v390, v392)); const v394 = v217(direct(direct((v400 ??= value(symbol("one_case"))))(v393))(v389), v391); const v395 = (v401) => {return v184(v182(v183(v23(v401)), "function"))}; const v396 = v195(v26(v187(v394))); const v397 = (v402) => {return ((() => {const v403 = v404(v396, v405(v217(made((v406) => {return v407(v392, v26(v406), v23(v406))}, 1), v402))); if (v403 !== false) {return v403} else {return v191(v387, v203(v186(v388), " might not terminate"))}})())}; const v398 = v408(made(v395, 1), v394); (v409(made((v410) => {return v184(v182(v195(v26(v410)), v396))}, 1), v394) !== false ? v191(v387, "every case needs the same number of patterns") : false); ((() => {const v411 = v412(v217((v413 ??= value(symbol("shapes"))), v394)); if (v411 !== false) {return v411} else {return v191(v387, v203(v186(v388), " doesn't cover every case"))}})()); v397(v398); const v399 = list(list(list(list(list(v414("clauses"), list(v180("%constant"), v392)), v396), v297(v217((v415 ??= value(symbol("clause"))), v398))), v297(list())), v389); v74(v393, v392, v196(v387, v399)); v254(v387, v392, v196(v387, v399)); v397(v262(v398, v217(made((v416) => {return v22(direct(v23(v416))(v196(v387, v392)), v24(v416), list(), v26(v416))}, 1), v408(made((v417) => {return v184(v395(v417))}, 1), v394)))); return v87(v387, v388, v392, v390, v399)}, v89f = made(v89, 5)   // by_cases
const v90 = (v418, v419, v420) => {const v421 = v86(v238(v238(v190(1, v420)))); (v185(v18(v421)) !== false ? v191(v418, "a case needs an =") : false); const v422 = v92(v418, v419, v17(v421), list(), list(), list()); const v423 = v5(v422); const v424 = (v425) => {return v45(v47(v423, v425, v426(v423, v238(v18(v421)))))}; if (v185(v31(v422)) !== false) {const v427 = v424(v196(v423, v33(v422))); return v22(v427, v24(v422), v297(list(v297(v217((v428 ??= value(symbol("pattern_code"))), v24(v422))), v69(v29(v422), v427))), v26(v422))} else {return v22(made((v429) => {return v424(direct(v31(v422))(v237(v429, v217(made((v430) => {return v196(v423, v431(v430))}, 1), v374(v272(v195(v26(v422)), 1), v26(v422))))))}, 1), v24(v422), list(), v26(v422))}}, v90f = made(v90, 3)   // one_case
const v91 = (v432) => {if (v182(v432, "x") !== false) {return v432} else {if (v182(v35(v432), "other") !== false) {return v190(1, v432)} else {return v297(list(list(v180("%constant"), v35(v432)), v36(v432), v297(v217((v428 ??= value(symbol("pattern_code"))), v433(v432))), v434(v432)))}}}, v91f = made(v91, 1)   // pattern_code
const v92 = (v435, v436, v437, v438, v439, v440) => {if (v185(v437) !== false) {return v32(v435, v439, v440, v438, list(), v436)} else {if (v184(v182(v200(v196(v435, v436)), "Π")) !== false) {return v191(v435, v203("too many patterns for ", v204(v196(v435, v436))))} else {return (true !== false ? v93(v435, v436, v437, v438, v439, v440, v94(v435, v11(v196(v435, v436)), v187(v437))) : undefined)}}}, v92f = made(v92, 6)   // patterns
const v93 = (v441, v442, v443, v444, v445, v446, v447) => {const v448 = v5(v447); const v449 = v225(v196(v448, v442)); const v450 = (v451) => {return v92(v448, v451, v238(v443), v262(v444, list(v30(v447))), v262(v445, list(v28(v447))), v262(v446, v29(v447)))}; if (v185(v31(v447)) !== false) {return v450(v229((v202 ??= value(symbol("type"))), direct(v449)(v196(v448, v431(v30(v447)))), 0))} else {if (v185(v238(v443)) !== false) {return v32(v448, v262(v445, list(v28(v447))), v446, v262(v444, list(v30(v447))), direct(v31(v447))(v449), v442)} else {return v191(v441, "a case for a constructor to respect must have it as the last pattern")}}}, v93f = made(v93, 7)   // after
const v94 = (v452, v453, v454) => {if ((v182(v183(v187(v64(v454))), "symbol") !== false ? v265(v452, v103(v187(v64(v454)))) : false) !== false) {return v96(v452, v453, v196(v452, v103(v187(v64(v454)))), v238(v64(v454)))} else {if (v182(v183(v454), "symbol") !== false) {const v455 = v61(v452, v454, v453); return v27(v5(v455), "x", list(list(v6(v455))), v456(v6(v455), list()), list())} else {return (true !== false ? direct(direct(direct(v208(v200(v453), "pattern", (v457 ??= value(symbol("no_pattern")))))(v452))(v453))(v454) : undefined)}}}, v94f = made(v94, 3)   // pattern
const v95 = (v458, v459, v460) => {return v191(v458, v203("not a pattern for ", v204(v459)))}, v95f = made(v95, 3)   // no_pattern
const v96 = (v461, v462, v463, v464) => {((() => {const v471 = (v182(v200(v462), "made") !== false ? v182(v472(v462), v38(v463)) : false); if (v471 !== false) {return v471} else {return v191(v461, v203("not a pattern for ", v204(v462)))}})()); const v465 = v374(v36(v463), v473(v462)); const v466 = v92(v461, v229((v202 ??= value(symbol("type"))), v97(v37(v463), v217((v474 ??= value(symbol("worth"))), v465)), 0), v464, list(), list(), list()); const v467 = v5(v466); ((() => {const v475 = v185(v31(v466)); if (v475 !== false) {return v475} else {return v191(v461, "a case for a constructor to respect can't be inside another pattern")}})()); const v468 = v196(v467, v33(v466)); (v182(v200(v468), "Π") !== false ? v191(v461, "this constructor needs more patterns") : false); v99(v467, v473(v462), v473(v101(v461, v468))); const v469 = v98(v476(v35(v463), v465, 0), v217((v477 ??= value(symbol("whole"))), v26(v466))); const v470 = v478(v35(v463), v36(v463), v24(v466), v104(v38(v463)), v196(v461, v102(v38(v463)))); return v27(v467, v470, v29(v466), v456(v469, v26(v466)), direct(v208(v200(v468), "respects", made((v479) => {return list()}, 1)))(v468))}, v96f = made(v96, 4)   // constructed
const v97 = (v480, v481) => {if (v185(v481) !== false) {return v480} else {return v97(direct(v225(v480))(v187(v481)), v238(v481))}}, v97f = made(v97, 2)   // instance
const v98 = (v482, v483) => {if (v185(v483) !== false) {return v482} else {return v98(list(v482, v187(v483)), v238(v483))}}, v98f = made(v98, 2)   // applied
const v99 = (v484, v485, v486) => {if (v185(v485) !== false) {return true} else {return (v100(v484, v219(v187(v485)), v220(v187(v485)), v220(v187(v486))) !== false ? v99(v484, v238(v485), v238(v486)) : false)}}, v99f = made(v99, 3)   // solve
const v100 = (v487, v488, v489, v490) => {if (v201(v488, v489, v490) !== false) {return true} else {if ((v182(v200(v489), "stuck") !== false ? (v182(v183(direct(v491(v489))(0)), "symbol") !== false ? v184(v492(direct(v491(v489))(0), v229(v488, v490, 0))) : false) : false) !== false) {v74(v487, direct(v491(v489))(0), v490); return true} else {return (true !== false ? v191(v487, v203("this pattern is for ", v203(v228(v229(v488, v490, 0)), v203(", not ", v228(v229(v488, v489, 0)))))) : undefined)}}}, v100f = made(v100, 4)   // solve_one
const v101 = (v494, v495) => {return direct(direct(v208(v200(v495), "makes", made((v496, v497) => {return v497}, 2)))(v494))(v495)}, v101f = made(v101, 2)   // what_makes
const v102 = (v498) => {return v180(v203(v186(v498), "%all"))}, v102f = made(v102, 1)   // siblings_of
const v103 = (v499) => {return v180(v203(v186(v499), "%con"))}, v103f = made(v103, 1)   // facts_of
const v104 = (v500) => {return v180(v203(v186(v500), "%view"))}, v104f = made(v104, 1)   // view_of
const v105 = (v501, v502) => {const v503 = v67(v501, v238(v502), list()); (v185(v15(v503)) !== false ? v191(v501, "expected data D:") : false); const v504 = v336(v5(v503), v238(v238(v190(1, v187(v15(v503)))))); v49(v5(v503), v2(v504)); const v505 = v70(v14(v503), v45(v2(v504))); const v506 = v196(v501, v505); const v507 = v211(v48(v501, "U", v20(v107(v506, list())))); const v508 = v56(v187(v502)); v59(v501, v187(v502), v508, v506, v510(v506, v508, list(v507))); const v509 = v217(direct(direct(direct(direct(direct((v511 ??= value(symbol("constructor"))))(v501))(v5(v503)))(v14(v503)))(v508))(v507), (v185(v3(v504)) !== false ? list() : v238(v187(v3(v504))))); v254(v501, v102(v508), v217((v512 ??= value(symbol("sibling"))), v509)); v254(v501, v104(v508), made((v513) => {return v513}, 1)); return v1(v262(list(v180("%begin"), v106(v508, v505, list(v507)), v88(v104(v508), v294(v180("v"), v180("v")))), v217((v514 ??= value(symbol("its_code"))), v509)), list())}, v105f = made(v105, 2)   // data_type
const v106 = (v515, v516, v517) => {return v88(v515, list(list(list(v414("rigid"), v516), list(v180("%constant"), v515)), v297(v517)))}, v106f = made(v106, 3)   // rigid_code
const v107 = (v518, v519) => {if (v182(v200(v518), "Π") !== false) {const v520 = v57(v11(v518)); return v107(direct(v225(v518))(v520), v262(v519, list(v521(v11(v518), v520))))} else {return (true !== false ? v19(v518, v519) : undefined)}}, v107f = made(v107, 2)   // unroll
const v108 = (v522, v523, v524, v525, v526, v527) => {const v528 = v238(v238(v190(1, v527))); ((() => {const v537 = (v182(v195(v528), 2) !== false ? v182(v200(v66(v528)), v180("block")) : false); if (v537 !== false) {return v537} else {return v191(v522, "expected c : type")}})()); const v529 = v284(v523, v190(1, v66(v528))); const v530 = v70(v524, v45(v529)); const v531 = v196(v522, v530); const v532 = v107(v531, list()); const v533 = v101(v522, v20(v532)); const v534 = (v538) => {return v539(v374(v195(v524), v538), 0)}; const v535 = v277(v195(v524), v21(v532)); (v275(v526, v49(v523, v529)) !== false ? v191(v522, v203(v186(v187(v528)), v203(" is too big for U ", v240(v526)))) : false); (v409(made((v540) => {return v184(v109(v525, v219(v540)))}, 1), v535) !== false ? v191(v522, "a constructor can't take functions from its own data type") : false); ((() => {const v541 = (v182(v200(v533), "made") !== false ? (v182(v472(v533), v525) !== false ? v182(v534(v473(v533)), v534(v21(v532))) : false) : false); if (v541 !== false) {return v541} else {return v191(v522, v203("a constructor must make its own data type, not ", v204(v533)))}})()); const v536 = v56(v187(v528)); v59(v522, v187(v528), v536, v531, v510(v531, v536, list(v195(v524), v531))); v254(v522, v103(v187(v528)), v34(v536, v195(v524), v531, v525)); return v39(v542(v536, v195(v535)), v106(v536, v530, list(v195(v524), v530)))}, v108f = made(v108, 6)   // constructor
const v109 = (v543, v544) => {if (v182(v200(v544), "Π") !== false) {return (v184(v492(v543, v229((v202 ??= value(symbol("type"))), v11(v544), 0))) !== false ? v109(v543, direct(v225(v544))(v57(v11(v544)))) : false)} else {return (true !== false ? v184(v409(direct((v545 ??= value(symbol("mentions"))))(v543), ((v182(v200(v544), "made") !== false ? v182(v472(v544), v543) : false) !== false ? v539(v473(v544), 0) : list(v229((v202 ??= value(symbol("type"))), v544, 0))))) : undefined)}}, v109f = made(v109, 2)   // positive
let v113
let v115
const v180 = direct(primitive(symbol("string->symbol")))
const v182 = direct(primitive(symbol("equal?")))
const v183 = direct(primitive(symbol("kind")))
const v184 = (v546) => {return v547(v546, false)}, v184f = made(v184, 1)   // not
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
const v217 = (v548, v549) => {if (v185(v549) !== false) {return null} else {return v268(direct(v548)(v187(v549)), v217(v548, v238(v549)))}}, v217f = made(v217, 1)   // map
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
const v261 = direct(value(symbol("enter")), 1)
const v262 = (v550, v551) => {if (v185(v550) !== false) {return v551} else {return v268(v187(v550), v262(v238(v550), v551))}}, v262f = made(v262, 1)   // append
const v265 = direct(value(symbol("known")), 2)
const v267 = direct(value(symbol("put")), 3)
const v268 = direct(primitive(symbol("cons")))
const v269 = direct(primitive(symbol("eval")))
const v272 = direct(primitive(symbol("-")))
const v275 = direct(primitive(symbol("<")))
const v276 = direct(value(symbol("symbolic")), 1)
const v277 = direct(value(symbol("drop")), 2)
const v284 = direct(value(symbol("group")), 2)
const v294 = direct(value(symbol("lambda")), 2)
const v297 = direct(value(symbol("data")), 1)
const v312 = direct(primitive(symbol("extend")))
const v315 = direct(primitive(symbol("bound?")))
let v317
const v327 = direct(value(symbol("term")), 2)
const v336 = direct(value(symbol("fruit")), 2)
let v343
const v355 = direct(value(symbol("larger")), 2)
let v359
const v374 = direct(value(symbol("take")), 2)
let v386
let v400
const v404 = direct(value(symbol("terminates")), 2)
const v405 = direct(value(symbol("concat")), 1)
const v407 = direct(value(symbol("call_sizes")), 3)
const v408 = (v552, v553) => {if (v185(v553) !== false) {return null} else {if (direct(v552)(v187(v553)) !== false) {return v268(v187(v553), v408(v552, v238(v553)))} else {if (true !== false) {return v408(v552, v238(v553))} else {return undefined}}}}, v408f = made(v408, 1)   // filter
const v409 = (v554, v555) => {if (v185(v555) !== false) {return false} else {return ((v556) => v556 !== false ? v556 : v409(v554, v238(v555)))(direct(v554)(v187(v555)))}}, v409f = made(v409, 1)   // any
const v412 = direct(value(symbol("covers")), 1)
let v413
const v414 = direct(value(symbol("builtin")), 1)
let v415
const v426 = direct(value(symbol("expression")), 2)
let v428
const v431 = direct(value(symbol("whole")), 1)
const v433 = direct(value(symbol("inner")), 1)
const v434 = direct(value(symbol("view")), 1)
const v456 = direct(value(symbol("argument_tree")), 2)
let v457
const v472 = direct(value(symbol("atom")), 1)
const v473 = direct(value(symbol("operands")), 1)
let v474
const v476 = direct(value(symbol("call")), 3)
let v477
const v478 = direct(value(symbol("constructor_shape")), 5)
const v491 = direct(value(symbol("unstuck")), 1)
const v492 = direct(value(symbol("mentions")), 2)
const v510 = direct(value(symbol("rigid")), 3)
let v511
let v512
let v514
const v521 = direct(value(symbol("argument")), 2)
const v539 = direct(value(symbol("codes")), 2)
const v542 = direct(value(symbol("alternative")), 2)
let v545
const v547 = direct(primitive(symbol("eq?")))
return {"positive": v109f, "constructor": v108f, "unroll": v107f, "rigid_code": v106f, "data_type": v105f, "view_of": v104f, "facts_of": v103f, "siblings_of": v102f, "what_makes": v101f, "solve_one": v100f, "solve": v99f, "applied": v98f, "instance": v97f, "constructed": v96f, "no_pattern": v95f, "pattern": v94f, "after": v93f, "patterns": v92f, "pattern_code": v91f, "one_case": v90f, "by_cases": v89f, "defined": v88f, "finish": v87f, "cut": v86f, "split_line": v85f, "definition": v84f, "number": v83f, "call_function": v82f, "application": v81f, "function": v80f, "abstraction": v79f, "product": v78f, "universe": v77f, "under_binders": v76f, "reading": v75f, "decide": v74f, "decided": v73f, "kept": v72f, "call_of": v71f, "products": v70f, "lambdas": v69f, "named": v68f, "telescope": v67f, "last": v66f, "prefixed": v65f, "words": v64f, "locals": v63f, "coded": v62f, "assume": v61f, "symbol_of": v60f, "introduce": v59f, "constant": v58f, "someone": v57f, "unique": v56f, "infer": v55f, "as_value": v54f, "as_code": v53f, "shown": v52f, "level_in": v51f, "level_of": v50f, "level": v49f, "must_be": v48f, "expect": v47f, "value": v46f, "code": v45f, "type_of": v44f, "is_typed": v43f, "typed": v42f, "its_code": v41f, "sibling": v40f, "declared": v39f, "owner": v38f, "signature": v37f, "parameters": v36f, "maker": v35f, "facts": v34f, "left": v33f, "read_patterns": v32f, "respect": v31f, "tree": v30f, "variables": v29f, "shape": v28f, "read_pattern": v27f, "trees": v26f, "clause": v25f, "shapes": v24f, "body": v23f, "case": v22f, "inputs": v21f, "end": v20f, "unrolled": v19f, "equals": v18f, "before": v17f, "halves": v16f, "remaining": v15f, "binders": v14f, "opened": v13f, "rank": v12f, "domain": v11f, "binder": v10f, "its_sort": v9f, "local": v8f, "assumption": v7f, "own": v6f, "scope": v5f, "assumed": v4f, "unused": v3f, "result": v2f, "parsed": v1f}

