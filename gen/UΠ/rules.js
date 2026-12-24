// d37535588832c9f655b439af84c1222acdaddbdc digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v127, v128) => {return list(v127, v128)}, v1f = made(v1, 2)   // universe_type
const v2 = (v129) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v129)}, v2f = made(v2, 1)   // form
const v3 = (v131) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v131))}, v3f = made(v3, 1)   // index
const v4 = (v133, v134, v135) => {return list(v133, v134, v135)}, v4f = made(v4, 3)   // arrow
const v5 = (v136) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v136))}, v5f = made(v5, 1)   // domain
const v6 = (v137) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v137)))}, v6f = made(v6, 1)   // family
const v7 = (v138, v139, v140, v141) => {return list(v138, v139, v140, v141)}, v7f = made(v7, 4)   // made_value
const v8 = (v142) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v142))}, v8f = made(v8, 1)   // atom
const v9 = (v143) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v143)))}, v9f = made(v9, 1)   // operands
const v10 = (v144) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v144))))}, v10f = made(v10, 1)   // info
const v11 = (v145, v146, v147) => {return list(v145, v146, v147)}, v11f = made(v11, 3)   // stuck_value
const v12 = (v148) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v148))}, v12f = made(v12, 1)   // unstuck
const v13 = (v149) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v149)))}, v13f = made(v13, 1)   // its_type
const v14 = (v150, v151) => {return list(v150, v151)}, v14f = made(v14, 2)   // argument
const v15 = (v152) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v152)}, v15f = made(v15, 1)   // sort
const v16 = (v153) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v153))}, v16f = made(v16, 1)   // worth
const v17 = (v154, v155) => {return list(v154, v155)}, v17f = made(v17, 2)   // parsed
const v18 = (v156) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v156)}, v18f = made(v18, 1)   // result
const v19 = (v157) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v157))}, v19f = made(v19, 1)   // unused
const v20 = (v158, v159) => {return list(v158, v159)}, v20f = made(v20, 2)   // assumed
const v21 = (v160) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v160)}, v21f = made(v21, 1)   // scope
const v22 = (v161) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v161))}, v22f = made(v22, 1)   // own
const v23 = (v162, v163, v164) => {return list(v162, v163, v164)}, v23f = made(v23, 3)   // binder
const v24 = (v165) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v165)}, v24f = made(v24, 1)   // local
const v25 = (v166) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v166)))}, v25f = made(v25, 1)   // rank
const v26 = (v167, v168, v169) => {return list(v167, v168, v169)}, v26f = made(v26, 3)   // opened
const v27 = (v170) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v170))}, v27f = made(v27, 1)   // binders
const v28 = (v171) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v171)))}, v28f = made(v28, 1)   // remaining
const v29 = (v172, v173) => {return list(v172, v173)}, v29f = made(v29, 2)   // halves
const v30 = (v174) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v174)}, v30f = made(v30, 1)   // before
const v31 = (v175) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v175))}, v31f = made(v31, 1)   // equals
const v32 = (v176, v177) => {return list(v176, v177)}, v32f = made(v32, 2)   // unrolled
const v33 = (v178) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v178)}, v33f = made(v33, 1)   // end
const v34 = (v179) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v179))}, v34f = made(v34, 1)   // inputs
const v35 = (v180, v181, v182, v183) => {return list(v180, v181, v182, v183)}, v35f = made(v35, 4)   // case
const v36 = (v184) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v184)}, v36f = made(v36, 1)   // body
const v37 = (v185) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v185))}, v37f = made(v37, 1)   // shapes
const v38 = (v186) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v186)))}, v38f = made(v38, 1)   // clause
const v39 = (v187) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v187))))}, v39f = made(v39, 1)   // trees
const v40 = (v188, v189, v190, v191, v192) => {return list(v188, v189, v190, v191, v192)}, v40f = made(v40, 5)   // read_pattern
const v41 = (v193) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v193))}, v41f = made(v41, 1)   // shape
const v42 = (v194) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v194)))}, v42f = made(v42, 1)   // variables
const v43 = (v195) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v195))))}, v43f = made(v43, 1)   // tree
const v44 = (v196) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v196)))))}, v44f = made(v44, 1)   // respect
const v45 = (v197, v198, v199, v200, v201, v202) => {return list(v197, v198, v199, v200, v201, v202)}, v45f = made(v45, 6)   // read_patterns
const v46 = (v203) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v203))))))}, v46f = made(v46, 1)   // left
const v47 = (v204, v205, v206, v207, v208) => {return list(v204, v205, v206, v207, v208)}, v47f = made(v47, 5)   // constructor_shape
const v48 = (v209) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v209)}, v48f = made(v48, 1)   // maker
const v49 = (v210) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v210))}, v49f = made(v49, 1)   // parameters
const v50 = (v211) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v211)))}, v50f = made(v50, 1)   // inner
const v51 = (v212) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v212))))}, v51f = made(v51, 1)   // siblings
const v52 = (v213) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v213)))))}, v52f = made(v52, 1)   // view
const v53 = (v214, v215, v216, v217) => {return list(v214, v215, v216, v217)}, v53f = made(v53, 4)   // facts
const v54 = (v218) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v218)))}, v54f = made(v54, 1)   // signature
const v55 = (v219) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v219))))}, v55f = made(v55, 1)   // owner
const v56 = (v220, v221) => {return list(v220, v221)}, v56f = made(v56, 2)   // declared
const v57 = (v222) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v222)}, v57f = made(v57, 1)   // sibling
const v58 = (v223) => {return direct((v130 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v132 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v223))}, v58f = made(v58, 1)   // its_code
const v59 = (v224, v225) => {return list(v226("%typed"), v225, v224)}, v59f = made(v59, 2)   // typed
const v60 = (v227) => {return (v228(v229(v227), "list") !== false ? (v230(v231(v227)) !== false ? v228(v232(v233(v227)), "%typed") : false) : false)}, v60f = made(v60, 1)   // is_typed
const v61 = (v234, v235) => {if (v60(v235) !== false) {return v236(1, v235)} else {return v237(v234, "untyped expression")}}, v61f = made(v61, 2)   // type_of
const v62 = (v238) => {return v236(2, v238)}, v62f = made(v62, 1)   // code
const v63 = (v239, v240) => {if (v228(v241(v240), 4) !== false) {return direct(v236(3, v240))(v239)} else {return v242(v239, v62(v240))}}, v63f = made(v63, 2)   // value
const v64 = (v243, v244, v245) => {if (v228(v246(v61(v243, v245)), "hole") !== false) {return direct(direct(v236(1, v61(v243, v245)))(v243))(v244)} else {if (v247((v248 ??= value(symbol("type"))), v244, v61(v243, v245)) !== false) {return v245} else {return (true !== false ? v237(v243, v249("expected ", v249(v250(v244), v249(", got ", v250(v61(v243, v245)))))) : undefined)}}}, v64f = made(v64, 3)   // expect
const v65 = (v251, v252, v253) => {if (v228(v246(v253), v252) !== false) {return v253} else {return v237(v251, v249("not ", v249(v254(v252, "wrong", "a type"), v249(": this has type ", v250(v253)))))}}, v65f = made(v65, 3)   // must_be
const v66 = (v255, v256) => {return v3(v65(v255, "U", v61(v255, v256)))}, v66f = made(v66, 2)   // level
const v67 = (v257) => {if (v228(v246(v257), "U") !== false) {return v258(v3(v257), 1)} else {if (v228(v246(v257), "made") !== false) {return v233(v10(v257))} else {if (v228(v246(v257), "stuck") !== false) {return v3(v13(v257))} else {return (true !== false ? v259(v260(made((v261) => {return v68(v15(v261), v16(v261))}, 1), v262(v257))) : undefined)}}}}, v67f = made(v67, 1)   // level_of
const v68 = (v263, v264) => {if (v228(v246(v263), "U") !== false) {return v67(v264)} else {if (v228(v246(v263), "Π") !== false) {const v265 = v74(v5(v263)); return v68(direct(v6(v263))(v265), direct(v264)(v265))} else {return (true !== false ? 0 : undefined)}}}, v68f = made(v68, 2)   // level_in
const v69 = (v266, v267) => {if (v60(v267) !== false) {return v249(v268(v269(v236(1, v267), v63(v266, v267), 0)), v249(" : ", v250(v236(1, v267))))} else {return v267}}, v69f = made(v69, 2)   // shown
const v70 = (v270) => {if (v60(v270) !== false) {return v62(v270)} else {return v270}}, v70f = made(v70, 1)   // as_code
const v71 = (v271, v272) => {if (v60(v272) !== false) {return v63(v271, v272)} else {return v272}}, v71f = made(v71, 2)   // as_value
const v72 = (v273, v274, v275, v276) => {if (v228(v275, "") !== false) {return direct(v276)(v61(v273, v274))} else {return v277(v276, v278(v65(v273, v275, v61(v273, v274))))}}, v72f = made(v72, 4)   // infer
const v73 = (v279) => {return v226(v249(v232(v279), v249("%", v280(v281(0)))))}, v73f = made(v73, 1)   // unique
const v74 = (v282) => {return v283(v282, v73(v226("y")))}, v74f = made(v74, 1)   // someone
const v75 = (v284, v285, v286) => {return v17(v284, v286)}, v75f = made(v75, 3)   // constant
const v76 = (v287, v288, v289, v290, v291) => {v292(v287, v288, direct((v293 ??= value(symbol("constant"))))(v59(v289, v290))); v294(v287, v77(v288), v289); return v294(v287, v289, v291)}, v76f = made(v76, 5)   // introduce
const v77 = (v295) => {return v226(v249(v232(v295), "%is"))}, v77f = made(v77, 1)   // symbol_of
const v78 = (v296, v297, v298) => {const v299 = v301(v296); const v300 = v73(v297); v76(v299, v297, v300, v298, v283(v298, v300)); v294(v299, v226("%locals"), v302(v80(v296), list(list(v300, v298)))); return v20(v299, v300)}, v78f = made(v78, 3)   // assume
const v79 = (v303, v304) => {if (v305(v303, v226("%codes")) !== false) {const v306 = v242(v303, v226("%codes")); return v307(v306, v226("codes"), v308(v304, v309(v226("codes"), v306)))} else {return v304}}, v79f = made(v79, 2)   // coded
const v80 = (v310) => {if (v305(v310, v226("%locals")) !== false) {return v242(v310, v226("%locals"))} else {return list()}}, v80f = made(v80, 1)   // locals
const v81 = (v311) => {if (v228(v229(v311), "list") !== false) {return v82(v278(v278(v236(1, v311))))} else {if (v228(v229(v311), "number") !== false) {if (v228(v311, 0) !== false) {return list(v226("zero"))} else {return list(v226("suc"), v312(v311, 1))}} else {return (true !== false ? list(v311) : undefined)}}}, v81f = made(v81, 1)   // words
const v82 = (v313) => {if (((() => {const v314 = v315(v241(v313), 3); if (v314 !== false) {return v314} else {return v230((v228(v229(v236(1, v313)), "symbol") !== false ? v316(v232(v236(1, v313))) : false))}})()) !== false) {return v313} else {return (true !== false ? list(v236(1, v313), v233(v313), (v228(v241(v313), 3) !== false ? v236(2, v313) : list(v226("parens"), v302(list(v226("group"), 0), v317(2, v313))))) : undefined)}}, v82f = made(v82, 1)   // prefixed
const v83 = (v318) => {if (v231(v278(v318)) !== false) {return v233(v318)} else {return v83(v278(v318))}}, v83f = made(v83, 1)   // last
const v84 = (v319, v320, v321) => {if (((() => {const v322 = v231(v320); if (v322 !== false) {return v322} else {return v230(v228(v246(v83(v81(v233(v320)))), v226("block")))}})()) !== false) {return v26(v319, v321, v320)} else {const v323 = v324(v319, v236(1, v83(v81(v233(v320))))); const v325 = v85(v319, v81(v233(v320)), v323, v66(v319, v323), v321); return v84(v21(v325), v278(v320), v27(v325))}}, v84f = made(v84, 3)   // telescope
const v85 = (v326, v327, v328, v329, v330) => {if (v231(v278(v327)) !== false) {return list(v326, v330)} else {return (true !== false ? ((() => {const v331 = v78(v326, v233(v327), v63(v326, v328)); return v85(v21(v331), v278(v327), v328, v329, v302(v330, list(v23(v22(v331), v62(v328), v329))))})()) : undefined)}}, v85f = made(v85, 5)   // named
const v86 = (v332, v333) => {if (v231(v332) !== false) {return v333} else {return v334(v24(v233(v332)), v86(v278(v332), v333))}}, v86f = made(v86, 2)   // lambdas
const v87 = (v335, v336) => {if (v231(v335) !== false) {return v336} else {return v337(list("Π", v5(v233(v335)), v334(v24(v233(v335)), v87(v278(v335), v336))))}}, v87f = made(v87, 2)   // products
const v88 = (v338, v339, v340, v341) => {const v342 = v63(v338, v340); const v343 = list(v62(v339), v62(v340)); return v302(v59(v343, direct(v341)(v342)), list(v89(v338, v343, made((v344) => {return direct(v63(v338, v339))(v342)}, 1))))}, v88f = made(v88, 4)   // call_of
const v89 = (v345, v346, v347) => {const v348 = v90(0); const v349 = v352(false); const v350 = v226("v"); const v351 = (v353) => {if (v230((v228(v353, v345) !== false ? v228(v90(0), v348) : false)) !== false) {return v242(v353, v346)} else {return (true !== false ? ((() => {(v355(v350, v349) !== false ? false : v307(v349, v350, direct(v347)(0))); return v309(v350, v349)})()) : undefined)}}; return made(v351, 1)}, v89f = made(v89, 3)   // kept
const v90 = (v356) => {return v309(v226("n"), (v357 ??= value(symbol("decisions"))))}, v90f = made(v90, 1)   // decided
const v91 = (v358, v359, v360) => {v307((v357 ??= value(symbol("decisions"))), v226("n"), v258(v90(0), 1)); return v294(v358, v359, v360)}, v91f = made(v91, 3)   // decide
const v92 = (v362, v363, v364, v365) => {if (v228(v362, 0) !== false) {return v17(direct(v363)(v364), v365)} else {const v366 = v367(v364, v365); return v92(v312(v362, 1), made((v368) => {return direct(direct(v363)(v364))(v18(v366))}, 1), v364, v19(v366))}}, v92f = made(v92, 4)   // reading
const v93 = (v369, v370, v371) => {const v372 = v84(v370, v371, list()); if (((() => {const v373 = v231(v27(v372)); if (v373 !== false) {return v373} else {return ((() => {const v374 = v231(v28(v372)); if (v374 !== false) {return v374} else {return v230(v228(v232(v233(v28(v372))), "→"))}})())}})()) !== false) {return v237(v370, "expected (x : A) →")} else {const v375 = v376(v21(v372), v278(v28(v372))); return v17(direct(direct(direct(direct(v369)(v370))(v21(v372)))(v27(v372)))(v18(v375)), v19(v375))}}, v93f = made(v93, 3)   // under_binders
const v94 = (v377, v378) => {return v17(v59(v337(list("U", v233(v378))), list("U", v258(v233(v378), 1))), v278(v378))}, v94f = made(v94, 2)   // universe
const v95 = (v379, v380, v381, v382) => {return v59(v87(v381, v62(v382)), list("U", v259(v308(v66(v380, v382), v260((v383 ??= value(symbol("rank"))), v381)))))}, v95f = made(v95, 4)   // product
const v96 = (v384, v385, v386, v387) => {return v59(v86(v386, v62(v387)), v242(v384, v87(v386, v269((v248 ??= value(symbol("type"))), v61(v385, v387), 0))))}, v96f = made(v96, 4)   // abstraction
const v97 = (v388, v389, v390) => {return v72(v388, v389, "U", made((v391) => {return v72(v388, v390, "U", made((v392) => {return v59(((() => {const v393 = v70(v389); const v394 = v70(v390); return v337(list("Π", v393, v334(v226("_"), v394)))})()), list("U", v395(v391, v392)))}, 1))}, 1))}, v97f = made(v97, 3)   // function
const v98 = (v396, v397, v398) => {return direct(direct(direct(v254(v246(v61(v396, v397)), "apply", (v399 ??= value(symbol("call_function")))))(v396))(v397))(v398)}, v98f = made(v98, 3)   // application
const v99 = (v400, v401, v402) => {return v72(v400, v401, "Π", made((v403, v404) => {const v405 = v64(v400, v403, v402); return v88(v400, v401, v405, v404)}, 2))}, v99f = made(v99, 3)   // call_function
const v100 = (v406, v407) => {if (v230(v228(v229(v407), "number")) !== false) {return v237(v406, "only numbers can be written here")} else {if (v228(v407, 0) !== false) {return v18(v367(v406, list(v226("zero"))))} else {return (true !== false ? v98(v406, v18(v367(v406, list(v226("suc")))), v100(v406, v312(v407, 1))) : undefined)}}}, v100f = made(v100, 2)   // number
const v101 = (v408, v409) => {const v410 = v102(v278(v83(v409))); const v411 = v376(v408, v278(v278(v233(v410)))); v66(v408, v18(v411)); const v412 = v63(v408, v18(v411)); if (v230(v231(v19(v411))) !== false) {return v106(v408, v233(v409), v62(v18(v411)), v412, v278(v233(v19(v411))))} else {if (v228(v241(v410), 2) !== false) {return v104(v408, v233(v409), v73(v233(v409)), v412, v62(v64(v408, v412, v324(v408, v236(1, v410)))))} else {return v237(v408, "expected def x : A = a")}}}, v101f = made(v101, 2)   // definition
const v102 = (v413) => {if ((v231(v278(v413)) !== false ? v230(v231(v31(v103(v233(v413))))) : false) !== false) {return list(v30(v103(v233(v413))), v302(v414(2, v233(v413)), v278(v31(v103(v233(v413))))))} else {return (true !== false ? v413 : undefined)}}, v102f = made(v102, 1)   // split_line
const v103 = (v415) => {if (((() => {const v416 = v231(v415); if (v416 !== false) {return v416} else {return v228(v232(v233(v415)), "=")}})()) !== false) {return v29(list(), v415)} else {return (true !== false ? ((() => {const v417 = v103(v278(v415)); return v29(v308(v233(v415), v30(v417)), v31(v417))})()) : undefined)}}, v103f = made(v103, 1)   // cut
const v104 = (v418, v419, v420, v421, v422) => {v76(v418, v419, v420, v421, v242(v418, v422)); return v17(v105(v420, v422), list())}, v104f = made(v104, 5)   // finish
const v105 = (v423, v424) => {v307((v426 ??= value(symbol("program"))), v423, v424); return list(v226("%define"), v423, v424)}, v105f = made(v105, 2)   // defined
const v106 = (v427, v428, v429, v430, v431) => {const v432 = v73(v428); const v433 = v301(v427); v76(v433, v428, v432, v430, v283(v430, v432)); const v434 = v260(direct(direct((v440 ??= value(symbol("one_case"))))(v433))(v429), v431); const v435 = (v441) => {return v230(v228(v229(v36(v441)), "function"))}; const v436 = v241(v39(v233(v434))); const v437 = (v442) => {return ((() => {const v443 = v444(v436, v445(v260(made((v446) => {return v447(v432, v39(v446), v36(v446))}, 1), v442))); if (v443 !== false) {return v443} else {return v237(v427, v249(v232(v428), " might not terminate"))}})())}; const v438 = v448(made(v435, 1), v434); (v449(made((v450) => {return v230(v228(v241(v39(v450)), v436))}, 1), v434) !== false ? v237(v427, "every case needs the same number of patterns") : false); ((() => {const v451 = v452(v260((v453 ??= value(symbol("shapes"))), v434)); if (v451 !== false) {return v451} else {return v237(v427, v249(v232(v428), " doesn't cover every case"))}})()); v437(v438); const v439 = list(list(list(list(list(v454("clauses"), list(v226("%constant"), v432)), v436), v337(v260((v455 ??= value(symbol("clause"))), v438))), v337(list())), v429); v91(v433, v432, v242(v427, v439)); v294(v427, v432, v242(v427, v439)); v437(v302(v438, v260(made((v456) => {return v35(direct(v36(v456))(v242(v427, v432)), v37(v456), list(), v39(v456))}, 1), v448(made((v457) => {return v230(v435(v457))}, 1), v434)))); return v104(v427, v428, v432, v430, v439)}, v106f = made(v106, 5)   // by_cases
const v107 = (v458, v459, v460) => {const v461 = v103(v278(v278(v236(1, v460)))); (v231(v31(v461)) !== false ? v237(v458, "a case needs an =") : false); const v462 = v109(v458, v459, v30(v461), list(), list(), list()); const v463 = v21(v462); const v464 = (v465) => {return v62(v64(v463, v465, v466(v463, v278(v31(v461)))))}; if (v231(v44(v462)) !== false) {const v467 = v464(v242(v463, v46(v462))); return v35(v467, v37(v462), v337(list(v337(v260((v468 ??= value(symbol("pattern_code"))), v37(v462))), v86(v42(v462), v467))), v39(v462))} else {return v35(made((v469) => {return v464(direct(v44(v462))(v277(v469, v260(made((v470) => {return v242(v463, v233(v470))}, 1), v414(v312(v241(v39(v462)), 1), v39(v462))))))}, 1), v37(v462), list(), v39(v462))}}, v107f = made(v107, 3)   // one_case
const v108 = (v471) => {if (v228(v471, "x") !== false) {return v471} else {if (v228(v48(v471), "other") !== false) {return v236(1, v471)} else {return v337(list(list(v226("%constant"), v48(v471)), v49(v471), v337(v260((v468 ??= value(symbol("pattern_code"))), v50(v471))), v52(v471)))}}}, v108f = made(v108, 1)   // pattern_code
const v109 = (v472, v473, v474, v475, v476, v477) => {if (v231(v474) !== false) {return v45(v472, v476, v477, v475, list(), v473)} else {if (v230(v228(v246(v242(v472, v473)), "Π")) !== false) {return v237(v472, v249("too many patterns for ", v250(v242(v472, v473))))} else {return (true !== false ? v110(v472, v473, v474, v475, v476, v477, v111(v472, v5(v242(v472, v473)), v233(v474))) : undefined)}}}, v109f = made(v109, 6)   // patterns
const v110 = (v478, v479, v480, v481, v482, v483, v484) => {const v485 = v21(v484); const v486 = v6(v242(v485, v479)); const v487 = (v488) => {return v109(v485, v488, v278(v480), v302(v481, list(v43(v484))), v302(v482, list(v41(v484))), v302(v483, v42(v484)))}; if (v231(v44(v484)) !== false) {return v487(v269((v248 ??= value(symbol("type"))), direct(v486)(v242(v485, v233(v43(v484)))), 0))} else {if (v231(v278(v480)) !== false) {return v45(v485, v302(v482, list(v41(v484))), v483, v302(v481, list(v43(v484))), direct(v44(v484))(v486), v479)} else {return v237(v478, "a case for a constructor to respect must have it as the last pattern")}}}, v110f = made(v110, 7)   // after
const v111 = (v489, v490, v491) => {if ((v228(v229(v233(v81(v491))), "symbol") !== false ? v305(v489, v120(v233(v81(v491)))) : false) !== false) {return v113(v489, v490, v242(v489, v120(v233(v81(v491)))), v278(v81(v491)))} else {if (v228(v229(v491), "symbol") !== false) {const v492 = v78(v489, v491, v490); return v40(v21(v492), "x", list(list(v22(v492))), list(v22(v492), list()), list())} else {return (true !== false ? direct(direct(direct(v254(v246(v490), "pattern", (v493 ??= value(symbol("no_pattern")))))(v489))(v490))(v491) : undefined)}}}, v111f = made(v111, 3)   // pattern
const v112 = (v494, v495, v496) => {return v237(v494, v249("not a pattern for ", v250(v495)))}, v112f = made(v112, 3)   // no_pattern
const v113 = (v497, v498, v499, v500) => {((() => {const v507 = (v228(v246(v498), "made") !== false ? v228(v8(v498), v55(v499)) : false); if (v507 !== false) {return v507} else {return v237(v497, v249("not a pattern for ", v250(v498)))}})()); const v501 = v414(v49(v499), v9(v498)); const v502 = v109(v497, v269((v248 ??= value(symbol("type"))), v114(v54(v499), v260((v508 ??= value(symbol("worth"))), v501)), 0), v500, list(), list(), list()); const v503 = v21(v502); ((() => {const v509 = v231(v44(v502)); if (v509 !== false) {return v509} else {return v237(v497, "a case for a constructor to respect can't be inside another pattern")}})()); const v504 = v242(v503, v46(v502)); (v228(v246(v504), "Π") !== false ? v237(v497, "this constructor needs more patterns") : false); v116(v503, v9(v498), v9(v118(v497, v504))); const v505 = v115(v510(v48(v499), v501, 0), v260((v511 ??= value(symbol("head"))), v39(v502))); const v506 = v47(v48(v499), v49(v499), v37(v502), v242(v497, v119(v55(v499))), v121(v55(v499))); return v40(v503, v506, v42(v502), list(v505, v39(v502)), direct(v254(v246(v504), "respects", made((v512) => {return list()}, 1)))(v504))}, v113f = made(v113, 4)   // constructed
const v114 = (v513, v514) => {if (v231(v514) !== false) {return v513} else {return v114(direct(v6(v513))(v233(v514)), v278(v514))}}, v114f = made(v114, 2)   // instance
const v115 = (v515, v516) => {if (v231(v516) !== false) {return v515} else {return v115(list(v515, v233(v516)), v278(v516))}}, v115f = made(v115, 2)   // applied
const v116 = (v517, v518, v519) => {if (v231(v518) !== false) {return true} else {return (v117(v517, v15(v233(v518)), v16(v233(v518)), v16(v233(v519))) !== false ? v116(v517, v278(v518), v278(v519)) : false)}}, v116f = made(v116, 3)   // solve
const v117 = (v520, v521, v522, v523) => {if (v247(v521, v522, v523) !== false) {return true} else {if ((v228(v246(v522), "stuck") !== false ? (v228(v229(direct(v12(v522))(0)), "symbol") !== false ? v230(v524(direct(v12(v522))(0), v269(v521, v523, 0))) : false) : false) !== false) {v91(v520, direct(v12(v522))(0), v523); return true} else {return (true !== false ? v237(v520, v249("this pattern is for ", v249(v268(v269(v521, v523, 0)), v249(", not ", v268(v269(v521, v522, 0)))))) : undefined)}}}, v117f = made(v117, 4)   // solve_one
const v118 = (v526, v527) => {return direct(direct(v254(v246(v527), "makes", made((v528, v529) => {return v529}, 2)))(v526))(v527)}, v118f = made(v118, 2)   // what_makes
const v119 = (v530) => {return v226(v249(v232(v530), "%all"))}, v119f = made(v119, 1)   // siblings_of
const v120 = (v531) => {return v226(v249(v232(v531), "%con"))}, v120f = made(v120, 1)   // facts_of
const v121 = (v532) => {return v226(v249(v232(v532), "%view"))}, v121f = made(v121, 1)   // view_of
const v122 = (v533, v534) => {const v535 = v84(v533, v278(v534), list()); (v231(v28(v535)) !== false ? v237(v533, "expected data D:") : false); const v536 = v376(v21(v535), v278(v278(v236(1, v233(v28(v535)))))); v66(v21(v535), v18(v536)); const v537 = v87(v27(v535), v62(v18(v536))); const v538 = v242(v533, v537); const v539 = v3(v65(v533, "U", v33(v124(v538, list())))); const v540 = v73(v233(v534)); v76(v533, v233(v534), v540, v538, v542(v538, v540, list(v539))); const v541 = v260(direct(direct(direct(direct(direct((v543 ??= value(symbol("constructor"))))(v533))(v21(v535)))(v27(v535)))(v540))(v539), (v231(v19(v536)) !== false ? list() : v278(v233(v19(v536))))); v294(v533, v119(v540), v260((v544 ??= value(symbol("sibling"))), v541)); v294(v533, v121(v540), made((v545) => {return v545}, 1)); return v17(v302(list(v226("%begin"), v123(v540, v537, list(v539)), v105(v121(v540), v334(v226("v"), v226("v")))), v260((v546 ??= value(symbol("its_code"))), v541)), list())}, v122f = made(v122, 2)   // data_type
const v123 = (v547, v548, v549) => {return v105(v547, list(list(list(v454("rigid"), v548), list(v226("%constant"), v547)), v337(v549)))}, v123f = made(v123, 3)   // rigid_code
const v124 = (v550, v551) => {if (v228(v246(v550), "Π") !== false) {const v552 = v74(v5(v550)); return v124(direct(v6(v550))(v552), v302(v551, list(v14(v5(v550), v552))))} else {return (true !== false ? v32(v550, v551) : undefined)}}, v124f = made(v124, 2)   // unroll
const v125 = (v553, v554, v555, v556, v557, v558) => {const v559 = v278(v278(v236(1, v558))); ((() => {const v568 = (v228(v241(v559), 2) !== false ? v228(v246(v83(v559)), v226("block")) : false); if (v568 !== false) {return v568} else {return v237(v553, "expected c : type")}})()); const v560 = v324(v554, v236(1, v83(v559))); const v561 = v87(v555, v62(v560)); const v562 = v242(v553, v561); const v563 = v124(v562, list()); const v564 = v118(v553, v33(v563)); const v565 = (v569) => {return v570(v414(v241(v555), v569), 0)}; const v566 = v317(v241(v555), v34(v563)); (v315(v557, v66(v554, v560)) !== false ? v237(v553, v249(v232(v233(v559)), v249(" is too big for U ", v280(v557)))) : false); (v449(made((v571) => {return v230(v126(v556, v15(v571)))}, 1), v566) !== false ? v237(v553, "a constructor can't take functions from its own data type") : false); ((() => {const v572 = (v228(v246(v564), "made") !== false ? (v228(v8(v564), v556) !== false ? v228(v565(v9(v564)), v565(v34(v563))) : false) : false); if (v572 !== false) {return v572} else {return v237(v553, v249("a constructor must make its own data type, not ", v250(v564)))}})()); const v567 = v73(v233(v559)); v76(v553, v233(v559), v567, v562, v542(v562, v567, list(v241(v555), v562))); v294(v553, v120(v233(v559)), v53(v567, v241(v555), v562, v556)); return v56(list(v567, v241(v566)), v123(v567, v561, list(v241(v555), v561)))}, v125f = made(v125, 6)   // constructor
const v126 = (v573, v574) => {if (v228(v246(v574), "Π") !== false) {return (v230(v524(v573, v269((v248 ??= value(symbol("type"))), v5(v574), 0))) !== false ? v126(v573, direct(v6(v574))(v74(v5(v574)))) : false)} else {return (true !== false ? v230(v449(direct((v575 ??= value(symbol("mentions"))))(v573), ((v228(v246(v574), "made") !== false ? v228(v8(v574), v573) : false) !== false ? v570(v9(v574), 0) : list(v269((v248 ??= value(symbol("type"))), v574, 0))))) : undefined)}}, v126f = made(v126, 2)   // positive
let v130
let v132
const v226 = direct(primitive(symbol("string->symbol")))
const v228 = direct(primitive(symbol("equal?")))
const v229 = direct(primitive(symbol("kind")))
const v230 = (v576) => {return v577(v576, false)}, v230f = made(v230, 1)   // not
const v231 = direct(primitive(symbol("null?")))
const v232 = direct(value(symbol("name")), 1)
const v233 = direct(primitive(symbol("car")))
const v236 = direct(value(symbol("at")), 2)
const v237 = direct(value(symbol("complain")), 2)
const v241 = direct(value(symbol("length")), 1)
const v242 = direct(value(symbol("evaluate")), 2)
const v246 = direct(value(symbol("tag")), 1)
const v247 = direct(value(symbol("equal")), 3)
let v248
const v249 = direct(primitive(symbol("string-append")))
const v250 = direct(value(symbol("type_text")), 1)
const v254 = direct(value(symbol("how")), 3)
const v258 = direct(primitive(symbol("+")))
const v259 = direct(value(symbol("largest")), 1)
const v260 = (v578, v579) => {if (v231(v579) !== false) {return null} else {return v308(direct(v578)(v233(v579)), v260(v578, v278(v579)))}}, v260f = made(v260, 1)   // map
const v262 = direct(value(symbol("arguments")), 1)
const v268 = direct(value(symbol("text")), 1)
const v269 = direct(value(symbol("quote")), 3)
const v277 = direct(value(symbol("give")), 2)
const v278 = direct(primitive(symbol("cdr")))
const v280 = direct(primitive(symbol("show")))
const v281 = direct(value(symbol("fresh")), 1)
const v283 = direct(value(symbol("variable_of")), 2)
const v292 = direct(value(symbol("declare")), 3)
let v293
const v294 = direct(value(symbol("assign")), 3)
const v301 = direct(value(symbol("enter")), 1)
const v302 = (v580, v581) => {if (v231(v580) !== false) {return v581} else {return v308(v233(v580), v302(v278(v580), v581))}}, v302f = made(v302, 1)   // append
const v305 = direct(value(symbol("known")), 2)
const v307 = direct(value(symbol("put")), 3)
const v308 = direct(primitive(symbol("cons")))
const v309 = direct(primitive(symbol("eval")))
const v312 = direct(primitive(symbol("-")))
const v315 = direct(primitive(symbol("<")))
const v316 = direct(value(symbol("symbolic")), 1)
const v317 = direct(value(symbol("drop")), 2)
const v324 = direct(value(symbol("group")), 2)
const v334 = direct(value(symbol("lambda")), 2)
const v337 = direct(value(symbol("data")), 1)
const v352 = direct(primitive(symbol("extend")))
const v355 = direct(primitive(symbol("bound?")))
let v357
const v367 = direct(value(symbol("term")), 2)
const v376 = direct(value(symbol("fruit")), 2)
let v383
const v395 = direct(value(symbol("larger")), 2)
let v399
const v414 = direct(value(symbol("take")), 2)
let v426
let v440
const v444 = direct(value(symbol("terminates")), 2)
const v445 = direct(value(symbol("concat")), 1)
const v447 = direct(value(symbol("call_sizes")), 3)
const v448 = (v582, v583) => {if (v231(v583) !== false) {return null} else {if (direct(v582)(v233(v583)) !== false) {return v308(v233(v583), v448(v582, v278(v583)))} else {if (true !== false) {return v448(v582, v278(v583))} else {return undefined}}}}, v448f = made(v448, 1)   // filter
const v449 = (v584, v585) => {if (v231(v585) !== false) {return false} else {return ((v586) => v586 !== false ? v586 : v449(v584, v278(v585)))(direct(v584)(v233(v585)))}}, v449f = made(v449, 1)   // any
const v452 = direct(value(symbol("covers")), 1)
let v453
const v454 = direct(value(symbol("builtin")), 1)
let v455
const v466 = direct(value(symbol("expression")), 2)
let v468
let v493
let v508
const v510 = direct(value(symbol("call")), 3)
let v511
const v524 = direct(value(symbol("mentions")), 2)
const v542 = direct(value(symbol("rigid")), 3)
let v543
let v544
let v546
const v570 = direct(value(symbol("codes")), 2)
let v575
const v577 = direct(primitive(symbol("eq?")))
return {"positive": v126f, "constructor": v125f, "unroll": v124f, "rigid_code": v123f, "data_type": v122f, "view_of": v121f, "facts_of": v120f, "siblings_of": v119f, "what_makes": v118f, "solve_one": v117f, "solve": v116f, "applied": v115f, "instance": v114f, "constructed": v113f, "no_pattern": v112f, "pattern": v111f, "after": v110f, "patterns": v109f, "pattern_code": v108f, "one_case": v107f, "by_cases": v106f, "defined": v105f, "finish": v104f, "cut": v103f, "split_line": v102f, "definition": v101f, "number": v100f, "call_function": v99f, "application": v98f, "function": v97f, "abstraction": v96f, "product": v95f, "universe": v94f, "under_binders": v93f, "reading": v92f, "decide": v91f, "decided": v90f, "kept": v89f, "call_of": v88f, "products": v87f, "lambdas": v86f, "named": v85f, "telescope": v84f, "last": v83f, "prefixed": v82f, "words": v81f, "locals": v80f, "coded": v79f, "assume": v78f, "symbol_of": v77f, "introduce": v76f, "constant": v75f, "someone": v74f, "unique": v73f, "infer": v72f, "as_value": v71f, "as_code": v70f, "shown": v69f, "level_in": v68f, "level_of": v67f, "level": v66f, "must_be": v65f, "expect": v64f, "value": v63f, "code": v62f, "type_of": v61f, "is_typed": v60f, "typed": v59f, "its_code": v58f, "sibling": v57f, "declared": v56f, "owner": v55f, "signature": v54f, "facts": v53f, "view": v52f, "siblings": v51f, "inner": v50f, "parameters": v49f, "maker": v48f, "constructor_shape": v47f, "left": v46f, "read_patterns": v45f, "respect": v44f, "tree": v43f, "variables": v42f, "shape": v41f, "read_pattern": v40f, "trees": v39f, "clause": v38f, "shapes": v37f, "body": v36f, "case": v35f, "inputs": v34f, "end": v33f, "unrolled": v32f, "equals": v31f, "before": v30f, "halves": v29f, "remaining": v28f, "binders": v27f, "opened": v26f, "rank": v25f, "local": v24f, "binder": v23f, "own": v22f, "scope": v21f, "assumed": v20f, "unused": v19f, "result": v18f, "parsed": v17f, "worth": v16f, "sort": v15f, "argument": v14f, "its_type": v13f, "unstuck": v12f, "stuck_value": v11f, "info": v10f, "operands": v9f, "atom": v8f, "made_value": v7f, "family": v6f, "domain": v5f, "arrow": v4f, "index": v3f, "form": v2f, "universe_type": v1f}

