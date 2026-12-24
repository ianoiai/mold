// fbf2ad8b96f0845d2f031b00cd0245f55761e051 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v121, v122) => {return list(v121, v122)}, v1f = made(v1, 2)   // universe_type
const v2 = (v123) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v123)}, v2f = made(v2, 1)   // form
const v3 = (v125) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v125))}, v3f = made(v3, 1)   // index
const v4 = (v127, v128, v129) => {return list(v127, v128, v129)}, v4f = made(v4, 3)   // arrow
const v5 = (v130) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v130))}, v5f = made(v5, 1)   // domain
const v6 = (v131) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v131)))}, v6f = made(v6, 1)   // family
const v7 = (v132, v133, v134, v135) => {return list(v132, v133, v134, v135)}, v7f = made(v7, 4)   // made_value
const v8 = (v136) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v136))}, v8f = made(v8, 1)   // atom
const v9 = (v137) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v137)))}, v9f = made(v9, 1)   // operands
const v10 = (v138) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v138))))}, v10f = made(v10, 1)   // info
const v11 = (v139, v140, v141) => {return list(v139, v140, v141)}, v11f = made(v11, 3)   // stuck_value
const v12 = (v142) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v142))}, v12f = made(v12, 1)   // unstuck
const v13 = (v143) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v143)))}, v13f = made(v13, 1)   // its_type
const v14 = (v144, v145) => {return list(v144, v145)}, v14f = made(v14, 2)   // argument
const v15 = (v146) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v146)}, v15f = made(v15, 1)   // sort
const v16 = (v147) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v147))}, v16f = made(v16, 1)   // worth
const v17 = (v148, v149) => {return list(v148, v149)}, v17f = made(v17, 2)   // parsed
const v18 = (v150) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v150)}, v18f = made(v18, 1)   // result
const v19 = (v151) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v151))}, v19f = made(v19, 1)   // unused
const v20 = (v152, v153) => {return list(v152, v153)}, v20f = made(v20, 2)   // assumed
const v21 = (v154) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v154)}, v21f = made(v21, 1)   // scope
const v22 = (v155) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v155))}, v22f = made(v22, 1)   // own
const v23 = (v156, v157, v158) => {return list(v156, v157, v158)}, v23f = made(v23, 3)   // binder
const v24 = (v159) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v159)}, v24f = made(v24, 1)   // local
const v25 = (v160) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v160)))}, v25f = made(v25, 1)   // rank
const v26 = (v161, v162, v163) => {return list(v161, v162, v163)}, v26f = made(v26, 3)   // opened
const v27 = (v164) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v164))}, v27f = made(v27, 1)   // binders
const v28 = (v165) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v165)))}, v28f = made(v28, 1)   // remaining
const v29 = (v166, v167) => {return list(v166, v167)}, v29f = made(v29, 2)   // halves
const v30 = (v168) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v168)}, v30f = made(v30, 1)   // before
const v31 = (v169) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v169))}, v31f = made(v31, 1)   // equals
const v32 = (v170, v171) => {return list(v170, v171)}, v32f = made(v32, 2)   // unrolled
const v33 = (v172) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v172)}, v33f = made(v33, 1)   // end
const v34 = (v173) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v173))}, v34f = made(v34, 1)   // inputs
const v35 = (v174, v175, v176, v177) => {return list(v174, v175, v176, v177)}, v35f = made(v35, 4)   // case
const v36 = (v178) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v178)}, v36f = made(v36, 1)   // body
const v37 = (v179) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v179))}, v37f = made(v37, 1)   // shapes
const v38 = (v180) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v180)))}, v38f = made(v38, 1)   // clause
const v39 = (v181) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v181))))}, v39f = made(v39, 1)   // trees
const v40 = (v182, v183, v184, v185, v186) => {return list(v182, v183, v184, v185, v186)}, v40f = made(v40, 5)   // read_pattern
const v41 = (v187) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v187))}, v41f = made(v41, 1)   // shape
const v42 = (v188) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v188)))}, v42f = made(v42, 1)   // variables
const v43 = (v189) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v189))))}, v43f = made(v43, 1)   // tree
const v44 = (v190) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v190)))))}, v44f = made(v44, 1)   // respect
const v45 = (v191, v192, v193, v194, v195, v196) => {return list(v191, v192, v193, v194, v195, v196)}, v45f = made(v45, 6)   // read_patterns
const v46 = (v197) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v197))))))}, v46f = made(v46, 1)   // left
const v47 = (v198, v199, v200, v201, v202) => {return list(v198, v199, v200, v201, v202)}, v47f = made(v47, 5)   // constructor_shape
const v48 = (v203) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v203)}, v48f = made(v48, 1)   // maker
const v49 = (v204) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v204))}, v49f = made(v49, 1)   // parameters
const v50 = (v205) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v205)))}, v50f = made(v50, 1)   // inner
const v51 = (v206) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v206))))}, v51f = made(v51, 1)   // siblings
const v52 = (v207) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v207)))))}, v52f = made(v52, 1)   // view
const v53 = (v208, v209, v210, v211) => {return list(v208, v209, v210, v211)}, v53f = made(v53, 4)   // facts
const v54 = (v212) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v212)))}, v54f = made(v54, 1)   // signature
const v55 = (v213) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v213))))}, v55f = made(v55, 1)   // owner
const v56 = (v214, v215) => {return list(v214, v215)}, v56f = made(v56, 2)   // declared
const v57 = (v216) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v216)}, v57f = made(v57, 1)   // sibling
const v58 = (v217) => {return direct((v124 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v126 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v217))}, v58f = made(v58, 1)   // its_code
const v59 = (v218, v219) => {return list(v220("%typed"), v219, v218)}, v59f = made(v59, 2)   // typed
const v60 = (v221) => {return (v222(v223(v221), "list") !== false ? (v224(v225(v221)) !== false ? v222(v226(v227(v221)), "%typed") : false) : false)}, v60f = made(v60, 1)   // is_typed
const v61 = (v228, v229) => {if (v60(v229) !== false) {return v230(1, v229)} else {return v231(v228, "untyped expression")}}, v61f = made(v61, 2)   // type_of
const v62 = (v232) => {return v230(2, v232)}, v62f = made(v62, 1)   // code
const v63 = (v233, v234) => {return v235(v233, v62(v234))}, v63f = made(v63, 2)   // value
const v64 = (v236, v237, v238) => {if (v222(v239(v61(v236, v238)), "hole") !== false) {return direct(direct(v230(1, v61(v236, v238)))(v236))(v237)} else {if (v240((v241 ??= value(symbol("type"))), v237, v61(v236, v238)) !== false) {return v238} else {return (true !== false ? v231(v236, v242("expected ", v242(v243(v237), v242(", got ", v243(v61(v236, v238)))))) : undefined)}}}, v64f = made(v64, 3)   // expect
const v65 = (v244, v245, v246) => {if (v222(v239(v246), v245) !== false) {return v246} else {return v231(v244, v242("not ", v242(v247(v245, "wrong", "a type"), v242(": this has type ", v243(v246)))))}}, v65f = made(v65, 3)   // must_be
const v66 = (v248, v249) => {return v3(v65(v248, "U", v61(v248, v249)))}, v66f = made(v66, 2)   // level
const v67 = (v250) => {if (v222(v239(v250), "U") !== false) {return v251(v3(v250), 1)} else {if (v222(v239(v250), "made") !== false) {return v227(v10(v250))} else {if (v222(v239(v250), "stuck") !== false) {return v3(v13(v250))} else {return (true !== false ? v252(v253(made((v254) => {return v68(v15(v254), v16(v254))}, 1), v255(v250))) : undefined)}}}}, v67f = made(v67, 1)   // level_of
const v68 = (v256, v257) => {if (v222(v239(v256), "U") !== false) {return v67(v257)} else {if (v222(v239(v256), "Π") !== false) {const v258 = v74(v5(v256)); return v68(direct(v6(v256))(v258), direct(v257)(v258))} else {return (true !== false ? 0 : undefined)}}}, v68f = made(v68, 2)   // level_in
const v69 = (v259, v260) => {if (v60(v260) !== false) {return v242(v261(v262(v230(1, v260), v63(v259, v260), 0)), v242(" : ", v243(v230(1, v260))))} else {return v260}}, v69f = made(v69, 2)   // shown
const v70 = (v263, v264, v265) => {const v266 = v267(v265); v71(v263, v264, v265, v266); return v269(v264, v266)}, v70f = made(v70, 3)   // seen
const v71 = (v270, v271, v272, v273) => {if ((v222(v223(v271), "symbol") !== false ? (v274(v271, v272) !== false ? v60(v269(v271, v272)) : false) : false) !== false) {return v275(v273, v271, direct(v270)(v269(v271, v272)))} else {if (v222(v223(v271), "list") !== false) {return v253(made((v276) => {return v71(v270, v276, v272, v273)}, 1), v271)} else {return (true !== false ? false : undefined)}}}, v71f = made(v71, 4)   // look
const v72 = (v277, v278, v279, v280) => {if (v222(v279, "") !== false) {return direct(v280)(v61(v277, v278))} else {return v281(v280, v282(v65(v277, v279, v61(v277, v278))))}}, v72f = made(v72, 4)   // infer
const v73 = (v283) => {return v220(v242(v226(v283), v242("%", v284(v285(0)))))}, v73f = made(v73, 1)   // unique
const v74 = (v286) => {return v287(v286, v73(v220("y")))}, v74f = made(v74, 1)   // someone
const v75 = (v288, v289, v290) => {return v17(v288, v290)}, v75f = made(v75, 3)   // constant
const v76 = (v291, v292, v293, v294, v295) => {v296(v291, v292, direct((v297 ??= value(symbol("constant"))))(v59(v293, v294))); v298(v291, v77(v292), v293); return v298(v291, v293, v295)}, v76f = made(v76, 5)   // introduce
const v77 = (v299) => {return v220(v242(v226(v299), "%is"))}, v77f = made(v77, 1)   // symbol_of
const v78 = (v300, v301, v302) => {const v303 = v305(v300); const v304 = v73(v301); v76(v303, v301, v304, v302, v287(v302, v304)); v298(v303, v220("%locals"), v306(v79(v300), list(list(v304, v302)))); return v20(v303, v304)}, v78f = made(v78, 3)   // assume
const v79 = (v307) => {if (v308(v307, v220("%locals")) !== false) {return v235(v307, v220("%locals"))} else {return list()}}, v79f = made(v79, 1)   // locals
const v80 = (v309) => {if (v222(v223(v309), "list") !== false) {return v81(v282(v282(v230(1, v309))))} else {if (v222(v223(v309), "number") !== false) {if (v222(v309, 0) !== false) {return list(v220("zero"))} else {return list(v220("suc"), v310(v309, 1))}} else {return (true !== false ? list(v309) : undefined)}}}, v80f = made(v80, 1)   // words
const v81 = (v311) => {if (((() => {const v312 = v313(v314(v311), 3); if (v312 !== false) {return v312} else {return v224((v222(v223(v230(1, v311)), "symbol") !== false ? v315(v226(v230(1, v311))) : false))}})()) !== false) {return v311} else {return (true !== false ? list(v230(1, v311), v227(v311), (v222(v314(v311), 3) !== false ? v230(2, v311) : list(v220("parens"), v306(list(v220("group"), 0), v316(2, v311))))) : undefined)}}, v81f = made(v81, 1)   // prefixed
const v82 = (v317) => {if (v225(v282(v317)) !== false) {return v227(v317)} else {return v82(v282(v317))}}, v82f = made(v82, 1)   // last
const v83 = (v318, v319, v320) => {if (((() => {const v321 = v225(v319); if (v321 !== false) {return v321} else {return v224(v222(v239(v82(v80(v227(v319)))), v220("block")))}})()) !== false) {return v26(v318, v320, v319)} else {const v322 = v323(v318, v230(1, v82(v80(v227(v319))))); const v324 = v84(v318, v80(v227(v319)), v322, v66(v318, v322), v320); return v83(v21(v324), v282(v319), v27(v324))}}, v83f = made(v83, 3)   // telescope
const v84 = (v325, v326, v327, v328, v329) => {if (v225(v282(v326)) !== false) {return list(v325, v329)} else {return (true !== false ? ((() => {const v330 = v78(v325, v227(v326), v63(v325, v327)); return v84(v21(v330), v282(v326), v327, v328, v306(v329, list(v23(v22(v330), v62(v327), v328))))})()) : undefined)}}, v84f = made(v84, 5)   // named
const v85 = (v331, v332) => {if (v225(v331) !== false) {return v332} else {return v333(v24(v227(v331)), v85(v282(v331), v332))}}, v85f = made(v85, 2)   // lambdas
const v86 = (v334, v335) => {if (v225(v334) !== false) {return v335} else {return v336(list("Π", v5(v227(v334)), v333(v24(v227(v334)), v86(v282(v334), v335))))}}, v86f = made(v86, 2)   // products
const v87 = (v337, v338, v339, v340) => {if (v222(v337, 0) !== false) {return v17(direct(v338)(v339), v340)} else {const v341 = v342(v339, v340); return v87(v310(v337, 1), made((v343) => {return direct(direct(v338)(v339))(v18(v341))}, 1), v339, v19(v341))}}, v87f = made(v87, 4)   // reading
const v88 = (v344, v345, v346) => {const v347 = v83(v345, v346, list()); if (((() => {const v348 = v225(v27(v347)); if (v348 !== false) {return v348} else {return ((() => {const v349 = v225(v28(v347)); if (v349 !== false) {return v349} else {return v224(v222(v226(v227(v28(v347))), "→"))}})())}})()) !== false) {return v231(v345, "expected (x : A) →")} else {const v350 = v351(v21(v347), v282(v28(v347))); return v17(direct(direct(direct(direct(v344)(v345))(v21(v347)))(v27(v347)))(v18(v350)), v19(v350))}}, v88f = made(v88, 3)   // under_binders
const v89 = (v352, v353) => {return v17(v59(v336(list("U", v227(v353))), list("U", v251(v227(v353), 1))), v282(v353))}, v89f = made(v89, 2)   // universe
const v90 = (v354, v355, v356, v357) => {return v59(v86(v356, v62(v357)), list("U", v252(v358(v66(v355, v357), v253((v359 ??= value(symbol("rank"))), v356)))))}, v90f = made(v90, 4)   // product
const v91 = (v360, v361, v362, v363) => {return v59(v85(v362, v62(v363)), v235(v360, v86(v362, v262((v241 ??= value(symbol("type"))), v61(v361, v363), 0))))}, v91f = made(v91, 4)   // abstraction
let v369; const v92 = (...a) => (v369 ??= direct(value(symbol("function")), 3))(...a)   // function
let v376; const v93 = (...a) => (v376 ??= direct(value(symbol("application")), 3))(...a)   // application
const v94 = (v377, v378) => {if (v224(v222(v223(v378), "number")) !== false) {return v231(v377, "only numbers can be written here")} else {if (v222(v378, 0) !== false) {return v18(v342(v377, list(v220("zero"))))} else {return (true !== false ? v93(v377, v18(v342(v377, list(v220("suc")))), v94(v377, v310(v378, 1))) : undefined)}}}, v94f = made(v94, 2)   // number
const v95 = (v379, v380) => {const v381 = v96(v282(v82(v380))); const v382 = v351(v379, v282(v282(v227(v381)))); v66(v379, v18(v382)); const v383 = v63(v379, v18(v382)); if (v224(v225(v19(v382))) !== false) {return v100(v379, v227(v380), v62(v18(v382)), v383, v282(v227(v19(v382))))} else {if (v222(v314(v381), 2) !== false) {return v98(v379, v227(v380), v73(v227(v380)), v383, v62(v64(v379, v383, v323(v379, v230(1, v381)))))} else {return v231(v379, "expected def x : A = a")}}}, v95f = made(v95, 2)   // definition
const v96 = (v384) => {if ((v225(v282(v384)) !== false ? v224(v225(v31(v97(v227(v384))))) : false) !== false) {return list(v30(v97(v227(v384))), v306(v385(2, v227(v384)), v282(v31(v97(v227(v384))))))} else {return (true !== false ? v384 : undefined)}}, v96f = made(v96, 1)   // split_line
const v97 = (v386) => {if (((() => {const v387 = v225(v386); if (v387 !== false) {return v387} else {return v222(v226(v227(v386)), "=")}})()) !== false) {return v29(list(), v386)} else {return (true !== false ? ((() => {const v388 = v97(v282(v386)); return v29(v358(v227(v386), v30(v388)), v31(v388))})()) : undefined)}}, v97f = made(v97, 1)   // cut
const v98 = (v389, v390, v391, v392, v393) => {v76(v389, v390, v391, v392, v235(v389, v393)); return v17(v99(v391, v393), list())}, v98f = made(v98, 5)   // finish
const v99 = (v394, v395) => {v275((v397 ??= value(symbol("program"))), v394, v395); return list(v220("%define"), v394, v395)}, v99f = made(v99, 2)   // defined
const v100 = (v398, v399, v400, v401, v402) => {const v403 = v73(v399); const v404 = v305(v398); v76(v404, v399, v403, v401, v287(v401, v403)); const v405 = v253(direct(direct((v411 ??= value(symbol("one_case"))))(v404))(v400), v402); const v406 = (v412) => {return v224(v222(v223(v36(v412)), "function"))}; const v407 = v314(v39(v227(v405))); const v408 = (v413) => {return ((() => {const v414 = v415(v407, v416(v253(made((v417) => {return v418(v403, v39(v417), v36(v417))}, 1), v413))); if (v414 !== false) {return v414} else {return v231(v398, v242(v226(v399), " might not terminate"))}})())}; const v409 = v419(made(v406, 1), v405); (v420(made((v421) => {return v224(v222(v314(v39(v421)), v407))}, 1), v405) !== false ? v231(v398, "every case needs the same number of patterns") : false); ((() => {const v422 = v423(v253((v424 ??= value(symbol("shapes"))), v405)); if (v422 !== false) {return v422} else {return v231(v398, v242(v226(v399), " doesn't cover every case"))}})()); v408(v409); const v410 = list(list(list(list(list(v425("clauses"), list(v220("%constant"), v403)), v407), v336(v253((v426 ??= value(symbol("clause"))), v409))), v336(list())), v400); v298(v404, v403, v235(v398, v410)); v298(v398, v403, v235(v398, v410)); v408(v306(v409, v253(made((v427) => {return v35(direct(v36(v427))(v235(v398, v403)), v37(v427), list(), v39(v427))}, 1), v419(made((v428) => {return v224(v406(v428))}, 1), v405)))); return v98(v398, v399, v403, v401, v410)}, v100f = made(v100, 5)   // by_cases
const v101 = (v429, v430, v431) => {const v432 = v97(v282(v282(v230(1, v431)))); (v225(v31(v432)) !== false ? v231(v429, "a case needs an =") : false); const v433 = v103(v429, v430, v30(v432), list(), list(), list()); const v434 = v21(v433); const v435 = (v436) => {return v62(v64(v434, v436, v437(v434, v282(v31(v432)))))}; if (v225(v44(v433)) !== false) {const v438 = v435(v235(v434, v46(v433))); return v35(v438, v37(v433), v336(list(v336(v253((v439 ??= value(symbol("pattern_code"))), v37(v433))), v85(v42(v433), v438))), v39(v433))} else {return v35(made((v440) => {return v435(direct(v44(v433))(v281(v440, v253(made((v441) => {return v235(v434, v227(v441))}, 1), v385(v310(v314(v39(v433)), 1), v39(v433))))))}, 1), v37(v433), list(), v39(v433))}}, v101f = made(v101, 3)   // one_case
const v102 = (v442) => {if (v222(v442, "x") !== false) {return v442} else {if (v222(v48(v442), "other") !== false) {return v230(1, v442)} else {return v336(list(list(v220("%constant"), v48(v442)), v49(v442), v336(v253((v439 ??= value(symbol("pattern_code"))), v50(v442))), v52(v442)))}}}, v102f = made(v102, 1)   // pattern_code
const v103 = (v443, v444, v445, v446, v447, v448) => {if (v225(v445) !== false) {return v45(v443, v447, v448, v446, list(), v444)} else {if (v224(v222(v239(v235(v443, v444)), "Π")) !== false) {return v231(v443, v242("too many patterns for ", v243(v235(v443, v444))))} else {return (true !== false ? v104(v443, v444, v445, v446, v447, v448, v105(v443, v5(v235(v443, v444)), v227(v445))) : undefined)}}}, v103f = made(v103, 6)   // patterns
const v104 = (v449, v450, v451, v452, v453, v454, v455) => {const v456 = v21(v455); const v457 = v6(v235(v456, v450)); const v458 = (v459) => {return v103(v456, v459, v282(v451), v306(v452, list(v43(v455))), v306(v453, list(v41(v455))), v306(v454, v42(v455)))}; if (v225(v44(v455)) !== false) {return v458(v262((v241 ??= value(symbol("type"))), direct(v457)(v235(v456, v227(v43(v455)))), 0))} else {if (v225(v282(v451)) !== false) {return v45(v456, v306(v453, list(v41(v455))), v454, v306(v452, list(v43(v455))), direct(v44(v455))(v457), v450)} else {return v231(v449, "a case for a constructor to respect must have it as the last pattern")}}}, v104f = made(v104, 7)   // after
const v105 = (v460, v461, v462) => {if ((v222(v223(v227(v80(v462))), "symbol") !== false ? v308(v460, v114(v227(v80(v462)))) : false) !== false) {return v107(v460, v461, v235(v460, v114(v227(v80(v462)))), v282(v80(v462)))} else {if (v222(v223(v462), "symbol") !== false) {const v463 = v78(v460, v462, v461); return v40(v21(v463), "x", list(list(v22(v463))), list(v22(v463), list()), list())} else {return (true !== false ? direct(direct(direct(v247(v239(v461), "pattern", (v464 ??= value(symbol("no_pattern")))))(v460))(v461))(v462) : undefined)}}}, v105f = made(v105, 3)   // pattern
const v106 = (v465, v466, v467) => {return v231(v465, v242("not a pattern for ", v243(v466)))}, v106f = made(v106, 3)   // no_pattern
const v107 = (v468, v469, v470, v471) => {((() => {const v478 = (v222(v239(v469), "made") !== false ? v222(v8(v469), v55(v470)) : false); if (v478 !== false) {return v478} else {return v231(v468, v242("not a pattern for ", v243(v469)))}})()); const v472 = v385(v49(v470), v9(v469)); const v473 = v103(v468, v262((v241 ??= value(symbol("type"))), v108(v54(v470), v253((v479 ??= value(symbol("worth"))), v472)), 0), v471, list(), list(), list()); const v474 = v21(v473); ((() => {const v480 = v225(v44(v473)); if (v480 !== false) {return v480} else {return v231(v468, "a case for a constructor to respect can't be inside another pattern")}})()); const v475 = v235(v474, v46(v473)); (v222(v239(v475), "Π") !== false ? v231(v468, "this constructor needs more patterns") : false); v110(v474, v9(v469), v9(v112(v468, v475))); const v476 = v109(v481(v48(v470), v472, 0), v253((v482 ??= value(symbol("head"))), v39(v473))); const v477 = v47(v48(v470), v49(v470), v37(v473), v235(v468, v113(v55(v470))), v115(v55(v470))); return v40(v474, v477, v42(v473), list(v476, v39(v473)), direct(v247(v239(v475), "respects", made((v483) => {return list()}, 1)))(v475))}, v107f = made(v107, 4)   // constructed
const v108 = (v484, v485) => {if (v225(v485) !== false) {return v484} else {return v108(direct(v6(v484))(v227(v485)), v282(v485))}}, v108f = made(v108, 2)   // instance
const v109 = (v486, v487) => {if (v225(v487) !== false) {return v486} else {return v109(list(v486, v227(v487)), v282(v487))}}, v109f = made(v109, 2)   // applied
const v110 = (v488, v489, v490) => {if (v225(v489) !== false) {return true} else {return (v111(v488, v15(v227(v489)), v16(v227(v489)), v16(v227(v490))) !== false ? v110(v488, v282(v489), v282(v490)) : false)}}, v110f = made(v110, 3)   // solve
const v111 = (v491, v492, v493, v494) => {if (v240(v492, v493, v494) !== false) {return true} else {if ((v222(v239(v493), "stuck") !== false ? (v222(v223(direct(v12(v493))(0)), "symbol") !== false ? v224(v495(direct(v12(v493))(0), v262(v492, v494, 0))) : false) : false) !== false) {v298(v491, direct(v12(v493))(0), v494); return true} else {return (true !== false ? v231(v491, v242("this pattern is for ", v242(v261(v262(v492, v494, 0)), v242(", not ", v261(v262(v492, v493, 0)))))) : undefined)}}}, v111f = made(v111, 4)   // solve_one
const v112 = (v497, v498) => {return direct(direct(v247(v239(v498), "makes", made((v499, v500) => {return v500}, 2)))(v497))(v498)}, v112f = made(v112, 2)   // what_makes
const v113 = (v501) => {return v220(v242(v226(v501), "%all"))}, v113f = made(v113, 1)   // siblings_of
const v114 = (v502) => {return v220(v242(v226(v502), "%con"))}, v114f = made(v114, 1)   // facts_of
const v115 = (v503) => {return v220(v242(v226(v503), "%view"))}, v115f = made(v115, 1)   // view_of
const v116 = (v504, v505) => {const v506 = v83(v504, v282(v505), list()); (v225(v28(v506)) !== false ? v231(v504, "expected data D:") : false); const v507 = v351(v21(v506), v282(v282(v230(1, v227(v28(v506)))))); v66(v21(v506), v18(v507)); const v508 = v86(v27(v506), v62(v18(v507))); const v509 = v235(v504, v508); const v510 = v3(v65(v504, "U", v33(v118(v509, list())))); const v511 = v73(v227(v505)); v76(v504, v227(v505), v511, v509, v513(v509, v511, list(v510))); const v512 = v253(direct(direct(direct(direct(direct((v514 ??= value(symbol("constructor"))))(v504))(v21(v506)))(v27(v506)))(v511))(v510), (v225(v19(v507)) !== false ? list() : v282(v227(v19(v507))))); v298(v504, v113(v511), v253((v515 ??= value(symbol("sibling"))), v512)); v298(v504, v115(v511), made((v516) => {return v516}, 1)); return v17(v306(list(v220("%begin"), v117(v511, v508, list(v510)), v99(v115(v511), v333(v220("v"), v220("v")))), v253((v517 ??= value(symbol("its_code"))), v512)), list())}, v116f = made(v116, 2)   // data_type
const v117 = (v518, v519, v520) => {return v99(v518, list(list(list(v425("rigid"), v519), list(v220("%constant"), v518)), v336(v520)))}, v117f = made(v117, 3)   // rigid_code
const v118 = (v521, v522) => {if (v222(v239(v521), "Π") !== false) {const v523 = v74(v5(v521)); return v118(direct(v6(v521))(v523), v306(v522, list(v14(v5(v521), v523))))} else {return (true !== false ? v32(v521, v522) : undefined)}}, v118f = made(v118, 2)   // unroll
const v119 = (v524, v525, v526, v527, v528, v529) => {const v530 = v282(v282(v230(1, v529))); ((() => {const v539 = (v222(v314(v530), 2) !== false ? v222(v239(v82(v530)), v220("block")) : false); if (v539 !== false) {return v539} else {return v231(v524, "expected c : type")}})()); const v531 = v323(v525, v230(1, v82(v530))); const v532 = v86(v526, v62(v531)); const v533 = v235(v524, v532); const v534 = v118(v533, list()); const v535 = v112(v524, v33(v534)); const v536 = (v540) => {return v541(v385(v314(v526), v540), 0)}; const v537 = v316(v314(v526), v34(v534)); (v313(v528, v66(v525, v531)) !== false ? v231(v524, v242(v226(v227(v530)), v242(" is too big for U ", v284(v528)))) : false); (v420(made((v542) => {return v224(v120(v527, v15(v542)))}, 1), v537) !== false ? v231(v524, "a constructor can't take functions from its own data type") : false); ((() => {const v543 = (v222(v239(v535), "made") !== false ? (v222(v8(v535), v527) !== false ? v222(v536(v9(v535)), v536(v34(v534))) : false) : false); if (v543 !== false) {return v543} else {return v231(v524, v242("a constructor must make its own data type, not ", v243(v535)))}})()); const v538 = v73(v227(v530)); v76(v524, v227(v530), v538, v533, v513(v533, v538, list(v314(v526), v533))); v298(v524, v114(v227(v530)), v53(v538, v314(v526), v533, v527)); return v56(list(v538, v314(v537)), v117(v538, v532, list(v314(v526), v532)))}, v119f = made(v119, 6)   // constructor
const v120 = (v544, v545) => {if (v222(v239(v545), "Π") !== false) {return (v224(v495(v544, v262((v241 ??= value(symbol("type"))), v5(v545), 0))) !== false ? v120(v544, direct(v6(v545))(v74(v5(v545)))) : false)} else {return (true !== false ? v224(v420(direct((v546 ??= value(symbol("mentions"))))(v544), ((v222(v239(v545), "made") !== false ? v222(v8(v545), v544) : false) !== false ? v541(v9(v545), 0) : list(v262((v241 ??= value(symbol("type"))), v545, 0))))) : undefined)}}, v120f = made(v120, 2)   // positive
let v124
let v126
const v220 = direct(primitive(symbol("string->symbol")))
const v222 = direct(primitive(symbol("equal?")))
const v223 = direct(primitive(symbol("kind")))
const v224 = (v547) => {return v548(v547, false)}, v224f = made(v224, 1)   // not
const v225 = direct(primitive(symbol("null?")))
const v226 = direct(value(symbol("name")), 1)
const v227 = direct(primitive(symbol("car")))
const v230 = direct(value(symbol("at")), 2)
const v231 = direct(value(symbol("complain")), 2)
const v235 = direct(value(symbol("evaluate")), 2)
const v239 = direct(value(symbol("tag")), 1)
const v240 = direct(value(symbol("equal")), 3)
let v241
const v242 = direct(primitive(symbol("string-append")))
const v243 = direct(value(symbol("type_text")), 1)
const v247 = direct(value(symbol("how")), 3)
const v251 = direct(primitive(symbol("+")))
const v252 = direct(value(symbol("largest")), 1)
const v253 = (v549, v550) => {if (v225(v550) !== false) {return null} else {return v358(direct(v549)(v227(v550)), v253(v549, v282(v550)))}}, v253f = made(v253, 1)   // map
const v255 = direct(value(symbol("arguments")), 1)
const v261 = direct(value(symbol("text")), 1)
const v262 = direct(value(symbol("quote")), 3)
const v267 = direct(primitive(symbol("extend")))
const v269 = direct(primitive(symbol("eval")))
const v274 = direct(primitive(symbol("bound?")))
const v275 = direct(value(symbol("put")), 3)
const v281 = direct(value(symbol("give")), 2)
const v282 = direct(primitive(symbol("cdr")))
const v284 = direct(primitive(symbol("show")))
const v285 = direct(value(symbol("fresh")), 1)
const v287 = direct(value(symbol("variable_of")), 2)
const v296 = direct(value(symbol("declare")), 3)
let v297
const v298 = direct(value(symbol("assign")), 3)
const v305 = direct(value(symbol("enter")), 1)
const v306 = (v551, v552) => {if (v225(v551) !== false) {return v552} else {return v358(v227(v551), v306(v282(v551), v552))}}, v306f = made(v306, 1)   // append
const v308 = direct(value(symbol("known")), 2)
const v310 = direct(primitive(symbol("-")))
const v313 = direct(primitive(symbol("<")))
const v314 = direct(value(symbol("length")), 1)
const v315 = direct(value(symbol("symbolic")), 1)
const v316 = direct(value(symbol("drop")), 2)
const v323 = direct(value(symbol("group")), 2)
const v333 = direct(value(symbol("lambda")), 2)
const v336 = direct(value(symbol("data")), 1)
const v342 = direct(value(symbol("term")), 2)
const v351 = direct(value(symbol("fruit")), 2)
const v358 = direct(primitive(symbol("cons")))
let v359
const v385 = direct(value(symbol("take")), 2)
let v397
let v411
const v415 = direct(value(symbol("terminates")), 2)
const v416 = direct(value(symbol("concat")), 1)
const v418 = direct(value(symbol("call_sizes")), 3)
const v419 = (v553, v554) => {if (v225(v554) !== false) {return null} else {if (direct(v553)(v227(v554)) !== false) {return v358(v227(v554), v419(v553, v282(v554)))} else {if (true !== false) {return v419(v553, v282(v554))} else {return undefined}}}}, v419f = made(v419, 1)   // filter
const v420 = (v555, v556) => {if (v225(v556) !== false) {return false} else {return ((v557) => v557 !== false ? v557 : v420(v555, v282(v556)))(direct(v555)(v227(v556)))}}, v420f = made(v420, 1)   // any
const v423 = direct(value(symbol("covers")), 1)
let v424
const v425 = direct(value(symbol("builtin")), 1)
let v426
const v437 = direct(value(symbol("expression")), 2)
let v439
let v464
let v479
const v481 = direct(value(symbol("call")), 3)
let v482
const v495 = direct(value(symbol("mentions")), 2)
const v513 = direct(value(symbol("rigid")), 3)
let v514
let v515
let v517
const v541 = direct(value(symbol("codes")), 2)
let v546
const v548 = direct(primitive(symbol("eq?")))
return {"positive": v120f, "constructor": v119f, "unroll": v118f, "rigid_code": v117f, "data_type": v116f, "view_of": v115f, "facts_of": v114f, "siblings_of": v113f, "what_makes": v112f, "solve_one": v111f, "solve": v110f, "applied": v109f, "instance": v108f, "constructed": v107f, "no_pattern": v106f, "pattern": v105f, "after": v104f, "patterns": v103f, "pattern_code": v102f, "one_case": v101f, "by_cases": v100f, "defined": v99f, "finish": v98f, "cut": v97f, "split_line": v96f, "definition": v95f, "number": v94f, "abstraction": v91f, "product": v90f, "universe": v89f, "under_binders": v88f, "reading": v87f, "products": v86f, "lambdas": v85f, "named": v84f, "telescope": v83f, "last": v82f, "prefixed": v81f, "words": v80f, "locals": v79f, "assume": v78f, "symbol_of": v77f, "introduce": v76f, "constant": v75f, "someone": v74f, "unique": v73f, "infer": v72f, "look": v71f, "seen": v70f, "shown": v69f, "level_in": v68f, "level_of": v67f, "level": v66f, "must_be": v65f, "expect": v64f, "value": v63f, "code": v62f, "type_of": v61f, "is_typed": v60f, "typed": v59f, "its_code": v58f, "sibling": v57f, "declared": v56f, "owner": v55f, "signature": v54f, "facts": v53f, "view": v52f, "siblings": v51f, "inner": v50f, "parameters": v49f, "maker": v48f, "constructor_shape": v47f, "left": v46f, "read_patterns": v45f, "respect": v44f, "tree": v43f, "variables": v42f, "shape": v41f, "read_pattern": v40f, "trees": v39f, "clause": v38f, "shapes": v37f, "body": v36f, "case": v35f, "inputs": v34f, "end": v33f, "unrolled": v32f, "equals": v31f, "before": v30f, "halves": v29f, "remaining": v28f, "binders": v27f, "opened": v26f, "rank": v25f, "local": v24f, "binder": v23f, "own": v22f, "scope": v21f, "assumed": v20f, "unused": v19f, "result": v18f, "parsed": v17f, "worth": v16f, "sort": v15f, "argument": v14f, "its_type": v13f, "unstuck": v12f, "stuck_value": v11f, "info": v10f, "operands": v9f, "atom": v8f, "made_value": v7f, "family": v6f, "domain": v5f, "arrow": v4f, "index": v3f, "form": v2f, "universe_type": v1f}

