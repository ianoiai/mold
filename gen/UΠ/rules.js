// 260d34567d3cd0b37586d0651168fa2558f55014 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v117, v118) => {return list(v117, v118)}, v1f = made(v1, 2)   // parsed
const v2 = (v119) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v119)}, v2f = made(v2, 1)   // result
const v3 = (v121) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v121))}, v3f = made(v3, 1)   // unused
const v4 = (v123, v124) => {return list(v123, v124)}, v4f = made(v4, 2)   // assumed
const v5 = (v125) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v125)}, v5f = made(v5, 1)   // scope
const v6 = (v126) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v126))}, v6f = made(v6, 1)   // own
const v7 = (v127, v128) => {return list(v127, v128)}, v7f = made(v7, 2)   // assumption
const v8 = (v129) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v129)}, v8f = made(v8, 1)   // local
const v9 = (v130) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v130))}, v9f = made(v9, 1)   // its_sort
const v10 = (v131, v132, v133) => {return list(v131, v132, v133)}, v10f = made(v10, 3)   // binder
const v11 = (v134) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v134))}, v11f = made(v11, 1)   // domain
const v12 = (v135) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v135)))}, v12f = made(v12, 1)   // rank
const v13 = (v136, v137, v138) => {return list(v136, v137, v138)}, v13f = made(v13, 3)   // opened
const v14 = (v139) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v139))}, v14f = made(v14, 1)   // binders
const v15 = (v140) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v140)))}, v15f = made(v15, 1)   // remaining
const v16 = (v141, v142) => {return list(v141, v142)}, v16f = made(v16, 2)   // halves
const v17 = (v143) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v143)}, v17f = made(v17, 1)   // before
const v18 = (v144) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v144))}, v18f = made(v18, 1)   // equals
const v19 = (v145, v146) => {return list(v145, v146)}, v19f = made(v19, 2)   // unrolled
const v20 = (v147) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v147)}, v20f = made(v20, 1)   // end
const v21 = (v148) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v148))}, v21f = made(v21, 1)   // inputs
const v22 = (v149, v150, v151, v152) => {return list(v149, v150, v151, v152)}, v22f = made(v22, 4)   // case
const v23 = (v153) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v153)}, v23f = made(v23, 1)   // body
const v24 = (v154) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v154))}, v24f = made(v24, 1)   // shapes
const v25 = (v155) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v155)))}, v25f = made(v25, 1)   // clause
const v26 = (v156) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v156))))}, v26f = made(v26, 1)   // trees
const v27 = (v157, v158, v159, v160, v161) => {return list(v157, v158, v159, v160, v161)}, v27f = made(v27, 5)   // read_pattern
const v28 = (v162) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v162))}, v28f = made(v28, 1)   // shape
const v29 = (v163) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v163)))}, v29f = made(v29, 1)   // variables
const v30 = (v164) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v164))))}, v30f = made(v30, 1)   // tree
const v31 = (v165) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v165)))))}, v31f = made(v31, 1)   // respect
const v32 = (v166, v167, v168, v169, v170, v171) => {return list(v166, v167, v168, v169, v170, v171)}, v32f = made(v32, 6)   // read_patterns
const v33 = (v172) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v172))))))}, v33f = made(v33, 1)   // left
const v34 = (v173, v174, v175, v176) => {return list(v173, v174, v175, v176)}, v34f = made(v34, 4)   // facts
const v35 = (v177) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v177)}, v35f = made(v35, 1)   // maker
const v36 = (v178) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v178))}, v36f = made(v36, 1)   // parameters
const v37 = (v179) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v179)))}, v37f = made(v37, 1)   // signature
const v38 = (v180) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v180))))}, v38f = made(v38, 1)   // owner
const v39 = (v181, v182) => {return list(v181, v182)}, v39f = made(v39, 2)   // declared
const v40 = (v183) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v183)}, v40f = made(v40, 1)   // sibling
const v41 = (v184) => {return direct((v120 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v122 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v184))}, v41f = made(v41, 1)   // its_code
const v42 = (v185, v186) => {return list(v187("%typed"), v186, v185)}, v42f = made(v42, 2)   // typed
const v43 = (v188) => {return (v189(v190(v188), "list") !== false ? (v191(v192(v188)) !== false ? v189(v193(v194(v188)), "%typed") : false) : false)}, v43f = made(v43, 1)   // is_typed
const v44 = (v195, v196) => {if (v43(v196) !== false) {return v197(1, v196)} else {return v198(v195, "untyped expression")}}, v44f = made(v44, 2)   // type_of
const v45 = (v199) => {return v197(2, v199)}, v45f = made(v45, 1)   // code
const v46 = (v200, v201) => {if (v189(v202(v201), 4) !== false) {return direct(v197(3, v201))(v200)} else {return v203(v200, v45(v201))}}, v46f = made(v46, 2)   // value
const v47 = (v204, v205, v206) => {if (v189(v207(v44(v204, v206)), "hole") !== false) {return direct(direct(v197(1, v44(v204, v206)))(v204))(v205)} else {if (v208((v209 ??= value(symbol("type"))), v205, v44(v204, v206)) !== false) {return v206} else {return (true !== false ? v198(v204, v210("expected ", v210(v211(v205), v210(", got ", v211(v44(v204, v206)))))) : undefined)}}}, v47f = made(v47, 3)   // expect
const v48 = (v212, v213, v214) => {if (v189(v207(v214), v213) !== false) {return v214} else {return v198(v212, v210("not ", v210(v215(v213, "wrong", "a type"), v210(": this has type ", v211(v214)))))}}, v48f = made(v48, 3)   // must_be
const v49 = (v216, v217) => {return v218(v48(v216, "U", v44(v216, v217)))}, v49f = made(v49, 2)   // level
const v50 = (v219) => {if (v189(v207(v219), "U") !== false) {return v220(v218(v219), 1)} else {if (v189(v207(v219), "made") !== false) {return v194(v221(v219))} else {if (v189(v207(v219), "stuck") !== false) {return v218(v222(v219))} else {return (true !== false ? v223(v224(made((v225) => {return v51(v226(v225), v227(v225))}, 1), v228(v219))) : undefined)}}}}, v50f = made(v50, 1)   // level_of
const v51 = (v229, v230) => {if (v189(v207(v229), "U") !== false) {return v50(v230)} else {if (v189(v207(v229), "Π") !== false) {const v231 = v57(v11(v229)); return v51(direct(v232(v229))(v231), direct(v230)(v231))} else {return (true !== false ? 0 : undefined)}}}, v51f = made(v51, 2)   // level_in
const v52 = (v233, v234) => {if (v43(v234) !== false) {return v210(v235(v236(v197(1, v234), v46(v233, v234), 0)), v210(" : ", v211(v197(1, v234))))} else {return v234}}, v52f = made(v52, 2)   // shown
const v53 = (v237) => {if (v43(v237) !== false) {return v45(v237)} else {return v237}}, v53f = made(v53, 1)   // as_code
const v54 = (v238, v239) => {if (v43(v239) !== false) {return v46(v238, v239)} else {return v239}}, v54f = made(v54, 2)   // as_value
const v55 = (v240, v241, v242, v243) => {if (v189(v242, "") !== false) {return direct(v243)(v44(v240, v241))} else {return v244(v243, v245(v48(v240, v242, v44(v240, v241))))}}, v55f = made(v55, 4)   // infer
const v56 = (v246) => {return v187(v210(v193(v246), v210("%", v247(v248(0)))))}, v56f = made(v56, 1)   // unique
const v57 = (v249) => {return v250(v249, v56(v187("y")))}, v57f = made(v57, 1)   // someone
const v58 = (v251, v252, v253) => {return v1(v251, v253)}, v58f = made(v58, 3)   // constant
const v59 = (v254, v255, v256, v257, v258) => {v259(v254, v255, direct((v260 ??= value(symbol("constant"))))(v42(v256, v257))); v261(v254, v60(v255), v256); v261(v254, v256, v258); return v262((v263 ??= value(symbol("typings"))), v256, v257)}, v59f = made(v59, 5)   // introduce
const v60 = (v264) => {return v187(v210(v193(v264), "%is"))}, v60f = made(v60, 1)   // symbol_of
const v61 = (v265, v266, v267) => {const v268 = v270(v265); const v269 = v56(v266); v59(v268, v266, v269, v267, v250(v267, v269)); v261(v268, v187("%locals"), v271(v63(v265), list(v7(v269, v267)))); return v4(v268, v269)}, v61f = made(v61, 3)   // assume
const v62 = (v272, v273) => {if (v274(v272, v187("%codes")) !== false) {const v275 = v203(v272, v187("%codes")); return v262(v275, v187("codes"), v276(v273, v277(v187("codes"), v275)))} else {return v273}}, v62f = made(v62, 2)   // coded
const v63 = (v278) => {if (v274(v278, v187("%locals")) !== false) {return v203(v278, v187("%locals"))} else {return list()}}, v63f = made(v63, 1)   // locals
const v64 = (v279) => {if (v189(v190(v279), "list") !== false) {return v65(v245(v245(v197(1, v279))))} else {if (v189(v190(v279), "number") !== false) {if (v189(v279, 0) !== false) {return list(v187("zero"))} else {return list(v187("suc"), v280(v279, 1))}} else {return (true !== false ? list(v279) : undefined)}}}, v64f = made(v64, 1)   // words
const v65 = (v281) => {if (((() => {const v282 = v283(v202(v281), 3); if (v282 !== false) {return v282} else {return v191((v189(v190(v197(1, v281)), "symbol") !== false ? v284(v193(v197(1, v281))) : false))}})()) !== false) {return v281} else {return (true !== false ? list(v197(1, v281), v194(v281), (v189(v202(v281), 3) !== false ? v197(2, v281) : list(v187("parens"), v271(list(v187("group"), 0), v285(2, v281))))) : undefined)}}, v65f = made(v65, 1)   // prefixed
const v66 = (v286) => {if (v192(v245(v286)) !== false) {return v194(v286)} else {return v66(v245(v286))}}, v66f = made(v66, 1)   // last
const v67 = (v287, v288, v289) => {if (((() => {const v290 = v192(v288); if (v290 !== false) {return v290} else {return v191(v189(v207(v66(v64(v194(v288)))), v187("block")))}})()) !== false) {return v13(v287, v289, v288)} else {const v291 = v292(v287, v197(1, v66(v64(v194(v288))))); const v293 = v68(v287, v64(v194(v288)), v291, v49(v287, v291), v289); return v67(v5(v293), v245(v288), v14(v293))}}, v67f = made(v67, 3)   // telescope
const v68 = (v294, v295, v296, v297, v298) => {if (v192(v245(v295)) !== false) {return list(v294, v298)} else {return (true !== false ? ((() => {const v299 = v61(v294, v194(v295), v46(v294, v296)); return v68(v5(v299), v245(v295), v296, v297, v271(v298, list(v10(v6(v299), v45(v296), v297))))})()) : undefined)}}, v68f = made(v68, 5)   // named
const v69 = (v300, v301) => {if (v192(v300) !== false) {return v301} else {return v302(v8(v194(v300)), v69(v245(v300), v301))}}, v69f = made(v69, 2)   // lambdas
const v70 = (v303, v304) => {if (v192(v303) !== false) {return v304} else {return v305(list("Π", v11(v194(v303)), v302(v8(v194(v303)), v70(v245(v303), v304))))}}, v70f = made(v70, 2)   // products
const v71 = (v306, v307, v308, v309) => {const v310 = v46(v306, v308); const v311 = list(v45(v307), v45(v308)); return v271(v42(v311, direct(v309)(v310)), list(v72(v306, v311, made((v312) => {return direct(v46(v306, v307))(v310)}, 1))))}, v71f = made(v71, 4)   // call_of
const v72 = (v313, v314, v315) => {const v316 = v73(0); const v317 = v320(false); const v318 = v187("v"); const v319 = (v321) => {if (v191((v189(v321, v313) !== false ? v189(v73(0), v316) : false)) !== false) {return v203(v321, v314)} else {return (true !== false ? ((() => {(v323(v318, v317) !== false ? false : v262(v317, v318, direct(v315)(0))); return v277(v318, v317)})()) : undefined)}}; return made(v319, 1)}, v72f = made(v72, 3)   // kept
const v73 = (v324) => {return v277(v187("n"), (v325 ??= value(symbol("decisions"))))}, v73f = made(v73, 1)   // decided
const v74 = (v326, v327, v328) => {v262((v325 ??= value(symbol("decisions"))), v187("n"), v220(v73(0), 1)); return v261(v326, v327, v328)}, v74f = made(v74, 3)   // decide
const v75 = (v330, v331, v332, v333) => {if (v189(v330, 0) !== false) {return v1(direct(v331)(v332), v333)} else {const v334 = v335(v332, v333); return v75(v280(v330, 1), made((v336) => {return direct(direct(v331)(v332))(v2(v334))}, 1), v332, v3(v334))}}, v75f = made(v75, 4)   // reading
const v76 = (v337, v338, v339) => {const v340 = v67(v338, v339, list()); if (((() => {const v341 = v192(v14(v340)); if (v341 !== false) {return v341} else {return ((() => {const v342 = v192(v15(v340)); if (v342 !== false) {return v342} else {return v191(v189(v193(v194(v15(v340))), "→"))}})())}})()) !== false) {return v198(v338, "expected (x : A) →")} else {const v343 = v344(v5(v340), v245(v15(v340))); return v1(direct(direct(direct(direct(v337)(v338))(v5(v340)))(v14(v340)))(v2(v343)), v3(v343))}}, v76f = made(v76, 3)   // under_binders
const v77 = (v345, v346) => {return v1(v42(v305(list("U", v194(v346))), list("U", v220(v194(v346), 1))), v245(v346))}, v77f = made(v77, 2)   // universe
const v78 = (v347, v348, v349, v350) => {return v42(v70(v349, v45(v350)), list("U", v223(v276(v49(v348, v350), v224((v351 ??= value(symbol("rank"))), v349)))))}, v78f = made(v78, 4)   // product
const v79 = (v352, v353, v354, v355) => {return v42(v69(v354, v45(v355)), v203(v352, v70(v354, v236((v209 ??= value(symbol("type"))), v44(v353, v355), 0))))}, v79f = made(v79, 4)   // abstraction
const v80 = (v356, v357, v358) => {v49(v356, v358); return v81(v356, "Π", list(), list(v357, v42(v302(v187("_"), v45(v358)), list("Π", v46(v356, v357), made((v359) => {return v44(v356, v358)}, 1)))))}, v80f = made(v80, 3)   // function
const v81 = (v360, v361, v362, v363) => {if (v192(v363) !== false) {const v364 = v305(v276(v361, v224((v365 ??= value(symbol("code"))), v362))); return v42(v364, list("U", v50(v203(v360, v364))))} else {return (true !== false ? v81(v360, v361, v271(v362, list(v83(v360, v226(v197(v202(v362), v82(v360, v361, v362, v363))), v194(v363)))), v245(v363)) : undefined)}}, v81f = made(v81, 4)   // formed
const v82 = (v366, v367, v368, v369) => {return v228(v203(v366, v305(v276(v367, v271(v224((v365 ??= value(symbol("code"))), v368), v224(made((v370) => {return v371(list())}, 1), v369))))))}, v82f = made(v82, 4)   // arguments_of
const v83 = (v372, v373, v374) => {if (v84(v373) !== false) {v49(v372, v374); return v374} else {if (v85(v373, v44(v372, v374)) !== false) {return v374} else {return v47(v372, v373, v374)}}}, v83f = made(v83, 3)   // fitting
const v84 = (v376) => {return (v189(v207(v376), "U") !== false ? v189(v218(v376), "any") : false)}, v84f = made(v84, 1)   // is_any
const v85 = (v377, v378) => {if (v84(v377) !== false) {return v189(v207(v378), "U")} else {if ((v189(v207(v377), "Π") !== false ? v189(v207(v378), "Π") : false) !== false) {return (v208((v209 ??= value(symbol("type"))), v11(v377), v11(v378)) !== false ? ((() => {const v379 = v57(v11(v377)); return v85(direct(v232(v377))(v379), direct(v232(v378))(v379))})()) : false)} else {return (true !== false ? v208((v209 ??= value(symbol("type"))), v377, v378) : undefined)}}}, v85f = made(v85, 2)   // fits
const v86 = (v380, v381) => {return direct(direct((v382 ??= value(symbol("reading"))))(v381))(made((v383) => {return v87(v381, list(), direct(direct(direct((v384 ??= value(symbol("formed"))))(v383))(v380))(list()))}, 1))}, v86f = made(v86, 2)   // forming
const v87 = (v385, v386, v387) => {if (v189(v385, 0) !== false) {return direct(v387)(v386)} else {return made((v388) => {return v87(v280(v385, 1), v271(v386, list(v388)), v387)}, 1)}}, v87f = made(v87, 3)   // collected
const v88 = (v389, v390, v391) => {return direct(direct(direct(v215(v207(v44(v389, v390)), "apply", (v392 ??= value(symbol("call_function")))))(v389))(v390))(v391)}, v88f = made(v88, 3)   // application
const v89 = (v393, v394, v395) => {return v55(v393, v394, "Π", made((v396, v397) => {const v398 = v47(v393, v396, v395); return v71(v393, v394, v398, v397)}, 2))}, v89f = made(v89, 3)   // call_function
const v90 = (v399, v400) => {if (v191(v189(v190(v400), "number")) !== false) {return v198(v399, "only numbers can be written here")} else {if (v189(v400, 0) !== false) {return v2(v335(v399, list(v187("zero"))))} else {return (true !== false ? v88(v399, v2(v335(v399, list(v187("suc")))), v90(v399, v280(v400, 1))) : undefined)}}}, v90f = made(v90, 2)   // number
const v91 = (v401, v402) => {const v403 = v92(v245(v66(v402))); const v404 = v344(v401, v245(v245(v194(v403)))); v49(v401, v2(v404)); const v405 = v46(v401, v2(v404)); if (v191(v192(v3(v404))) !== false) {return v96(v401, v194(v402), v45(v2(v404)), v405, v245(v194(v3(v404))))} else {if (v189(v202(v403), 2) !== false) {return v94(v401, v194(v402), v56(v194(v402)), v405, v45(v47(v401, v405, v292(v401, v197(1, v403)))))} else {return v198(v401, "expected def x : A = a")}}}, v91f = made(v91, 2)   // definition
const v92 = (v406) => {if ((v192(v245(v406)) !== false ? v191(v192(v18(v93(v194(v406))))) : false) !== false) {return list(v17(v93(v194(v406))), v271(v407(2, v194(v406)), v245(v18(v93(v194(v406))))))} else {return (true !== false ? v406 : undefined)}}, v92f = made(v92, 1)   // split_line
const v93 = (v408) => {if (((() => {const v409 = v192(v408); if (v409 !== false) {return v409} else {return v189(v193(v194(v408)), "=")}})()) !== false) {return v16(list(), v408)} else {return (true !== false ? ((() => {const v410 = v93(v245(v408)); return v16(v276(v194(v408), v17(v410)), v18(v410))})()) : undefined)}}, v93f = made(v93, 1)   // cut
const v94 = (v411, v412, v413, v414, v415) => {v59(v411, v412, v413, v414, v203(v411, v415)); return v1(v95(v413, v415), list())}, v94f = made(v94, 5)   // finish
const v95 = (v416, v417) => {v262((v419 ??= value(symbol("program"))), v416, v417); return list(v187("%define"), v416, v417)}, v95f = made(v95, 2)   // defined
const v96 = (v420, v421, v422, v423, v424) => {const v425 = v56(v421); const v426 = v270(v420); v59(v426, v421, v425, v423, v250(v423, v425)); const v427 = v224(direct(direct((v433 ??= value(symbol("one_case"))))(v426))(v422), v424); const v428 = (v434) => {return v191(v189(v190(v23(v434)), "function"))}; const v429 = v202(v26(v194(v427))); const v430 = (v435) => {return ((() => {const v436 = v437(v429, v438(v224(made((v439) => {return v440(v425, v26(v439), v23(v439))}, 1), v435))); if (v436 !== false) {return v436} else {return v198(v420, v210(v193(v421), " might not terminate"))}})())}; const v431 = v441(made(v428, 1), v427); (v442(made((v443) => {return v191(v189(v202(v26(v443)), v429))}, 1), v427) !== false ? v198(v420, "every case needs the same number of patterns") : false); ((() => {const v444 = v445(v224((v446 ??= value(symbol("shapes"))), v427)); if (v444 !== false) {return v444} else {return v198(v420, v210(v193(v421), " doesn't cover every case"))}})()); v430(v431); const v432 = list(list(list(list(list(v447("clauses"), list(v187("%constant"), v425)), v429), v305(v224((v448 ??= value(symbol("clause"))), v431))), v305(list())), v422); v74(v426, v425, v203(v420, v432)); v261(v420, v425, v203(v420, v432)); v430(v271(v431, v224(made((v449) => {return v22(direct(v23(v449))(v203(v420, v425)), v24(v449), list(), v26(v449))}, 1), v441(made((v450) => {return v191(v428(v450))}, 1), v427)))); return v94(v420, v421, v425, v423, v432)}, v96f = made(v96, 5)   // by_cases
const v97 = (v451, v452, v453) => {const v454 = v93(v245(v245(v197(1, v453)))); (v192(v18(v454)) !== false ? v198(v451, "a case needs an =") : false); const v455 = v99(v451, v452, v17(v454), list(), list(), list()); const v456 = v5(v455); const v457 = (v458) => {return v45(v47(v456, v458, v459(v456, v245(v18(v454)))))}; if (v192(v31(v455)) !== false) {const v460 = v457(v203(v456, v33(v455))); return v22(v460, v24(v455), v305(list(v305(v224((v461 ??= value(symbol("pattern_code"))), v24(v455))), v69(v29(v455), v460))), v26(v455))} else {return v22(made((v462) => {return v457(direct(v31(v455))(v244(v462, v224(made((v463) => {return v203(v456, v464(v463))}, 1), v407(v280(v202(v26(v455)), 1), v26(v455))))))}, 1), v24(v455), list(), v26(v455))}}, v97f = made(v97, 3)   // one_case
const v98 = (v465) => {if (v189(v465, "x") !== false) {return v465} else {if (v189(v35(v465), "other") !== false) {return v197(1, v465)} else {return v305(list(list(v187("%constant"), v35(v465)), v36(v465), v305(v224((v461 ??= value(symbol("pattern_code"))), v466(v465))), v467(v465)))}}}, v98f = made(v98, 1)   // pattern_code
const v99 = (v468, v469, v470, v471, v472, v473) => {if (v192(v470) !== false) {return v32(v468, v472, v473, v471, list(), v469)} else {if (v191(v189(v207(v203(v468, v469)), "Π")) !== false) {return v198(v468, v210("too many patterns for ", v211(v203(v468, v469))))} else {return (true !== false ? v100(v468, v469, v470, v471, v472, v473, v101(v468, v11(v203(v468, v469)), v194(v470))) : undefined)}}}, v99f = made(v99, 6)   // patterns
const v100 = (v474, v475, v476, v477, v478, v479, v480) => {const v481 = v5(v480); const v482 = v232(v203(v481, v475)); const v483 = (v484) => {return v99(v481, v484, v245(v476), v271(v477, list(v30(v480))), v271(v478, list(v28(v480))), v271(v479, v29(v480)))}; if (v192(v31(v480)) !== false) {return v483(v236((v209 ??= value(symbol("type"))), direct(v482)(v203(v481, v464(v30(v480)))), 0))} else {if (v192(v245(v476)) !== false) {return v32(v481, v271(v478, list(v28(v480))), v479, v271(v477, list(v30(v480))), direct(v31(v480))(v482), v475)} else {return v198(v474, "a case for a constructor to respect must have it as the last pattern")}}}, v100f = made(v100, 7)   // after
const v101 = (v485, v486, v487) => {if ((v189(v190(v194(v64(v487))), "symbol") !== false ? v274(v485, v110(v194(v64(v487)))) : false) !== false) {return v103(v485, v486, v203(v485, v110(v194(v64(v487)))), v245(v64(v487)))} else {if (v189(v190(v487), "symbol") !== false) {const v488 = v61(v485, v487, v486); return v27(v5(v488), "x", list(list(v6(v488))), v489(v6(v488), list()), list())} else {return (true !== false ? direct(direct(direct(v215(v207(v486), "pattern", (v490 ??= value(symbol("no_pattern")))))(v485))(v486))(v487) : undefined)}}}, v101f = made(v101, 3)   // pattern
const v102 = (v491, v492, v493) => {return v198(v491, v210("not a pattern for ", v211(v492)))}, v102f = made(v102, 3)   // no_pattern
const v103 = (v494, v495, v496, v497) => {((() => {const v504 = (v189(v207(v495), "made") !== false ? v189(v505(v495), v38(v496)) : false); if (v504 !== false) {return v504} else {return v198(v494, v210("not a pattern for ", v211(v495)))}})()); const v498 = v407(v36(v496), v506(v495)); const v499 = v99(v494, v236((v209 ??= value(symbol("type"))), v104(v37(v496), v224((v507 ??= value(symbol("worth"))), v498)), 0), v497, list(), list(), list()); const v500 = v5(v499); ((() => {const v508 = v192(v31(v499)); if (v508 !== false) {return v508} else {return v198(v494, "a case for a constructor to respect can't be inside another pattern")}})()); const v501 = v203(v500, v33(v499)); (v189(v207(v501), "Π") !== false ? v198(v494, "this constructor needs more patterns") : false); v106(v500, v506(v495), v506(v108(v494, v501))); const v502 = v105(v509(v35(v496), v498, 0), v224((v510 ??= value(symbol("whole"))), v26(v499))); const v503 = v511(v35(v496), v36(v496), v24(v499), v111(v38(v496)), v203(v494, v109(v38(v496)))); return v27(v500, v503, v29(v499), v489(v502, v26(v499)), direct(v215(v207(v501), "respects", made((v512) => {return list()}, 1)))(v501))}, v103f = made(v103, 4)   // constructed
const v104 = (v513, v514) => {if (v192(v514) !== false) {return v513} else {return v104(direct(v232(v513))(v194(v514)), v245(v514))}}, v104f = made(v104, 2)   // instance
const v105 = (v515, v516) => {if (v192(v516) !== false) {return v515} else {return v105(list(v515, v194(v516)), v245(v516))}}, v105f = made(v105, 2)   // applied
const v106 = (v517, v518, v519) => {if (v192(v518) !== false) {return true} else {return (v107(v517, v226(v194(v518)), v227(v194(v518)), v227(v194(v519))) !== false ? v106(v517, v245(v518), v245(v519)) : false)}}, v106f = made(v106, 3)   // solve
const v107 = (v520, v521, v522, v523) => {if (v208(v521, v522, v523) !== false) {return true} else {if ((v189(v207(v522), "stuck") !== false ? (v189(v190(direct(v524(v522))(0)), "symbol") !== false ? v191(v525(direct(v524(v522))(0), v236(v521, v523, 0))) : false) : false) !== false) {v74(v520, direct(v524(v522))(0), v523); return true} else {return (true !== false ? v198(v520, v210("this pattern is for ", v210(v235(v236(v521, v523, 0)), v210(", not ", v235(v236(v521, v522, 0)))))) : undefined)}}}, v107f = made(v107, 4)   // solve_one
const v108 = (v527, v528) => {return direct(direct(v215(v207(v528), "makes", made((v529, v530) => {return v530}, 2)))(v527))(v528)}, v108f = made(v108, 2)   // what_makes
const v109 = (v531) => {return v187(v210(v193(v531), "%all"))}, v109f = made(v109, 1)   // siblings_of
const v110 = (v532) => {return v187(v210(v193(v532), "%con"))}, v110f = made(v110, 1)   // facts_of
const v111 = (v533) => {return v187(v210(v193(v533), "%view"))}, v111f = made(v111, 1)   // view_of
const v112 = (v534, v535) => {const v536 = v67(v534, v245(v535), list()); (v192(v15(v536)) !== false ? v198(v534, "expected data D:") : false); const v537 = v344(v5(v536), v245(v245(v197(1, v194(v15(v536)))))); v49(v5(v536), v2(v537)); const v538 = v70(v14(v536), v45(v2(v537))); const v539 = v203(v534, v538); const v540 = v218(v48(v534, "U", v20(v114(v539, list())))); const v541 = v56(v194(v535)); v59(v534, v194(v535), v541, v539, v543(v539, v541, list(v540))); const v542 = v224(direct(direct(direct(direct(direct((v544 ??= value(symbol("constructor"))))(v534))(v5(v536)))(v14(v536)))(v541))(v540), (v192(v3(v537)) !== false ? list() : v245(v194(v3(v537))))); v261(v534, v109(v541), v224((v545 ??= value(symbol("sibling"))), v542)); v261(v534, v111(v541), made((v546) => {return v546}, 1)); return v1(v271(list(v187("%begin"), v113(v541, v538, list(v540)), v95(v111(v541), v302(v187("v"), v187("v")))), v224((v547 ??= value(symbol("its_code"))), v542)), list())}, v112f = made(v112, 2)   // data_type
const v113 = (v548, v549, v550) => {return v95(v548, list(list(list(v447("rigid"), v549), list(v187("%constant"), v548)), v305(v550)))}, v113f = made(v113, 3)   // rigid_code
const v114 = (v551, v552) => {if (v189(v207(v551), "Π") !== false) {const v553 = v57(v11(v551)); return v114(direct(v232(v551))(v553), v271(v552, list(v554(v11(v551), v553))))} else {return (true !== false ? v19(v551, v552) : undefined)}}, v114f = made(v114, 2)   // unroll
const v115 = (v555, v556, v557, v558, v559, v560) => {const v561 = v245(v245(v197(1, v560))); ((() => {const v570 = (v189(v202(v561), 2) !== false ? v189(v207(v66(v561)), v187("block")) : false); if (v570 !== false) {return v570} else {return v198(v555, "expected c : type")}})()); const v562 = v292(v556, v197(1, v66(v561))); const v563 = v70(v557, v45(v562)); const v564 = v203(v555, v563); const v565 = v114(v564, list()); const v566 = v108(v555, v20(v565)); const v567 = (v571) => {return v572(v407(v202(v557), v571), 0)}; const v568 = v285(v202(v557), v21(v565)); (v283(v559, v49(v556, v562)) !== false ? v198(v555, v210(v193(v194(v561)), v210(" is too big for U ", v247(v559)))) : false); (v442(made((v573) => {return v191(v116(v558, v226(v573)))}, 1), v568) !== false ? v198(v555, "a constructor can't take functions from its own data type") : false); ((() => {const v574 = (v189(v207(v566), "made") !== false ? (v189(v505(v566), v558) !== false ? v189(v567(v506(v566)), v567(v21(v565))) : false) : false); if (v574 !== false) {return v574} else {return v198(v555, v210("a constructor must make its own data type, not ", v211(v566)))}})()); const v569 = v56(v194(v561)); v59(v555, v194(v561), v569, v564, v543(v564, v569, list(v202(v557), v564))); v261(v555, v110(v194(v561)), v34(v569, v202(v557), v564, v558)); return v39(v575(v569, v202(v568)), v113(v569, v563, list(v202(v557), v563)))}, v115f = made(v115, 6)   // constructor
const v116 = (v576, v577) => {if (v189(v207(v577), "Π") !== false) {return (v191(v525(v576, v236((v209 ??= value(symbol("type"))), v11(v577), 0))) !== false ? v116(v576, direct(v232(v577))(v57(v11(v577)))) : false)} else {return (true !== false ? v191(v442(direct((v578 ??= value(symbol("mentions"))))(v576), ((v189(v207(v577), "made") !== false ? v189(v505(v577), v576) : false) !== false ? v572(v506(v577), 0) : list(v236((v209 ??= value(symbol("type"))), v577, 0))))) : undefined)}}, v116f = made(v116, 2)   // positive
let v120
let v122
const v187 = direct(primitive(symbol("string->symbol")))
const v189 = direct(primitive(symbol("equal?")))
const v190 = direct(primitive(symbol("kind")))
const v191 = (v579) => {return v580(v579, false)}, v191f = made(v191, 1)   // not
const v192 = direct(primitive(symbol("null?")))
const v193 = direct(value(symbol("name")), 1)
const v194 = direct(primitive(symbol("car")))
const v197 = direct(value(symbol("at")), 2)
const v198 = direct(value(symbol("complain")), 2)
const v202 = direct(value(symbol("length")), 1)
const v203 = direct(value(symbol("evaluate")), 2)
const v207 = direct(value(symbol("tag")), 1)
const v208 = direct(value(symbol("equal")), 3)
let v209
const v210 = direct(primitive(symbol("string-append")))
const v211 = direct(value(symbol("type_text")), 1)
const v215 = direct(value(symbol("how")), 3)
const v218 = direct(value(symbol("index")), 1)
const v220 = direct(primitive(symbol("+")))
const v221 = direct(value(symbol("info")), 1)
const v222 = direct(value(symbol("its_type")), 1)
const v223 = direct(value(symbol("largest")), 1)
const v224 = (v581, v582) => {if (v192(v582) !== false) {return null} else {return v276(direct(v581)(v194(v582)), v224(v581, v245(v582)))}}, v224f = made(v224, 1)   // map
const v226 = direct(value(symbol("sort")), 1)
const v227 = direct(value(symbol("worth")), 1)
const v228 = direct(value(symbol("arguments")), 1)
const v232 = direct(value(symbol("family")), 1)
const v235 = direct(value(symbol("text")), 1)
const v236 = direct(value(symbol("quote")), 3)
const v244 = direct(value(symbol("give")), 2)
const v245 = direct(primitive(symbol("cdr")))
const v247 = direct(primitive(symbol("show")))
const v248 = direct(value(symbol("fresh")), 1)
const v250 = direct(value(symbol("variable_of")), 2)
const v259 = direct(value(symbol("declare")), 3)
let v260
const v261 = direct(value(symbol("assign")), 3)
const v262 = direct(value(symbol("put")), 3)
let v263
const v270 = direct(value(symbol("enter")), 1)
const v271 = (v583, v584) => {if (v192(v583) !== false) {return v584} else {return v276(v194(v583), v271(v245(v583), v584))}}, v271f = made(v271, 1)   // append
const v274 = direct(value(symbol("known")), 2)
const v276 = direct(primitive(symbol("cons")))
const v277 = direct(primitive(symbol("eval")))
const v280 = direct(primitive(symbol("-")))
const v283 = direct(primitive(symbol("<")))
const v284 = direct(value(symbol("symbolic")), 1)
const v285 = direct(value(symbol("drop")), 2)
const v292 = direct(value(symbol("group")), 2)
const v302 = direct(value(symbol("lambda")), 2)
const v305 = direct(value(symbol("data")), 1)
const v320 = direct(primitive(symbol("extend")))
const v323 = direct(primitive(symbol("bound?")))
let v325
const v335 = direct(value(symbol("term")), 2)
const v344 = direct(value(symbol("fruit")), 2)
let v351
let v365
const v371 = direct(value(symbol("as_constant")), 1)
let v382
let v384
let v392
const v407 = direct(value(symbol("take")), 2)
let v419
let v433
const v437 = direct(value(symbol("terminates")), 2)
const v438 = direct(value(symbol("concat")), 1)
const v440 = direct(value(symbol("call_sizes")), 3)
const v441 = (v585, v586) => {if (v192(v586) !== false) {return null} else {if (direct(v585)(v194(v586)) !== false) {return v276(v194(v586), v441(v585, v245(v586)))} else {if (true !== false) {return v441(v585, v245(v586))} else {return undefined}}}}, v441f = made(v441, 1)   // filter
const v442 = (v587, v588) => {if (v192(v588) !== false) {return false} else {return ((v589) => v589 !== false ? v589 : v442(v587, v245(v588)))(direct(v587)(v194(v588)))}}, v442f = made(v442, 1)   // any
const v445 = direct(value(symbol("covers")), 1)
let v446
const v447 = direct(value(symbol("builtin")), 1)
let v448
const v459 = direct(value(symbol("expression")), 2)
let v461
const v464 = direct(value(symbol("whole")), 1)
const v466 = direct(value(symbol("inner")), 1)
const v467 = direct(value(symbol("view")), 1)
const v489 = direct(value(symbol("argument_tree")), 2)
let v490
const v505 = direct(value(symbol("atom")), 1)
const v506 = direct(value(symbol("operands")), 1)
let v507
const v509 = direct(value(symbol("call")), 3)
let v510
const v511 = direct(value(symbol("constructor_shape")), 5)
const v524 = direct(value(symbol("unstuck")), 1)
const v525 = direct(value(symbol("mentions")), 2)
const v543 = direct(value(symbol("rigid")), 3)
let v544
let v545
let v547
const v554 = direct(value(symbol("argument")), 2)
const v572 = direct(value(symbol("codes")), 2)
const v575 = direct(value(symbol("alternative")), 2)
let v578
const v580 = direct(primitive(symbol("eq?")))
return {"positive": v116f, "constructor": v115f, "unroll": v114f, "rigid_code": v113f, "data_type": v112f, "view_of": v111f, "facts_of": v110f, "siblings_of": v109f, "what_makes": v108f, "solve_one": v107f, "solve": v106f, "applied": v105f, "instance": v104f, "constructed": v103f, "no_pattern": v102f, "pattern": v101f, "after": v100f, "patterns": v99f, "pattern_code": v98f, "one_case": v97f, "by_cases": v96f, "defined": v95f, "finish": v94f, "cut": v93f, "split_line": v92f, "definition": v91f, "number": v90f, "call_function": v89f, "application": v88f, "collected": v87f, "forming": v86f, "fits": v85f, "is_any": v84f, "fitting": v83f, "arguments_of": v82f, "formed": v81f, "function": v80f, "abstraction": v79f, "product": v78f, "universe": v77f, "under_binders": v76f, "reading": v75f, "decide": v74f, "decided": v73f, "kept": v72f, "call_of": v71f, "products": v70f, "lambdas": v69f, "named": v68f, "telescope": v67f, "last": v66f, "prefixed": v65f, "words": v64f, "locals": v63f, "coded": v62f, "assume": v61f, "symbol_of": v60f, "introduce": v59f, "constant": v58f, "someone": v57f, "unique": v56f, "infer": v55f, "as_value": v54f, "as_code": v53f, "shown": v52f, "level_in": v51f, "level_of": v50f, "level": v49f, "must_be": v48f, "expect": v47f, "value": v46f, "code": v45f, "type_of": v44f, "is_typed": v43f, "typed": v42f, "its_code": v41f, "sibling": v40f, "declared": v39f, "owner": v38f, "signature": v37f, "parameters": v36f, "maker": v35f, "facts": v34f, "left": v33f, "read_patterns": v32f, "respect": v31f, "tree": v30f, "variables": v29f, "shape": v28f, "read_pattern": v27f, "trees": v26f, "clause": v25f, "shapes": v24f, "body": v23f, "case": v22f, "inputs": v21f, "end": v20f, "unrolled": v19f, "equals": v18f, "before": v17f, "halves": v16f, "remaining": v15f, "binders": v14f, "opened": v13f, "rank": v12f, "domain": v11f, "binder": v10f, "its_sort": v9f, "local": v8f, "assumption": v7f, "own": v6f, "scope": v5f, "assumed": v4f, "unused": v3f, "result": v2f, "parsed": v1f}

