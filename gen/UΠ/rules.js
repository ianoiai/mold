// 16ef3d5305104e47e90d09c02bd4b03bf2a69dde digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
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
const v53 = (v225, v226, v227) => {const v228 = v229(v227); v54(v225, v226, v227, v228); return v231(v226, v228)}, v53f = made(v53, 3)   // seen
const v54 = (v232, v233, v234, v235) => {if ((v178(v179(v233), "symbol") !== false ? (v236(v233, v234) !== false ? v43(v231(v233, v234)) : false) : false) !== false) {return v237(v235, v233, direct(v232)(v231(v233, v234)))} else {if (v178(v179(v233), "list") !== false) {return v212(made((v238) => {return v54(v232, v238, v234, v235)}, 1), v233)} else {return (true !== false ? false : undefined)}}}, v54f = made(v54, 4)   // look
const v55 = (v239, v240, v241, v242) => {if (v178(v241, "") !== false) {return direct(v242)(v44(v239, v240))} else {return v243(v242, v244(v48(v239, v241, v44(v239, v240))))}}, v55f = made(v55, 4)   // infer
const v56 = (v245) => {return v176(v198(v182(v245), v198("%", v246(v247(0)))))}, v56f = made(v56, 1)   // unique
const v57 = (v248) => {return v249(v248, v56(v176("y")))}, v57f = made(v57, 1)   // someone
const v58 = (v250, v251, v252) => {return v1(v250, v252)}, v58f = made(v58, 3)   // constant
const v59 = (v253, v254, v255, v256, v257) => {v258(v253, v254, direct((v259 ??= value(symbol("constant"))))(v42(v255, v256))); v260(v253, v60(v254), v255); return v260(v253, v255, v257)}, v59f = made(v59, 5)   // introduce
const v60 = (v261) => {return v176(v198(v182(v261), "%is"))}, v60f = made(v60, 1)   // symbol_of
const v61 = (v262, v263, v264) => {const v265 = v267(v262); const v266 = v56(v263); v59(v265, v263, v266, v264, v249(v264, v266)); v260(v265, v176("%locals"), v268(v63(v262), list(v7(v266, v264)))); return v4(v265, v266)}, v61f = made(v61, 3)   // assume
const v62 = (v269, v270) => {if (v271(v269, v176("%codes")) !== false) {const v272 = v191(v269, v176("%codes")); return v237(v272, v176("codes"), v273(v270, v231(v176("codes"), v272)))} else {return v270}}, v62f = made(v62, 2)   // coded
const v63 = (v274) => {if (v271(v274, v176("%locals")) !== false) {return v191(v274, v176("%locals"))} else {return list()}}, v63f = made(v63, 1)   // locals
const v64 = (v275) => {if (v178(v179(v275), "list") !== false) {return v65(v244(v244(v186(1, v275))))} else {if (v178(v179(v275), "number") !== false) {if (v178(v275, 0) !== false) {return list(v176("zero"))} else {return list(v176("suc"), v276(v275, 1))}} else {return (true !== false ? list(v275) : undefined)}}}, v64f = made(v64, 1)   // words
const v65 = (v277) => {if (((() => {const v278 = v279(v280(v277), 3); if (v278 !== false) {return v278} else {return v180((v178(v179(v186(1, v277)), "symbol") !== false ? v281(v182(v186(1, v277))) : false))}})()) !== false) {return v277} else {return (true !== false ? list(v186(1, v277), v183(v277), (v178(v280(v277), 3) !== false ? v186(2, v277) : list(v176("parens"), v268(list(v176("group"), 0), v282(2, v277))))) : undefined)}}, v65f = made(v65, 1)   // prefixed
const v66 = (v283) => {if (v181(v244(v283)) !== false) {return v183(v283)} else {return v66(v244(v283))}}, v66f = made(v66, 1)   // last
const v67 = (v284, v285, v286) => {if (((() => {const v287 = v181(v285); if (v287 !== false) {return v287} else {return v180(v178(v195(v66(v64(v183(v285)))), v176("block")))}})()) !== false) {return v13(v284, v286, v285)} else {const v288 = v289(v284, v186(1, v66(v64(v183(v285))))); const v290 = v68(v284, v64(v183(v285)), v288, v49(v284, v288), v286); return v67(v5(v290), v244(v285), v14(v290))}}, v67f = made(v67, 3)   // telescope
const v68 = (v291, v292, v293, v294, v295) => {if (v181(v244(v292)) !== false) {return list(v291, v295)} else {return (true !== false ? ((() => {const v296 = v61(v291, v183(v292), v46(v291, v293)); return v68(v5(v296), v244(v292), v293, v294, v268(v295, list(v10(v6(v296), v45(v293), v294))))})()) : undefined)}}, v68f = made(v68, 5)   // named
const v69 = (v297, v298) => {if (v181(v297) !== false) {return v298} else {return v299(v8(v183(v297)), v69(v244(v297), v298))}}, v69f = made(v69, 2)   // lambdas
const v70 = (v300, v301) => {if (v181(v300) !== false) {return v301} else {return v302(list("Π", v11(v183(v300)), v299(v8(v183(v300)), v70(v244(v300), v301))))}}, v70f = made(v70, 2)   // products
const v71 = (v303, v304, v305, v306) => {if (v178(v303, 0) !== false) {return v1(direct(v304)(v305), v306)} else {const v307 = v308(v305, v306); return v71(v276(v303, 1), made((v309) => {return direct(direct(v304)(v305))(v2(v307))}, 1), v305, v3(v307))}}, v71f = made(v71, 4)   // reading
const v72 = (v310, v311, v312) => {const v313 = v67(v311, v312, list()); if (((() => {const v314 = v181(v14(v313)); if (v314 !== false) {return v314} else {return ((() => {const v315 = v181(v15(v313)); if (v315 !== false) {return v315} else {return v180(v178(v182(v183(v15(v313))), "→"))}})())}})()) !== false) {return v187(v311, "expected (x : A) →")} else {const v316 = v317(v5(v313), v244(v15(v313))); return v1(direct(direct(direct(direct(v310)(v311))(v5(v313)))(v14(v313)))(v2(v316)), v3(v316))}}, v72f = made(v72, 3)   // under_binders
const v73 = (v318, v319) => {return v1(v42(v302(list("U", v183(v319))), list("U", v208(v183(v319), 1))), v244(v319))}, v73f = made(v73, 2)   // universe
const v74 = (v320, v321, v322, v323) => {return v42(v70(v322, v45(v323)), list("U", v211(v273(v49(v321, v323), v212((v324 ??= value(symbol("rank"))), v322)))))}, v74f = made(v74, 4)   // product
const v75 = (v325, v326, v327, v328) => {return v42(v69(v327, v45(v328)), v191(v325, v70(v327, v224((v197 ??= value(symbol("type"))), v44(v326, v328), 0))))}, v75f = made(v75, 4)   // abstraction
let v334; const v76 = (...a) => (v334 ??= direct(value(symbol("function")), 3))(...a)   // function
const v77 = (v335, v336, v337) => {return direct(direct(direct(v203(v195(v44(v335, v336)), "apply", (v338 ??= value(symbol("call_function")))))(v335))(v336))(v337)}, v77f = made(v77, 3)   // application
let v345; const v78 = (...a) => (v345 ??= direct(value(symbol("call_function")), 3))(...a)   // call_function
const v79 = (v346, v347) => {if (v180(v178(v179(v347), "number")) !== false) {return v187(v346, "only numbers can be written here")} else {if (v178(v347, 0) !== false) {return v2(v308(v346, list(v176("zero"))))} else {return (true !== false ? v77(v346, v2(v308(v346, list(v176("suc")))), v79(v346, v276(v347, 1))) : undefined)}}}, v79f = made(v79, 2)   // number
const v80 = (v348, v349) => {const v350 = v81(v244(v66(v349))); const v351 = v317(v348, v244(v244(v183(v350)))); v49(v348, v2(v351)); const v352 = v46(v348, v2(v351)); if (v180(v181(v3(v351))) !== false) {return v85(v348, v183(v349), v45(v2(v351)), v352, v244(v183(v3(v351))))} else {if (v178(v280(v350), 2) !== false) {return v83(v348, v183(v349), v56(v183(v349)), v352, v45(v47(v348, v352, v289(v348, v186(1, v350)))))} else {return v187(v348, "expected def x : A = a")}}}, v80f = made(v80, 2)   // definition
const v81 = (v353) => {if ((v181(v244(v353)) !== false ? v180(v181(v18(v82(v183(v353))))) : false) !== false) {return list(v17(v82(v183(v353))), v268(v354(2, v183(v353)), v244(v18(v82(v183(v353))))))} else {return (true !== false ? v353 : undefined)}}, v81f = made(v81, 1)   // split_line
const v82 = (v355) => {if (((() => {const v356 = v181(v355); if (v356 !== false) {return v356} else {return v178(v182(v183(v355)), "=")}})()) !== false) {return v16(list(), v355)} else {return (true !== false ? ((() => {const v357 = v82(v244(v355)); return v16(v273(v183(v355), v17(v357)), v18(v357))})()) : undefined)}}, v82f = made(v82, 1)   // cut
const v83 = (v358, v359, v360, v361, v362) => {v59(v358, v359, v360, v361, v191(v358, v362)); return v1(v84(v360, v362), list())}, v83f = made(v83, 5)   // finish
const v84 = (v363, v364) => {v237((v366 ??= value(symbol("program"))), v363, v364); return list(v176("%define"), v363, v364)}, v84f = made(v84, 2)   // defined
const v85 = (v367, v368, v369, v370, v371) => {const v372 = v56(v368); const v373 = v267(v367); v59(v373, v368, v372, v370, v249(v370, v372)); const v374 = v212(direct(direct((v380 ??= value(symbol("one_case"))))(v373))(v369), v371); const v375 = (v381) => {return v180(v178(v179(v23(v381)), "function"))}; const v376 = v280(v26(v183(v374))); const v377 = (v382) => {return ((() => {const v383 = v384(v376, v385(v212(made((v386) => {return v387(v372, v26(v386), v23(v386))}, 1), v382))); if (v383 !== false) {return v383} else {return v187(v367, v198(v182(v368), " might not terminate"))}})())}; const v378 = v388(made(v375, 1), v374); (v389(made((v390) => {return v180(v178(v280(v26(v390)), v376))}, 1), v374) !== false ? v187(v367, "every case needs the same number of patterns") : false); ((() => {const v391 = v392(v212((v393 ??= value(symbol("shapes"))), v374)); if (v391 !== false) {return v391} else {return v187(v367, v198(v182(v368), " doesn't cover every case"))}})()); v377(v378); const v379 = list(list(list(list(list(v394("clauses"), list(v176("%constant"), v372)), v376), v302(v212((v395 ??= value(symbol("clause"))), v378))), v302(list())), v369); v260(v373, v372, v191(v367, v379)); v260(v367, v372, v191(v367, v379)); v377(v268(v378, v212(made((v396) => {return v22(direct(v23(v396))(v191(v367, v372)), v24(v396), list(), v26(v396))}, 1), v388(made((v397) => {return v180(v375(v397))}, 1), v374)))); return v83(v367, v368, v372, v370, v379)}, v85f = made(v85, 5)   // by_cases
const v86 = (v398, v399, v400) => {const v401 = v82(v244(v244(v186(1, v400)))); (v181(v18(v401)) !== false ? v187(v398, "a case needs an =") : false); const v402 = v88(v398, v399, v17(v401), list(), list(), list()); const v403 = v5(v402); const v404 = (v405) => {return v45(v47(v403, v405, v406(v403, v244(v18(v401)))))}; if (v181(v31(v402)) !== false) {const v407 = v404(v191(v403, v33(v402))); return v22(v407, v24(v402), v302(list(v302(v212((v408 ??= value(symbol("pattern_code"))), v24(v402))), v69(v29(v402), v407))), v26(v402))} else {return v22(made((v409) => {return v404(direct(v31(v402))(v243(v409, v212(made((v410) => {return v191(v403, v411(v410))}, 1), v354(v276(v280(v26(v402)), 1), v26(v402))))))}, 1), v24(v402), list(), v26(v402))}}, v86f = made(v86, 3)   // one_case
const v87 = (v412) => {if (v178(v412, "x") !== false) {return v412} else {if (v178(v35(v412), "other") !== false) {return v186(1, v412)} else {return v302(list(list(v176("%constant"), v35(v412)), v36(v412), v302(v212((v408 ??= value(symbol("pattern_code"))), v413(v412))), v414(v412)))}}}, v87f = made(v87, 1)   // pattern_code
const v88 = (v415, v416, v417, v418, v419, v420) => {if (v181(v417) !== false) {return v32(v415, v419, v420, v418, list(), v416)} else {if (v180(v178(v195(v191(v415, v416)), "Π")) !== false) {return v187(v415, v198("too many patterns for ", v199(v191(v415, v416))))} else {return (true !== false ? v89(v415, v416, v417, v418, v419, v420, v90(v415, v11(v191(v415, v416)), v183(v417))) : undefined)}}}, v88f = made(v88, 6)   // patterns
const v89 = (v421, v422, v423, v424, v425, v426, v427) => {const v428 = v5(v427); const v429 = v220(v191(v428, v422)); const v430 = (v431) => {return v88(v428, v431, v244(v423), v268(v424, list(v30(v427))), v268(v425, list(v28(v427))), v268(v426, v29(v427)))}; if (v181(v31(v427)) !== false) {return v430(v224((v197 ??= value(symbol("type"))), direct(v429)(v191(v428, v411(v30(v427)))), 0))} else {if (v181(v244(v423)) !== false) {return v32(v428, v268(v425, list(v28(v427))), v426, v268(v424, list(v30(v427))), direct(v31(v427))(v429), v422)} else {return v187(v421, "a case for a constructor to respect must have it as the last pattern")}}}, v89f = made(v89, 7)   // after
const v90 = (v432, v433, v434) => {if ((v178(v179(v183(v64(v434))), "symbol") !== false ? v271(v432, v99(v183(v64(v434)))) : false) !== false) {return v92(v432, v433, v191(v432, v99(v183(v64(v434)))), v244(v64(v434)))} else {if (v178(v179(v434), "symbol") !== false) {const v435 = v61(v432, v434, v433); return v27(v5(v435), "x", list(list(v6(v435))), v436(v6(v435), list()), list())} else {return (true !== false ? direct(direct(direct(v203(v195(v433), "pattern", (v437 ??= value(symbol("no_pattern")))))(v432))(v433))(v434) : undefined)}}}, v90f = made(v90, 3)   // pattern
const v91 = (v438, v439, v440) => {return v187(v438, v198("not a pattern for ", v199(v439)))}, v91f = made(v91, 3)   // no_pattern
const v92 = (v441, v442, v443, v444) => {((() => {const v451 = (v178(v195(v442), "made") !== false ? v178(v452(v442), v38(v443)) : false); if (v451 !== false) {return v451} else {return v187(v441, v198("not a pattern for ", v199(v442)))}})()); const v445 = v354(v36(v443), v453(v442)); const v446 = v88(v441, v224((v197 ??= value(symbol("type"))), v93(v37(v443), v212((v454 ??= value(symbol("worth"))), v445)), 0), v444, list(), list(), list()); const v447 = v5(v446); ((() => {const v455 = v181(v31(v446)); if (v455 !== false) {return v455} else {return v187(v441, "a case for a constructor to respect can't be inside another pattern")}})()); const v448 = v191(v447, v33(v446)); (v178(v195(v448), "Π") !== false ? v187(v441, "this constructor needs more patterns") : false); v95(v447, v453(v442), v453(v97(v441, v448))); const v449 = v94(v456(v35(v443), v445, 0), v212((v457 ??= value(symbol("whole"))), v26(v446))); const v450 = v458(v35(v443), v36(v443), v24(v446), v100(v38(v443)), v191(v441, v98(v38(v443)))); return v27(v447, v450, v29(v446), v436(v449, v26(v446)), direct(v203(v195(v448), "respects", made((v459) => {return list()}, 1)))(v448))}, v92f = made(v92, 4)   // constructed
const v93 = (v460, v461) => {if (v181(v461) !== false) {return v460} else {return v93(direct(v220(v460))(v183(v461)), v244(v461))}}, v93f = made(v93, 2)   // instance
const v94 = (v462, v463) => {if (v181(v463) !== false) {return v462} else {return v94(list(v462, v183(v463)), v244(v463))}}, v94f = made(v94, 2)   // applied
const v95 = (v464, v465, v466) => {if (v181(v465) !== false) {return true} else {return (v96(v464, v214(v183(v465)), v215(v183(v465)), v215(v183(v466))) !== false ? v95(v464, v244(v465), v244(v466)) : false)}}, v95f = made(v95, 3)   // solve
const v96 = (v467, v468, v469, v470) => {if (v196(v468, v469, v470) !== false) {return true} else {if ((v178(v195(v469), "stuck") !== false ? (v178(v179(direct(v471(v469))(0)), "symbol") !== false ? v180(v472(direct(v471(v469))(0), v224(v468, v470, 0))) : false) : false) !== false) {v260(v467, direct(v471(v469))(0), v470); return true} else {return (true !== false ? v187(v467, v198("this pattern is for ", v198(v223(v224(v468, v470, 0)), v198(", not ", v223(v224(v468, v469, 0)))))) : undefined)}}}, v96f = made(v96, 4)   // solve_one
const v97 = (v474, v475) => {return direct(direct(v203(v195(v475), "makes", made((v476, v477) => {return v477}, 2)))(v474))(v475)}, v97f = made(v97, 2)   // what_makes
const v98 = (v478) => {return v176(v198(v182(v478), "%all"))}, v98f = made(v98, 1)   // siblings_of
const v99 = (v479) => {return v176(v198(v182(v479), "%con"))}, v99f = made(v99, 1)   // facts_of
const v100 = (v480) => {return v176(v198(v182(v480), "%view"))}, v100f = made(v100, 1)   // view_of
const v101 = (v481, v482) => {const v483 = v67(v481, v244(v482), list()); (v181(v15(v483)) !== false ? v187(v481, "expected data D:") : false); const v484 = v317(v5(v483), v244(v244(v186(1, v183(v15(v483)))))); v49(v5(v483), v2(v484)); const v485 = v70(v14(v483), v45(v2(v484))); const v486 = v191(v481, v485); const v487 = v206(v48(v481, "U", v20(v103(v486, list())))); const v488 = v56(v183(v482)); v59(v481, v183(v482), v488, v486, v490(v486, v488, list(v487))); const v489 = v212(direct(direct(direct(direct(direct((v491 ??= value(symbol("constructor"))))(v481))(v5(v483)))(v14(v483)))(v488))(v487), (v181(v3(v484)) !== false ? list() : v244(v183(v3(v484))))); v260(v481, v98(v488), v212((v492 ??= value(symbol("sibling"))), v489)); v260(v481, v100(v488), made((v493) => {return v493}, 1)); return v1(v268(list(v176("%begin"), v102(v488, v485, list(v487)), v84(v100(v488), v299(v176("v"), v176("v")))), v212((v494 ??= value(symbol("its_code"))), v489)), list())}, v101f = made(v101, 2)   // data_type
const v102 = (v495, v496, v497) => {return v84(v495, list(list(list(v394("rigid"), v496), list(v176("%constant"), v495)), v302(v497)))}, v102f = made(v102, 3)   // rigid_code
const v103 = (v498, v499) => {if (v178(v195(v498), "Π") !== false) {const v500 = v57(v11(v498)); return v103(direct(v220(v498))(v500), v268(v499, list(v501(v11(v498), v500))))} else {return (true !== false ? v19(v498, v499) : undefined)}}, v103f = made(v103, 2)   // unroll
const v104 = (v502, v503, v504, v505, v506, v507) => {const v508 = v244(v244(v186(1, v507))); ((() => {const v517 = (v178(v280(v508), 2) !== false ? v178(v195(v66(v508)), v176("block")) : false); if (v517 !== false) {return v517} else {return v187(v502, "expected c : type")}})()); const v509 = v289(v503, v186(1, v66(v508))); const v510 = v70(v504, v45(v509)); const v511 = v191(v502, v510); const v512 = v103(v511, list()); const v513 = v97(v502, v20(v512)); const v514 = (v518) => {return v519(v354(v280(v504), v518), 0)}; const v515 = v282(v280(v504), v21(v512)); (v279(v506, v49(v503, v509)) !== false ? v187(v502, v198(v182(v183(v508)), v198(" is too big for U ", v246(v506)))) : false); (v389(made((v520) => {return v180(v105(v505, v214(v520)))}, 1), v515) !== false ? v187(v502, "a constructor can't take functions from its own data type") : false); ((() => {const v521 = (v178(v195(v513), "made") !== false ? (v178(v452(v513), v505) !== false ? v178(v514(v453(v513)), v514(v21(v512))) : false) : false); if (v521 !== false) {return v521} else {return v187(v502, v198("a constructor must make its own data type, not ", v199(v513)))}})()); const v516 = v56(v183(v508)); v59(v502, v183(v508), v516, v511, v490(v511, v516, list(v280(v504), v511))); v260(v502, v99(v183(v508)), v34(v516, v280(v504), v511, v505)); return v39(v522(v516, v280(v515)), v102(v516, v510, list(v280(v504), v510)))}, v104f = made(v104, 6)   // constructor
const v105 = (v523, v524) => {if (v178(v195(v524), "Π") !== false) {return (v180(v472(v523, v224((v197 ??= value(symbol("type"))), v11(v524), 0))) !== false ? v105(v523, direct(v220(v524))(v57(v11(v524)))) : false)} else {return (true !== false ? v180(v389(direct((v525 ??= value(symbol("mentions"))))(v523), ((v178(v195(v524), "made") !== false ? v178(v452(v524), v523) : false) !== false ? v519(v453(v524), 0) : list(v224((v197 ??= value(symbol("type"))), v524, 0))))) : undefined)}}, v105f = made(v105, 2)   // positive
let v109
let v111
const v176 = direct(primitive(symbol("string->symbol")))
const v178 = direct(primitive(symbol("equal?")))
const v179 = direct(primitive(symbol("kind")))
const v180 = (v526) => {return v527(v526, false)}, v180f = made(v180, 1)   // not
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
const v212 = (v528, v529) => {if (v181(v529) !== false) {return null} else {return v273(direct(v528)(v183(v529)), v212(v528, v244(v529)))}}, v212f = made(v212, 1)   // map
const v214 = direct(value(symbol("sort")), 1)
const v215 = direct(value(symbol("worth")), 1)
const v216 = direct(value(symbol("arguments")), 1)
const v220 = direct(value(symbol("family")), 1)
const v223 = direct(value(symbol("text")), 1)
const v224 = direct(value(symbol("quote")), 3)
const v229 = direct(primitive(symbol("extend")))
const v231 = direct(primitive(symbol("eval")))
const v236 = direct(primitive(symbol("bound?")))
const v237 = direct(value(symbol("put")), 3)
const v243 = direct(value(symbol("give")), 2)
const v244 = direct(primitive(symbol("cdr")))
const v246 = direct(primitive(symbol("show")))
const v247 = direct(value(symbol("fresh")), 1)
const v249 = direct(value(symbol("variable_of")), 2)
const v258 = direct(value(symbol("declare")), 3)
let v259
const v260 = direct(value(symbol("assign")), 3)
const v267 = direct(value(symbol("enter")), 1)
const v268 = (v530, v531) => {if (v181(v530) !== false) {return v531} else {return v273(v183(v530), v268(v244(v530), v531))}}, v268f = made(v268, 1)   // append
const v271 = direct(value(symbol("known")), 2)
const v273 = direct(primitive(symbol("cons")))
const v276 = direct(primitive(symbol("-")))
const v279 = direct(primitive(symbol("<")))
const v280 = direct(value(symbol("length")), 1)
const v281 = direct(value(symbol("symbolic")), 1)
const v282 = direct(value(symbol("drop")), 2)
const v289 = direct(value(symbol("group")), 2)
const v299 = direct(value(symbol("lambda")), 2)
const v302 = direct(value(symbol("data")), 1)
const v308 = direct(value(symbol("term")), 2)
const v317 = direct(value(symbol("fruit")), 2)
let v324
let v338
const v354 = direct(value(symbol("take")), 2)
let v366
let v380
const v384 = direct(value(symbol("terminates")), 2)
const v385 = direct(value(symbol("concat")), 1)
const v387 = direct(value(symbol("call_sizes")), 3)
const v388 = (v532, v533) => {if (v181(v533) !== false) {return null} else {if (direct(v532)(v183(v533)) !== false) {return v273(v183(v533), v388(v532, v244(v533)))} else {if (true !== false) {return v388(v532, v244(v533))} else {return undefined}}}}, v388f = made(v388, 1)   // filter
const v389 = (v534, v535) => {if (v181(v535) !== false) {return false} else {return ((v536) => v536 !== false ? v536 : v389(v534, v244(v535)))(direct(v534)(v183(v535)))}}, v389f = made(v389, 1)   // any
const v392 = direct(value(symbol("covers")), 1)
let v393
const v394 = direct(value(symbol("builtin")), 1)
let v395
const v406 = direct(value(symbol("expression")), 2)
let v408
const v411 = direct(value(symbol("whole")), 1)
const v413 = direct(value(symbol("inner")), 1)
const v414 = direct(value(symbol("view")), 1)
const v436 = direct(value(symbol("argument_tree")), 2)
let v437
const v452 = direct(value(symbol("atom")), 1)
const v453 = direct(value(symbol("operands")), 1)
let v454
const v456 = direct(value(symbol("call")), 3)
let v457
const v458 = direct(value(symbol("constructor_shape")), 5)
const v471 = direct(value(symbol("unstuck")), 1)
const v472 = direct(value(symbol("mentions")), 2)
const v490 = direct(value(symbol("rigid")), 3)
let v491
let v492
let v494
const v501 = direct(value(symbol("argument")), 2)
const v519 = direct(value(symbol("codes")), 2)
const v522 = direct(value(symbol("alternative")), 2)
let v525
const v527 = direct(primitive(symbol("eq?")))
return {"positive": v105f, "constructor": v104f, "unroll": v103f, "rigid_code": v102f, "data_type": v101f, "view_of": v100f, "facts_of": v99f, "siblings_of": v98f, "what_makes": v97f, "solve_one": v96f, "solve": v95f, "applied": v94f, "instance": v93f, "constructed": v92f, "no_pattern": v91f, "pattern": v90f, "after": v89f, "patterns": v88f, "pattern_code": v87f, "one_case": v86f, "by_cases": v85f, "defined": v84f, "finish": v83f, "cut": v82f, "split_line": v81f, "definition": v80f, "number": v79f, "application": v77f, "abstraction": v75f, "product": v74f, "universe": v73f, "under_binders": v72f, "reading": v71f, "products": v70f, "lambdas": v69f, "named": v68f, "telescope": v67f, "last": v66f, "prefixed": v65f, "words": v64f, "locals": v63f, "coded": v62f, "assume": v61f, "symbol_of": v60f, "introduce": v59f, "constant": v58f, "someone": v57f, "unique": v56f, "infer": v55f, "look": v54f, "seen": v53f, "shown": v52f, "level_in": v51f, "level_of": v50f, "level": v49f, "must_be": v48f, "expect": v47f, "value": v46f, "code": v45f, "type_of": v44f, "is_typed": v43f, "typed": v42f, "its_code": v41f, "sibling": v40f, "declared": v39f, "owner": v38f, "signature": v37f, "parameters": v36f, "maker": v35f, "facts": v34f, "left": v33f, "read_patterns": v32f, "respect": v31f, "tree": v30f, "variables": v29f, "shape": v28f, "read_pattern": v27f, "trees": v26f, "clause": v25f, "shapes": v24f, "body": v23f, "case": v22f, "inputs": v21f, "end": v20f, "unrolled": v19f, "equals": v18f, "before": v17f, "halves": v16f, "remaining": v15f, "binders": v14f, "opened": v13f, "rank": v12f, "domain": v11f, "binder": v10f, "its_sort": v9f, "local": v8f, "assumption": v7f, "own": v6f, "scope": v5f, "assumed": v4f, "unused": v3f, "result": v2f, "parsed": v1f}

