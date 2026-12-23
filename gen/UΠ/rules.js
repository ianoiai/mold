// c228a16d1eb87dc6702e4c9ff675eee383b39e9b digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v122, v123) => {return list(v122, v123)}, v1f = made(v1, 2)   // universe_type
const v2 = (v124) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v124)}, v2f = made(v2, 1)   // form
const v3 = (v126) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v126))}, v3f = made(v3, 1)   // index
const v4 = (v128, v129, v130) => {return list(v128, v129, v130)}, v4f = made(v4, 3)   // arrow
const v5 = (v131) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v131))}, v5f = made(v5, 1)   // domain
const v6 = (v132) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v132)))}, v6f = made(v6, 1)   // family
const v7 = (v133, v134, v135, v136) => {return list(v133, v134, v135, v136)}, v7f = made(v7, 4)   // made_value
const v8 = (v137) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v137))}, v8f = made(v8, 1)   // atom
const v9 = (v138) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v138)))}, v9f = made(v9, 1)   // operands
const v10 = (v139) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v139))))}, v10f = made(v10, 1)   // info
const v11 = (v140, v141, v142) => {return list(v140, v141, v142)}, v11f = made(v11, 3)   // stuck_value
const v12 = (v143) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v143))}, v12f = made(v12, 1)   // unstuck
const v13 = (v144) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v144)))}, v13f = made(v13, 1)   // its_type
const v14 = (v145, v146) => {return list(v145, v146)}, v14f = made(v14, 2)   // argument
const v15 = (v147) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v147)}, v15f = made(v15, 1)   // sort
const v16 = (v148) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v148))}, v16f = made(v16, 1)   // worth
const v17 = (v149, v150) => {return list(v149, v150)}, v17f = made(v17, 2)   // parsed
const v18 = (v151) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v151)}, v18f = made(v18, 1)   // result
const v19 = (v152) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v152))}, v19f = made(v19, 1)   // unused
const v20 = (v153, v154) => {return list(v153, v154)}, v20f = made(v20, 2)   // assumed
const v21 = (v155) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v155)}, v21f = made(v21, 1)   // scope
const v22 = (v156) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v156))}, v22f = made(v22, 1)   // own
const v23 = (v157, v158, v159) => {return list(v157, v158, v159)}, v23f = made(v23, 3)   // binder
const v24 = (v160) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v160)}, v24f = made(v24, 1)   // local
const v25 = (v161) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v161)))}, v25f = made(v25, 1)   // rank
const v26 = (v162, v163, v164) => {return list(v162, v163, v164)}, v26f = made(v26, 3)   // opened
const v27 = (v165) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v165))}, v27f = made(v27, 1)   // binders
const v28 = (v166) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v166)))}, v28f = made(v28, 1)   // remaining
const v29 = (v167, v168) => {return list(v167, v168)}, v29f = made(v29, 2)   // halves
const v30 = (v169) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v169)}, v30f = made(v30, 1)   // before
const v31 = (v170) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v170))}, v31f = made(v31, 1)   // equals
const v32 = (v171, v172) => {return list(v171, v172)}, v32f = made(v32, 2)   // unrolled
const v33 = (v173) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v173)}, v33f = made(v33, 1)   // end
const v34 = (v174) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v174))}, v34f = made(v34, 1)   // inputs
const v35 = (v175, v176, v177, v178) => {return list(v175, v176, v177, v178)}, v35f = made(v35, 4)   // case
const v36 = (v179) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v179)}, v36f = made(v36, 1)   // body
const v37 = (v180) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v180))}, v37f = made(v37, 1)   // shapes
const v38 = (v181) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v181)))}, v38f = made(v38, 1)   // clause
const v39 = (v182) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v182))))}, v39f = made(v39, 1)   // trees
const v40 = (v183, v184, v185, v186, v187) => {return list(v183, v184, v185, v186, v187)}, v40f = made(v40, 5)   // read_pattern
const v41 = (v188) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v188))}, v41f = made(v41, 1)   // shape
const v42 = (v189) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v189)))}, v42f = made(v42, 1)   // variables
const v43 = (v190) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v190))))}, v43f = made(v43, 1)   // tree
const v44 = (v191) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v191)))))}, v44f = made(v44, 1)   // respect
const v45 = (v192, v193, v194, v195, v196, v197) => {return list(v192, v193, v194, v195, v196, v197)}, v45f = made(v45, 6)   // read_patterns
const v46 = (v198) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v198))))))}, v46f = made(v46, 1)   // left
const v47 = (v199, v200, v201, v202, v203) => {return list(v199, v200, v201, v202, v203)}, v47f = made(v47, 5)   // constructor_shape
const v48 = (v204) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v204)}, v48f = made(v48, 1)   // maker
const v49 = (v205) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v205))}, v49f = made(v49, 1)   // parameters
const v50 = (v206) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v206)))}, v50f = made(v50, 1)   // inner
const v51 = (v207) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v207))))}, v51f = made(v51, 1)   // siblings
const v52 = (v208) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v208)))))}, v52f = made(v52, 1)   // view
const v53 = (v209, v210, v211, v212) => {return list(v209, v210, v211, v212)}, v53f = made(v53, 4)   // facts
const v54 = (v213) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v213)))}, v54f = made(v54, 1)   // signature
const v55 = (v214) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v214))))}, v55f = made(v55, 1)   // owner
const v56 = (v215, v216) => {return list(v215, v216)}, v56f = made(v56, 2)   // declared
const v57 = (v217) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v217)}, v57f = made(v57, 1)   // sibling
const v58 = (v218) => {return direct((v125 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v127 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v218))}, v58f = made(v58, 1)   // its_code
const v59 = (v219, v220) => {return list(v221("%typed"), v220, v219)}, v59f = made(v59, 2)   // typed
const v60 = (v222) => {return (v223(v224(v222), "list") !== false ? (v225(v226(v222)) !== false ? v223(v227(v228(v222)), "%typed") : false) : false)}, v60f = made(v60, 1)   // is_typed
const v61 = (v229, v230) => {if (v60(v230) !== false) {return v231(1, v230)} else {return v232(v229, "untyped expression")}}, v61f = made(v61, 2)   // type_of
const v62 = (v233) => {return v231(2, v233)}, v62f = made(v62, 1)   // code
const v63 = (v234, v235) => {return v236(v234, v62(v235))}, v63f = made(v63, 2)   // value
const v64 = (v237, v238, v239) => {if (v223(v240(v61(v237, v239)), "hole") !== false) {return direct(direct(v231(1, v61(v237, v239)))(v237))(v238)} else {if (v241((v242 ??= value(symbol("type"))), v238, v61(v237, v239)) !== false) {return v239} else {return (true !== false ? v232(v237, v243("expected ", v243(v244(v238), v243(", got ", v244(v61(v237, v239)))))) : undefined)}}}, v64f = made(v64, 3)   // expect
const v65 = (v245, v246, v247) => {if (v223(v240(v247), v246) !== false) {return v247} else {return v232(v245, v243("not ", v243(v248(v246, "wrong", "a type"), v243(": this has type ", v244(v247)))))}}, v65f = made(v65, 3)   // must_be
const v66 = (v249, v250) => {return v3(v65(v249, "U", v61(v249, v250)))}, v66f = made(v66, 2)   // level
const v67 = (v251) => {if (v223(v240(v251), "U") !== false) {return v252(v3(v251), 1)} else {if (v223(v240(v251), "made") !== false) {return v228(v10(v251))} else {if (v223(v240(v251), "stuck") !== false) {return v3(v13(v251))} else {return (true !== false ? v253(v254(made((v255) => {return v68(v15(v255), v16(v255))}, 1), v256(v251))) : undefined)}}}}, v67f = made(v67, 1)   // level_of
const v68 = (v257, v258) => {if (v223(v240(v257), "U") !== false) {return v67(v258)} else {if (v223(v240(v257), "Π") !== false) {const v259 = v74(v5(v257)); return v68(direct(v6(v257))(v259), direct(v258)(v259))} else {return (true !== false ? 0 : undefined)}}}, v68f = made(v68, 2)   // level_in
const v69 = (v260, v261) => {if (v60(v261) !== false) {return v243(v262(v263(v231(1, v261), v63(v260, v261), 0)), v243(" : ", v244(v231(1, v261))))} else {return v261}}, v69f = made(v69, 2)   // shown
const v70 = (v264, v265, v266) => {const v267 = v268(v266); v71(v264, v265, v266, v267); return v270(v265, v267)}, v70f = made(v70, 3)   // seen
const v71 = (v271, v272, v273, v274) => {if ((v223(v224(v272), "symbol") !== false ? (v275(v272, v273) !== false ? v60(v270(v272, v273)) : false) : false) !== false) {return v276(v274, v272, direct(v271)(v270(v272, v273)))} else {if (v223(v224(v272), "list") !== false) {return v254(made((v277) => {return v71(v271, v277, v273, v274)}, 1), v272)} else {return (true !== false ? false : undefined)}}}, v71f = made(v71, 4)   // look
const v72 = (v278, v279, v280, v281) => {if (v223(v280, "") !== false) {return direct(v281)(v61(v278, v279))} else {return v282(v281, v283(v65(v278, v280, v61(v278, v279))))}}, v72f = made(v72, 4)   // infer
const v73 = (v284) => {return v221(v243(v227(v284), v243("%", v285(v286(0)))))}, v73f = made(v73, 1)   // unique
const v74 = (v287) => {return v288(v287, v73(v221("y")))}, v74f = made(v74, 1)   // someone
const v75 = (v289, v290, v291) => {return v17(v289, v291)}, v75f = made(v75, 3)   // constant
const v76 = (v292, v293, v294, v295, v296) => {v297(v292, v293, direct((v298 ??= value(symbol("constant"))))(v59(v294, v295))); v299(v292, v77(v293), v294); return v299(v292, v294, v296)}, v76f = made(v76, 5)   // introduce
const v77 = (v300) => {return v221(v243(v227(v300), "%is"))}, v77f = made(v77, 1)   // symbol_of
const v78 = (v301, v302, v303) => {const v304 = v306(v301); const v305 = v73(v302); v76(v304, v302, v305, v303, v288(v303, v305)); v299(v304, v221("%locals"), v307(v80(v301), list(list(v305, v303)))); return v20(v304, v305)}, v78f = made(v78, 3)   // assume
const v79 = (v308, v309) => {if (v310(v308, v221("%codes")) !== false) {const v311 = v236(v308, v221("%codes")); return v276(v311, v221("codes"), v312(v309, v270(v221("codes"), v311)))} else {return v309}}, v79f = made(v79, 2)   // coded
const v80 = (v313) => {if (v310(v313, v221("%locals")) !== false) {return v236(v313, v221("%locals"))} else {return list()}}, v80f = made(v80, 1)   // locals
const v81 = (v314) => {if (v223(v224(v314), "list") !== false) {return v82(v283(v283(v231(1, v314))))} else {if (v223(v224(v314), "number") !== false) {if (v223(v314, 0) !== false) {return list(v221("zero"))} else {return list(v221("suc"), v315(v314, 1))}} else {return (true !== false ? list(v314) : undefined)}}}, v81f = made(v81, 1)   // words
const v82 = (v316) => {if (((() => {const v317 = v318(v319(v316), 3); if (v317 !== false) {return v317} else {return v225((v223(v224(v231(1, v316)), "symbol") !== false ? v320(v227(v231(1, v316))) : false))}})()) !== false) {return v316} else {return (true !== false ? list(v231(1, v316), v228(v316), (v223(v319(v316), 3) !== false ? v231(2, v316) : list(v221("parens"), v307(list(v221("group"), 0), v321(2, v316))))) : undefined)}}, v82f = made(v82, 1)   // prefixed
const v83 = (v322) => {if (v226(v283(v322)) !== false) {return v228(v322)} else {return v83(v283(v322))}}, v83f = made(v83, 1)   // last
const v84 = (v323, v324, v325) => {if (((() => {const v326 = v226(v324); if (v326 !== false) {return v326} else {return v225(v223(v240(v83(v81(v228(v324)))), v221("block")))}})()) !== false) {return v26(v323, v325, v324)} else {const v327 = v328(v323, v231(1, v83(v81(v228(v324))))); const v329 = v85(v323, v81(v228(v324)), v327, v66(v323, v327), v325); return v84(v21(v329), v283(v324), v27(v329))}}, v84f = made(v84, 3)   // telescope
const v85 = (v330, v331, v332, v333, v334) => {if (v226(v283(v331)) !== false) {return list(v330, v334)} else {return (true !== false ? ((() => {const v335 = v78(v330, v228(v331), v63(v330, v332)); return v85(v21(v335), v283(v331), v332, v333, v307(v334, list(v23(v22(v335), v62(v332), v333))))})()) : undefined)}}, v85f = made(v85, 5)   // named
const v86 = (v336, v337) => {if (v226(v336) !== false) {return v337} else {return v338(v24(v228(v336)), v86(v283(v336), v337))}}, v86f = made(v86, 2)   // lambdas
const v87 = (v339, v340) => {if (v226(v339) !== false) {return v340} else {return v341(list("Π", v5(v228(v339)), v338(v24(v228(v339)), v87(v283(v339), v340))))}}, v87f = made(v87, 2)   // products
const v88 = (v342, v343, v344, v345) => {if (v223(v342, 0) !== false) {return v17(direct(v343)(v344), v345)} else {const v346 = v347(v344, v345); return v88(v315(v342, 1), made((v348) => {return direct(direct(v343)(v344))(v18(v346))}, 1), v344, v19(v346))}}, v88f = made(v88, 4)   // reading
const v89 = (v349, v350, v351) => {const v352 = v84(v350, v351, list()); if (((() => {const v353 = v226(v27(v352)); if (v353 !== false) {return v353} else {return ((() => {const v354 = v226(v28(v352)); if (v354 !== false) {return v354} else {return v225(v223(v227(v228(v28(v352))), "→"))}})())}})()) !== false) {return v232(v350, "expected (x : A) →")} else {const v355 = v356(v21(v352), v283(v28(v352))); return v17(direct(direct(direct(direct(v349)(v350))(v21(v352)))(v27(v352)))(v18(v355)), v19(v355))}}, v89f = made(v89, 3)   // under_binders
const v90 = (v357, v358) => {return v17(v59(v341(list("U", v228(v358))), list("U", v252(v228(v358), 1))), v283(v358))}, v90f = made(v90, 2)   // universe
const v91 = (v359, v360, v361, v362) => {return v59(v87(v361, v62(v362)), list("U", v253(v312(v66(v360, v362), v254((v363 ??= value(symbol("rank"))), v361)))))}, v91f = made(v91, 4)   // product
const v92 = (v364, v365, v366, v367) => {return v59(v86(v366, v62(v367)), v236(v364, v87(v366, v263((v242 ??= value(symbol("type"))), v61(v365, v367), 0))))}, v92f = made(v92, 4)   // abstraction
let v373; const v93 = (...a) => (v373 ??= direct(value(symbol("function")), 3))(...a)   // function
let v380; const v94 = (...a) => (v380 ??= direct(value(symbol("application")), 3))(...a)   // application
const v95 = (v381, v382) => {if (v225(v223(v224(v382), "number")) !== false) {return v232(v381, "only numbers can be written here")} else {if (v223(v382, 0) !== false) {return v18(v347(v381, list(v221("zero"))))} else {return (true !== false ? v94(v381, v18(v347(v381, list(v221("suc")))), v95(v381, v315(v382, 1))) : undefined)}}}, v95f = made(v95, 2)   // number
const v96 = (v383, v384) => {const v385 = v97(v283(v83(v384))); const v386 = v356(v383, v283(v283(v228(v385)))); v66(v383, v18(v386)); const v387 = v63(v383, v18(v386)); if (v225(v226(v19(v386))) !== false) {return v101(v383, v228(v384), v62(v18(v386)), v387, v283(v228(v19(v386))))} else {if (v223(v319(v385), 2) !== false) {return v99(v383, v228(v384), v73(v228(v384)), v387, v62(v64(v383, v387, v328(v383, v231(1, v385)))))} else {return v232(v383, "expected def x : A = a")}}}, v96f = made(v96, 2)   // definition
const v97 = (v388) => {if ((v226(v283(v388)) !== false ? v225(v226(v31(v98(v228(v388))))) : false) !== false) {return list(v30(v98(v228(v388))), v307(v389(2, v228(v388)), v283(v31(v98(v228(v388))))))} else {return (true !== false ? v388 : undefined)}}, v97f = made(v97, 1)   // split_line
const v98 = (v390) => {if (((() => {const v391 = v226(v390); if (v391 !== false) {return v391} else {return v223(v227(v228(v390)), "=")}})()) !== false) {return v29(list(), v390)} else {return (true !== false ? ((() => {const v392 = v98(v283(v390)); return v29(v312(v228(v390), v30(v392)), v31(v392))})()) : undefined)}}, v98f = made(v98, 1)   // cut
const v99 = (v393, v394, v395, v396, v397) => {v76(v393, v394, v395, v396, v236(v393, v397)); return v17(v100(v395, v397), list())}, v99f = made(v99, 5)   // finish
const v100 = (v398, v399) => {v276((v401 ??= value(symbol("program"))), v398, v399); return list(v221("%define"), v398, v399)}, v100f = made(v100, 2)   // defined
const v101 = (v402, v403, v404, v405, v406) => {const v407 = v73(v403); const v408 = v306(v402); v76(v408, v403, v407, v405, v288(v405, v407)); const v409 = v254(direct(direct((v415 ??= value(symbol("one_case"))))(v408))(v404), v406); const v410 = (v416) => {return v225(v223(v224(v36(v416)), "function"))}; const v411 = v319(v39(v228(v409))); const v412 = (v417) => {return ((() => {const v418 = v419(v411, v420(v254(made((v421) => {return v422(v407, v39(v421), v36(v421))}, 1), v417))); if (v418 !== false) {return v418} else {return v232(v402, v243(v227(v403), " might not terminate"))}})())}; const v413 = v423(made(v410, 1), v409); (v424(made((v425) => {return v225(v223(v319(v39(v425)), v411))}, 1), v409) !== false ? v232(v402, "every case needs the same number of patterns") : false); ((() => {const v426 = v427(v254((v428 ??= value(symbol("shapes"))), v409)); if (v426 !== false) {return v426} else {return v232(v402, v243(v227(v403), " doesn't cover every case"))}})()); v412(v413); const v414 = list(list(list(list(list(v429("clauses"), list(v221("%constant"), v407)), v411), v341(v254((v430 ??= value(symbol("clause"))), v413))), v341(list())), v404); v299(v408, v407, v236(v402, v414)); v299(v402, v407, v236(v402, v414)); v412(v307(v413, v254(made((v431) => {return v35(direct(v36(v431))(v236(v402, v407)), v37(v431), list(), v39(v431))}, 1), v423(made((v432) => {return v225(v410(v432))}, 1), v409)))); return v99(v402, v403, v407, v405, v414)}, v101f = made(v101, 5)   // by_cases
const v102 = (v433, v434, v435) => {const v436 = v98(v283(v283(v231(1, v435)))); (v226(v31(v436)) !== false ? v232(v433, "a case needs an =") : false); const v437 = v104(v433, v434, v30(v436), list(), list(), list()); const v438 = v21(v437); const v439 = (v440) => {return v62(v64(v438, v440, v441(v438, v283(v31(v436)))))}; if (v226(v44(v437)) !== false) {const v442 = v439(v236(v438, v46(v437))); return v35(v442, v37(v437), v341(list(v341(v254((v443 ??= value(symbol("pattern_code"))), v37(v437))), v86(v42(v437), v442))), v39(v437))} else {return v35(made((v444) => {return v439(direct(v44(v437))(v282(v444, v254(made((v445) => {return v236(v438, v228(v445))}, 1), v389(v315(v319(v39(v437)), 1), v39(v437))))))}, 1), v37(v437), list(), v39(v437))}}, v102f = made(v102, 3)   // one_case
const v103 = (v446) => {if (v223(v446, "x") !== false) {return v446} else {if (v223(v48(v446), "other") !== false) {return v231(1, v446)} else {return v341(list(list(v221("%constant"), v48(v446)), v49(v446), v341(v254((v443 ??= value(symbol("pattern_code"))), v50(v446))), v52(v446)))}}}, v103f = made(v103, 1)   // pattern_code
const v104 = (v447, v448, v449, v450, v451, v452) => {if (v226(v449) !== false) {return v45(v447, v451, v452, v450, list(), v448)} else {if (v225(v223(v240(v236(v447, v448)), "Π")) !== false) {return v232(v447, v243("too many patterns for ", v244(v236(v447, v448))))} else {return (true !== false ? v105(v447, v448, v449, v450, v451, v452, v106(v447, v5(v236(v447, v448)), v228(v449))) : undefined)}}}, v104f = made(v104, 6)   // patterns
const v105 = (v453, v454, v455, v456, v457, v458, v459) => {const v460 = v21(v459); const v461 = v6(v236(v460, v454)); const v462 = (v463) => {return v104(v460, v463, v283(v455), v307(v456, list(v43(v459))), v307(v457, list(v41(v459))), v307(v458, v42(v459)))}; if (v226(v44(v459)) !== false) {return v462(v263((v242 ??= value(symbol("type"))), direct(v461)(v236(v460, v228(v43(v459)))), 0))} else {if (v226(v283(v455)) !== false) {return v45(v460, v307(v457, list(v41(v459))), v458, v307(v456, list(v43(v459))), direct(v44(v459))(v461), v454)} else {return v232(v453, "a case for a constructor to respect must have it as the last pattern")}}}, v105f = made(v105, 7)   // after
const v106 = (v464, v465, v466) => {if ((v223(v224(v228(v81(v466))), "symbol") !== false ? v310(v464, v115(v228(v81(v466)))) : false) !== false) {return v108(v464, v465, v236(v464, v115(v228(v81(v466)))), v283(v81(v466)))} else {if (v223(v224(v466), "symbol") !== false) {const v467 = v78(v464, v466, v465); return v40(v21(v467), "x", list(list(v22(v467))), list(v22(v467), list()), list())} else {return (true !== false ? direct(direct(direct(v248(v240(v465), "pattern", (v468 ??= value(symbol("no_pattern")))))(v464))(v465))(v466) : undefined)}}}, v106f = made(v106, 3)   // pattern
const v107 = (v469, v470, v471) => {return v232(v469, v243("not a pattern for ", v244(v470)))}, v107f = made(v107, 3)   // no_pattern
const v108 = (v472, v473, v474, v475) => {((() => {const v482 = (v223(v240(v473), "made") !== false ? v223(v8(v473), v55(v474)) : false); if (v482 !== false) {return v482} else {return v232(v472, v243("not a pattern for ", v244(v473)))}})()); const v476 = v389(v49(v474), v9(v473)); const v477 = v104(v472, v263((v242 ??= value(symbol("type"))), v109(v54(v474), v254((v483 ??= value(symbol("worth"))), v476)), 0), v475, list(), list(), list()); const v478 = v21(v477); ((() => {const v484 = v226(v44(v477)); if (v484 !== false) {return v484} else {return v232(v472, "a case for a constructor to respect can't be inside another pattern")}})()); const v479 = v236(v478, v46(v477)); (v223(v240(v479), "Π") !== false ? v232(v472, "this constructor needs more patterns") : false); v111(v478, v9(v473), v9(v113(v472, v479))); const v480 = v110(v485(v48(v474), v476, 0), v254((v486 ??= value(symbol("head"))), v39(v477))); const v481 = v47(v48(v474), v49(v474), v37(v477), v236(v472, v114(v55(v474))), v116(v55(v474))); return v40(v478, v481, v42(v477), list(v480, v39(v477)), direct(v248(v240(v479), "respects", made((v487) => {return list()}, 1)))(v479))}, v108f = made(v108, 4)   // constructed
const v109 = (v488, v489) => {if (v226(v489) !== false) {return v488} else {return v109(direct(v6(v488))(v228(v489)), v283(v489))}}, v109f = made(v109, 2)   // instance
const v110 = (v490, v491) => {if (v226(v491) !== false) {return v490} else {return v110(list(v490, v228(v491)), v283(v491))}}, v110f = made(v110, 2)   // applied
const v111 = (v492, v493, v494) => {if (v226(v493) !== false) {return true} else {return (v112(v492, v15(v228(v493)), v16(v228(v493)), v16(v228(v494))) !== false ? v111(v492, v283(v493), v283(v494)) : false)}}, v111f = made(v111, 3)   // solve
const v112 = (v495, v496, v497, v498) => {if (v241(v496, v497, v498) !== false) {return true} else {if ((v223(v240(v497), "stuck") !== false ? (v223(v224(direct(v12(v497))(0)), "symbol") !== false ? v225(v499(direct(v12(v497))(0), v263(v496, v498, 0))) : false) : false) !== false) {v299(v495, direct(v12(v497))(0), v498); return true} else {return (true !== false ? v232(v495, v243("this pattern is for ", v243(v262(v263(v496, v498, 0)), v243(", not ", v262(v263(v496, v497, 0)))))) : undefined)}}}, v112f = made(v112, 4)   // solve_one
const v113 = (v501, v502) => {return direct(direct(v248(v240(v502), "makes", made((v503, v504) => {return v504}, 2)))(v501))(v502)}, v113f = made(v113, 2)   // what_makes
const v114 = (v505) => {return v221(v243(v227(v505), "%all"))}, v114f = made(v114, 1)   // siblings_of
const v115 = (v506) => {return v221(v243(v227(v506), "%con"))}, v115f = made(v115, 1)   // facts_of
const v116 = (v507) => {return v221(v243(v227(v507), "%view"))}, v116f = made(v116, 1)   // view_of
const v117 = (v508, v509) => {const v510 = v84(v508, v283(v509), list()); (v226(v28(v510)) !== false ? v232(v508, "expected data D:") : false); const v511 = v356(v21(v510), v283(v283(v231(1, v228(v28(v510)))))); v66(v21(v510), v18(v511)); const v512 = v87(v27(v510), v62(v18(v511))); const v513 = v236(v508, v512); const v514 = v3(v65(v508, "U", v33(v119(v513, list())))); const v515 = v73(v228(v509)); v76(v508, v228(v509), v515, v513, v517(v513, v515, list(v514))); const v516 = v254(direct(direct(direct(direct(direct((v518 ??= value(symbol("constructor"))))(v508))(v21(v510)))(v27(v510)))(v515))(v514), (v226(v19(v511)) !== false ? list() : v283(v228(v19(v511))))); v299(v508, v114(v515), v254((v519 ??= value(symbol("sibling"))), v516)); v299(v508, v116(v515), made((v520) => {return v520}, 1)); return v17(v307(list(v221("%begin"), v118(v515, v512, list(v514)), v100(v116(v515), v338(v221("v"), v221("v")))), v254((v521 ??= value(symbol("its_code"))), v516)), list())}, v117f = made(v117, 2)   // data_type
const v118 = (v522, v523, v524) => {return v100(v522, list(list(list(v429("rigid"), v523), list(v221("%constant"), v522)), v341(v524)))}, v118f = made(v118, 3)   // rigid_code
const v119 = (v525, v526) => {if (v223(v240(v525), "Π") !== false) {const v527 = v74(v5(v525)); return v119(direct(v6(v525))(v527), v307(v526, list(v14(v5(v525), v527))))} else {return (true !== false ? v32(v525, v526) : undefined)}}, v119f = made(v119, 2)   // unroll
const v120 = (v528, v529, v530, v531, v532, v533) => {const v534 = v283(v283(v231(1, v533))); ((() => {const v543 = (v223(v319(v534), 2) !== false ? v223(v240(v83(v534)), v221("block")) : false); if (v543 !== false) {return v543} else {return v232(v528, "expected c : type")}})()); const v535 = v328(v529, v231(1, v83(v534))); const v536 = v87(v530, v62(v535)); const v537 = v236(v528, v536); const v538 = v119(v537, list()); const v539 = v113(v528, v33(v538)); const v540 = (v544) => {return v545(v389(v319(v530), v544), 0)}; const v541 = v321(v319(v530), v34(v538)); (v318(v532, v66(v529, v535)) !== false ? v232(v528, v243(v227(v228(v534)), v243(" is too big for U ", v285(v532)))) : false); (v424(made((v546) => {return v225(v121(v531, v15(v546)))}, 1), v541) !== false ? v232(v528, "a constructor can't take functions from its own data type") : false); ((() => {const v547 = (v223(v240(v539), "made") !== false ? (v223(v8(v539), v531) !== false ? v223(v540(v9(v539)), v540(v34(v538))) : false) : false); if (v547 !== false) {return v547} else {return v232(v528, v243("a constructor must make its own data type, not ", v244(v539)))}})()); const v542 = v73(v228(v534)); v76(v528, v228(v534), v542, v537, v517(v537, v542, list(v319(v530), v537))); v299(v528, v115(v228(v534)), v53(v542, v319(v530), v537, v531)); return v56(list(v542, v319(v541)), v118(v542, v536, list(v319(v530), v536)))}, v120f = made(v120, 6)   // constructor
const v121 = (v548, v549) => {if (v223(v240(v549), "Π") !== false) {return (v225(v499(v548, v263((v242 ??= value(symbol("type"))), v5(v549), 0))) !== false ? v121(v548, direct(v6(v549))(v74(v5(v549)))) : false)} else {return (true !== false ? v225(v424(direct((v550 ??= value(symbol("mentions"))))(v548), ((v223(v240(v549), "made") !== false ? v223(v8(v549), v548) : false) !== false ? v545(v9(v549), 0) : list(v263((v242 ??= value(symbol("type"))), v549, 0))))) : undefined)}}, v121f = made(v121, 2)   // positive
let v125
let v127
const v221 = direct(primitive(symbol("string->symbol")))
const v223 = direct(primitive(symbol("equal?")))
const v224 = direct(primitive(symbol("kind")))
const v225 = (v551) => {return v552(v551, false)}, v225f = made(v225, 1)   // not
const v226 = direct(primitive(symbol("null?")))
const v227 = direct(value(symbol("name")), 1)
const v228 = direct(primitive(symbol("car")))
const v231 = direct(value(symbol("at")), 2)
const v232 = direct(value(symbol("complain")), 2)
const v236 = direct(value(symbol("evaluate")), 2)
const v240 = direct(value(symbol("tag")), 1)
const v241 = direct(value(symbol("equal")), 3)
let v242
const v243 = direct(primitive(symbol("string-append")))
const v244 = direct(value(symbol("type_text")), 1)
const v248 = direct(value(symbol("how")), 3)
const v252 = direct(primitive(symbol("+")))
const v253 = direct(value(symbol("largest")), 1)
const v254 = (v553, v554) => {if (v226(v554) !== false) {return null} else {return v312(direct(v553)(v228(v554)), v254(v553, v283(v554)))}}, v254f = made(v254, 1)   // map
const v256 = direct(value(symbol("arguments")), 1)
const v262 = direct(value(symbol("text")), 1)
const v263 = direct(value(symbol("quote")), 3)
const v268 = direct(primitive(symbol("extend")))
const v270 = direct(primitive(symbol("eval")))
const v275 = direct(primitive(symbol("bound?")))
const v276 = direct(value(symbol("put")), 3)
const v282 = direct(value(symbol("give")), 2)
const v283 = direct(primitive(symbol("cdr")))
const v285 = direct(primitive(symbol("show")))
const v286 = direct(value(symbol("fresh")), 1)
const v288 = direct(value(symbol("variable_of")), 2)
const v297 = direct(value(symbol("declare")), 3)
let v298
const v299 = direct(value(symbol("assign")), 3)
const v306 = direct(value(symbol("enter")), 1)
const v307 = (v555, v556) => {if (v226(v555) !== false) {return v556} else {return v312(v228(v555), v307(v283(v555), v556))}}, v307f = made(v307, 1)   // append
const v310 = direct(value(symbol("known")), 2)
const v312 = direct(primitive(symbol("cons")))
const v315 = direct(primitive(symbol("-")))
const v318 = direct(primitive(symbol("<")))
const v319 = direct(value(symbol("length")), 1)
const v320 = direct(value(symbol("symbolic")), 1)
const v321 = direct(value(symbol("drop")), 2)
const v328 = direct(value(symbol("group")), 2)
const v338 = direct(value(symbol("lambda")), 2)
const v341 = direct(value(symbol("data")), 1)
const v347 = direct(value(symbol("term")), 2)
const v356 = direct(value(symbol("fruit")), 2)
let v363
const v389 = direct(value(symbol("take")), 2)
let v401
let v415
const v419 = direct(value(symbol("terminates")), 2)
const v420 = direct(value(symbol("concat")), 1)
const v422 = direct(value(symbol("call_sizes")), 3)
const v423 = (v557, v558) => {if (v226(v558) !== false) {return null} else {if (direct(v557)(v228(v558)) !== false) {return v312(v228(v558), v423(v557, v283(v558)))} else {if (true !== false) {return v423(v557, v283(v558))} else {return undefined}}}}, v423f = made(v423, 1)   // filter
const v424 = (v559, v560) => {if (v226(v560) !== false) {return false} else {return ((v561) => v561 !== false ? v561 : v424(v559, v283(v560)))(direct(v559)(v228(v560)))}}, v424f = made(v424, 1)   // any
const v427 = direct(value(symbol("covers")), 1)
let v428
const v429 = direct(value(symbol("builtin")), 1)
let v430
const v441 = direct(value(symbol("expression")), 2)
let v443
let v468
let v483
const v485 = direct(value(symbol("call")), 3)
let v486
const v499 = direct(value(symbol("mentions")), 2)
const v517 = direct(value(symbol("rigid")), 3)
let v518
let v519
let v521
const v545 = direct(value(symbol("codes")), 2)
let v550
const v552 = direct(primitive(symbol("eq?")))
return {"positive": v121f, "constructor": v120f, "unroll": v119f, "rigid_code": v118f, "data_type": v117f, "view_of": v116f, "facts_of": v115f, "siblings_of": v114f, "what_makes": v113f, "solve_one": v112f, "solve": v111f, "applied": v110f, "instance": v109f, "constructed": v108f, "no_pattern": v107f, "pattern": v106f, "after": v105f, "patterns": v104f, "pattern_code": v103f, "one_case": v102f, "by_cases": v101f, "defined": v100f, "finish": v99f, "cut": v98f, "split_line": v97f, "definition": v96f, "number": v95f, "abstraction": v92f, "product": v91f, "universe": v90f, "under_binders": v89f, "reading": v88f, "products": v87f, "lambdas": v86f, "named": v85f, "telescope": v84f, "last": v83f, "prefixed": v82f, "words": v81f, "locals": v80f, "coded": v79f, "assume": v78f, "symbol_of": v77f, "introduce": v76f, "constant": v75f, "someone": v74f, "unique": v73f, "infer": v72f, "look": v71f, "seen": v70f, "shown": v69f, "level_in": v68f, "level_of": v67f, "level": v66f, "must_be": v65f, "expect": v64f, "value": v63f, "code": v62f, "type_of": v61f, "is_typed": v60f, "typed": v59f, "its_code": v58f, "sibling": v57f, "declared": v56f, "owner": v55f, "signature": v54f, "facts": v53f, "view": v52f, "siblings": v51f, "inner": v50f, "parameters": v49f, "maker": v48f, "constructor_shape": v47f, "left": v46f, "read_patterns": v45f, "respect": v44f, "tree": v43f, "variables": v42f, "shape": v41f, "read_pattern": v40f, "trees": v39f, "clause": v38f, "shapes": v37f, "body": v36f, "case": v35f, "inputs": v34f, "end": v33f, "unrolled": v32f, "equals": v31f, "before": v30f, "halves": v29f, "remaining": v28f, "binders": v27f, "opened": v26f, "rank": v25f, "local": v24f, "binder": v23f, "own": v22f, "scope": v21f, "assumed": v20f, "unused": v19f, "result": v18f, "parsed": v17f, "worth": v16f, "sort": v15f, "argument": v14f, "its_type": v13f, "unstuck": v12f, "stuck_value": v11f, "info": v10f, "operands": v9f, "atom": v8f, "made_value": v7f, "family": v6f, "domain": v5f, "arrow": v4f, "index": v3f, "form": v2f, "universe_type": v1f}

