// ea076ec4e11444241276418b1efaa0dcc647ddef digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v63, v64) => {return list(v65("%typed"), v64, v63)}, v1f = made(v1, 2)   // typed
const v2 = (v66) => {return (v67(v68(v66), "list") !== false ? (v69(v70(v66)) !== false ? v67(v71(v72(v66)), "%typed") : false) : false)}, v2f = made(v2, 1)   // is_typed
const v3 = (v73, v74) => {if (v2(v74) !== false) {return v75(1, v74)} else {return v76(v73, "untyped expression")}}, v3f = made(v3, 2)   // type_of
const v4 = (v77) => {return v75(2, v77)}, v4f = made(v4, 1)   // code
const v5 = (v78, v79) => {return v80(v78, v4(v79))}, v5f = made(v5, 2)   // value
const v6 = (v81, v82, v83) => {if (v67(v84(v3(v81, v83)), "hole") !== false) {return direct(direct(v75(1, v3(v81, v83)))(v81))(v82)} else {if (v85((v86 ??= value(symbol("type"))), v82, v3(v81, v83)) !== false) {return v83} else {return (true !== false ? v76(v81, v87("expected ", v87(v88(v82), v87(", got ", v88(v3(v81, v83)))))) : undefined)}}}, v6f = made(v6, 3)   // expect
const v7 = (v89, v90, v91) => {if (v67(v84(v91), v90) !== false) {return v91} else {return v76(v89, v87("not ", v87(v92(v90, "wrong", "a type"), v87(": this has type ", v88(v91)))))}}, v7f = made(v7, 3)   // must_be
const v8 = (v93, v94) => {return v75(1, v7(v93, "U", v3(v93, v94)))}, v8f = made(v8, 2)   // level
const v9 = (v95) => {if (v67(v84(v95), "U") !== false) {return v96(v75(1, v95), 1)} else {if (v67(v84(v95), "made") !== false) {return v72(v75(3, v95))} else {if (v67(v84(v95), "stuck") !== false) {return v75(1, v75(2, v95))} else {return (true !== false ? v97(v98(made((v99) => {return v10(v75(0, v99), v75(1, v99))}, 1), v100(v95))) : undefined)}}}}, v9f = made(v9, 1)   // level_of
const v10 = (v101, v102) => {if (v67(v84(v101), "U") !== false) {return v9(v102)} else {if (v67(v84(v101), "Π") !== false) {const v103 = v16(v75(1, v101)); return v10(direct(v75(2, v101))(v103), direct(v102)(v103))} else {return (true !== false ? 0 : undefined)}}}, v10f = made(v10, 2)   // level_in
const v11 = (v104, v105) => {if (v2(v105) !== false) {return v87(v106(v107(v75(1, v105), v5(v104, v105), 0)), v87(" : ", v88(v75(1, v105))))} else {return v105}}, v11f = made(v11, 2)   // shown
const v12 = (v108, v109, v110) => {const v111 = v112(v110); v13(v108, v109, v110, v111); return v114(v109, v111)}, v12f = made(v12, 3)   // seen
const v13 = (v115, v116, v117, v118) => {if ((v67(v68(v116), "symbol") !== false ? (v119(v116, v117) !== false ? v2(v114(v116, v117)) : false) : false) !== false) {return v120(v118, v116, direct(v115)(v114(v116, v117)))} else {if (v67(v68(v116), "list") !== false) {return v98(made((v121) => {return v13(v115, v121, v117, v118)}, 1), v116)} else {return (true !== false ? false : undefined)}}}, v13f = made(v13, 4)   // look
const v14 = (v122, v123, v124, v125) => {if (v67(v124, "") !== false) {return direct(v125)(v3(v122, v123))} else {return v126(v125, v127(v7(v122, v124, v3(v122, v123))))}}, v14f = made(v14, 4)   // infer
const v15 = (v128) => {return v65(v87(v71(v128), v87("%", v129(v130(0)))))}, v15f = made(v15, 1)   // unique
const v16 = (v131) => {return v132(v131, v15(v65("y")))}, v16f = made(v16, 1)   // someone
const v17 = (v133, v134, v135) => {return list(v133, v135)}, v17f = made(v17, 3)   // constant
const v18 = (v136, v137, v138, v139, v140) => {v141(v136, v137, direct((v142 ??= value(symbol("constant"))))(v1(v138, v139))); v143(v136, v19(v137), v138); return v143(v136, v138, v140)}, v18f = made(v18, 5)   // introduce
const v19 = (v144) => {return v65(v87(v71(v144), "%is"))}, v19f = made(v19, 1)   // symbol_of
const v20 = (v145, v146, v147) => {const v148 = v150(v145); const v149 = v15(v146); v18(v148, v146, v149, v147, v132(v147, v149)); v143(v148, v65("%locals"), v151(v21(v145), list(list(v149, v147)))); return list(v148, v149)}, v20f = made(v20, 3)   // assume
const v21 = (v152) => {if (v153(v152, v65("%locals")) !== false) {return v80(v152, v65("%locals"))} else {return list()}}, v21f = made(v21, 1)   // locals
const v22 = (v154) => {if (v67(v68(v154), "list") !== false) {return v23(v127(v127(v75(1, v154))))} else {if (v67(v68(v154), "number") !== false) {if (v67(v154, 0) !== false) {return list(v65("zero"))} else {return list(v65("suc"), v155(v154, 1))}} else {return (true !== false ? list(v154) : undefined)}}}, v22f = made(v22, 1)   // words
const v23 = (v156) => {if (((() => {const v157 = v158(v159(v156), 3); if (v157 !== false) {return v157} else {return v69((v67(v68(v75(1, v156)), "symbol") !== false ? v160(v71(v75(1, v156))) : false))}})()) !== false) {return v156} else {return (true !== false ? list(v75(1, v156), v72(v156), (v67(v159(v156), 3) !== false ? v75(2, v156) : list(v65("parens"), v151(list(v65("group"), 0), v161(2, v156))))) : undefined)}}, v23f = made(v23, 1)   // prefixed
const v24 = (v162) => {if (v70(v127(v162)) !== false) {return v72(v162)} else {return v24(v127(v162))}}, v24f = made(v24, 1)   // last
const v25 = (v163, v164, v165) => {if (((() => {const v166 = v70(v164); if (v166 !== false) {return v166} else {return v69(v67(v84(v24(v22(v72(v164)))), v65("block")))}})()) !== false) {return list(v163, v165, v164)} else {const v167 = v168(v163, v75(1, v24(v22(v72(v164))))); const v169 = v26(v163, v22(v72(v164)), v167, v8(v163, v167), v165); return v25(v75(0, v169), v127(v164), v75(1, v169))}}, v25f = made(v25, 3)   // telescope
const v26 = (v170, v171, v172, v173, v174) => {if (v70(v127(v171)) !== false) {return list(v170, v174)} else {return (true !== false ? ((() => {const v175 = v20(v170, v72(v171), v5(v170, v172)); return v26(v75(0, v175), v127(v171), v172, v173, v151(v174, list(list(v75(1, v175), v4(v172), v173))))})()) : undefined)}}, v26f = made(v26, 5)   // named
const v27 = (v176, v177) => {if (v70(v176) !== false) {return v177} else {return v178(v75(0, v72(v176)), v27(v127(v176), v177))}}, v27f = made(v27, 2)   // lambdas
const v28 = (v179, v180) => {if (v70(v179) !== false) {return v180} else {return v181(list("Π", v75(1, v72(v179)), v178(v75(0, v72(v179)), v28(v127(v179), v180))))}}, v28f = made(v28, 2)   // products
const v29 = (v182, v183, v184, v185) => {if (v67(v182, 0) !== false) {return list(direct(v183)(v184), v185)} else {const v186 = v187(v184, v185); return v29(v155(v182, 1), made((v188) => {return direct(direct(v183)(v184))(v72(v186))}, 1), v184, v75(1, v186))}}, v29f = made(v29, 4)   // reading
const v30 = (v189, v190, v191) => {const v192 = v25(v190, v191, list()); if (((() => {const v193 = v70(v75(1, v192)); if (v193 !== false) {return v193} else {return ((() => {const v194 = v70(v75(2, v192)); if (v194 !== false) {return v194} else {return v69(v67(v71(v72(v75(2, v192))), "→"))}})())}})()) !== false) {return v76(v190, "expected (x : A) →")} else {const v195 = v196(v75(0, v192), v127(v75(2, v192))); return list(direct(direct(direct(direct(v189)(v190))(v75(0, v192)))(v75(1, v192)))(v72(v195)), v75(1, v195))}}, v30f = made(v30, 3)   // under_binders
const v31 = (v197, v198) => {return list(v1(v181(list("U", v72(v198))), list("U", v96(v72(v198), 1))), v127(v198))}, v31f = made(v31, 2)   // universe
const v32 = (v199, v200, v201, v202) => {return v1(v28(v201, v4(v202)), list("U", v97(v203(v8(v200, v202), v98(direct((v204 ??= value(symbol("at"))))(2), v201)))))}, v32f = made(v32, 4)   // product
const v33 = (v205, v206, v207, v208) => {return v1(v27(v207, v4(v208)), v80(v205, v28(v207, v107((v86 ??= value(symbol("type"))), v3(v206, v208), 0))))}, v33f = made(v33, 4)   // abstraction
let v214; const v34 = (...a) => (v214 ??= direct(value(symbol("function")), 3))(...a)   // function
let v221; const v35 = (...a) => (v221 ??= direct(value(symbol("application")), 3))(...a)   // application
const v36 = (v222, v223) => {if (v69(v67(v68(v223), "number")) !== false) {return v76(v222, "only numbers can be written here")} else {if (v67(v223, 0) !== false) {return v72(v187(v222, list(v65("zero"))))} else {return (true !== false ? v35(v222, v72(v187(v222, list(v65("suc")))), v36(v222, v155(v223, 1))) : undefined)}}}, v36f = made(v36, 2)   // number
const v37 = (v224, v225) => {const v226 = v38(v127(v24(v225))); const v227 = v196(v224, v127(v127(v72(v226)))); v8(v224, v72(v227)); const v228 = v5(v224, v72(v227)); if (v69(v70(v75(1, v227))) !== false) {return v42(v224, v72(v225), v4(v72(v227)), v228, v127(v72(v75(1, v227))))} else {if (v67(v159(v226), 2) !== false) {return v40(v224, v72(v225), v15(v72(v225)), v228, v4(v6(v224, v228, v168(v224, v75(1, v226)))))} else {return v76(v224, "expected def x : A = a")}}}, v37f = made(v37, 2)   // definition
const v38 = (v229) => {if ((v70(v127(v229)) !== false ? v69(v70(v75(1, v39(v72(v229))))) : false) !== false) {return list(v75(0, v39(v72(v229))), v151(v230(2, v72(v229)), v127(v75(1, v39(v72(v229))))))} else {return (true !== false ? v229 : undefined)}}, v38f = made(v38, 1)   // split_line
const v39 = (v231) => {if (((() => {const v232 = v70(v231); if (v232 !== false) {return v232} else {return v67(v71(v72(v231)), "=")}})()) !== false) {return list(list(), v231)} else {return (true !== false ? ((() => {const v233 = v39(v127(v231)); return list(v203(v72(v231), v75(0, v233)), v75(1, v233))})()) : undefined)}}, v39f = made(v39, 1)   // cut
const v40 = (v234, v235, v236, v237, v238) => {v18(v234, v235, v236, v237, v80(v234, v238)); return list(v41(v236, v238), list())}, v40f = made(v40, 5)   // finish
const v41 = (v239, v240) => {v120((v242 ??= value(symbol("program"))), v239, v240); return list(v65("%define"), v239, v240)}, v41f = made(v41, 2)   // defined
const v42 = (v243, v244, v245, v246, v247) => {const v248 = v15(v244); const v249 = v150(v243); v18(v249, v244, v248, v246, v132(v246, v248)); const v250 = v98(direct(direct((v256 ??= value(symbol("one_case"))))(v249))(v245), v247); const v251 = (v257) => {return v69(v67(v68(v75(2, v257)), "function"))}; const v252 = v159(v75(0, v72(v250))); const v253 = (v258) => {return ((() => {const v259 = v260(v252, v261(v98(made((v262) => {return v263(v248, v75(0, v262), v75(2, v262))}, 1), v258))); if (v259 !== false) {return v259} else {return v76(v243, v87(v71(v244), " might not terminate"))}})())}; const v254 = v264(made(v251, 1), v250); (v265(made((v266) => {return v69(v67(v159(v75(0, v266)), v252))}, 1), v250) !== false ? v76(v243, "every case needs the same number of patterns") : false); ((() => {const v267 = v268(v98(direct((v204 ??= value(symbol("at"))))(1), v250)); if (v267 !== false) {return v267} else {return v76(v243, v87(v71(v244), " doesn't cover every case"))}})()); v253(v254); const v255 = list(list(list(list(list(v269("clauses"), list(v65("%constant"), v248)), v252), v181(v98(direct((v204 ??= value(symbol("at"))))(3), v254))), v181(list())), v245); v143(v249, v248, v80(v243, v255)); v143(v243, v248, v80(v243, v255)); v253(v151(v254, v98(made((v270) => {return list(v75(0, v270), v75(1, v270), direct(v75(2, v270))(v80(v243, v248)))}, 1), v264(made((v271) => {return v69(v251(v271))}, 1), v250)))); return v40(v243, v244, v248, v246, v255)}, v42f = made(v42, 5)   // by_cases
const v43 = (v272, v273, v274) => {const v275 = v39(v127(v127(v75(1, v274)))); (v70(v75(1, v275)) !== false ? v76(v272, "a case needs an =") : false); const v276 = v45(v272, v273, v72(v275), list(), list(), list()); const v277 = v75(0, v276); const v278 = (v279) => {return v4(v6(v277, v279, v280(v277, v127(v75(1, v275)))))}; if (v70(v75(5, v276)) !== false) {const v281 = v278(v80(v277, v75(1, v276))); return list(v75(2, v276), v75(3, v276), v281, v181(list(v181(v98((v282 ??= value(symbol("pattern_code"))), v75(3, v276))), v27(v75(4, v276), v281))))} else {return list(v75(2, v276), v75(3, v276), made((v283) => {return v278(direct(v75(5, v276))(v126(v283, v98(made((v284) => {return v80(v277, v75(0, v284))}, 1), v230(v155(v159(v75(2, v276)), 1), v75(2, v276))))))}, 1))}}, v43f = made(v43, 3)   // one_case
const v44 = (v285) => {if (v67(v285, "x") !== false) {return v285} else {if (v67(v75(0, v285), "other") !== false) {return v75(1, v285)} else {return v181(list(list(v65("%constant"), v75(0, v285)), v75(1, v285), v181(v98((v282 ??= value(symbol("pattern_code"))), v75(2, v285))), v75(4, v285)))}}}, v44f = made(v44, 1)   // pattern_code
const v45 = (v286, v287, v288, v289, v290, v291) => {if (v70(v288) !== false) {return list(v286, v287, v289, v290, v291, list())} else {if (v69(v67(v84(v80(v286, v287)), "Π")) !== false) {return v76(v286, v87("too many patterns for ", v88(v80(v286, v287))))} else {return (true !== false ? v46(v286, v287, v288, v289, v290, v291, v47(v286, v75(1, v80(v286, v287)), v72(v288))) : undefined)}}}, v45f = made(v45, 6)   // patterns
const v46 = (v292, v293, v294, v295, v296, v297, v298) => {const v299 = v75(0, v298); const v300 = v75(2, v80(v299, v293)); const v301 = (v302) => {return v45(v299, v302, v127(v294), v151(v295, list(v75(3, v298))), v151(v296, list(v75(1, v298))), v151(v297, v75(2, v298)))}; if (v70(v75(4, v298)) !== false) {return v301(v107((v86 ??= value(symbol("type"))), direct(v300)(v80(v299, v75(0, v75(3, v298)))), 0))} else {if (v70(v127(v294)) !== false) {return list(v299, v293, v151(v295, list(v75(3, v298))), v151(v296, list(v75(1, v298))), v297, direct(v75(4, v298))(v300))} else {return v76(v292, "a case for a constructor to respect must have it as the last pattern")}}}, v46f = made(v46, 7)   // after
const v47 = (v303, v304, v305) => {if ((v67(v68(v72(v22(v305))), "symbol") !== false ? v153(v303, v56(v72(v22(v305)))) : false) !== false) {return v49(v303, v304, v80(v303, v56(v72(v22(v305)))), v127(v22(v305)))} else {if (v67(v68(v305), "symbol") !== false) {const v306 = v20(v303, v305, v304); return list(v75(0, v306), "x", list(list(v75(1, v306))), list(v75(1, v306), list()), list())} else {return (true !== false ? direct(direct(direct(v92(v84(v304), "pattern", (v307 ??= value(symbol("no_pattern")))))(v303))(v304))(v305) : undefined)}}}, v47f = made(v47, 3)   // pattern
const v48 = (v308, v309, v310) => {return v76(v308, v87("not a pattern for ", v88(v309)))}, v48f = made(v48, 3)   // no_pattern
const v49 = (v311, v312, v313, v314) => {((() => {const v320 = (v67(v84(v312), "made") !== false ? v67(v75(1, v312), v75(3, v313)) : false); if (v320 !== false) {return v320} else {return v76(v311, v87("not a pattern for ", v88(v312)))}})()); const v315 = v230(v75(1, v313), v75(2, v312)); const v316 = v45(v311, v107((v86 ??= value(symbol("type"))), v50(v75(2, v313), v98(direct((v204 ??= value(symbol("at"))))(1), v315)), 0), v314, list(), list(), list()); const v317 = v75(0, v316); ((() => {const v321 = v70(v75(5, v316)); if (v321 !== false) {return v321} else {return v76(v311, "a case for a constructor to respect can't be inside another pattern")}})()); const v318 = v80(v317, v75(1, v316)); (v67(v84(v318), "Π") !== false ? v76(v311, "this constructor needs more patterns") : false); v52(v317, v75(2, v312), v75(2, v54(v311, v318))); const v319 = list(v51(v322(v75(0, v313), v315, 0), v98((v323 ??= value(symbol("head"))), v75(2, v316))), v75(2, v316)); return list(v317, list(v75(0, v313), v75(1, v313), v75(3, v316), v80(v311, v55(v75(3, v313))), v57(v75(3, v313))), v75(4, v316), v319, direct(v92(v84(v318), "respects", made((v324) => {return list()}, 1)))(v318))}, v49f = made(v49, 4)   // constructed
const v50 = (v325, v326) => {if (v70(v326) !== false) {return v325} else {return v50(direct(v75(2, v325))(v72(v326)), v127(v326))}}, v50f = made(v50, 2)   // instance
const v51 = (v327, v328) => {if (v70(v328) !== false) {return v327} else {return v51(list(v327, v72(v328)), v127(v328))}}, v51f = made(v51, 2)   // applied
const v52 = (v329, v330, v331) => {if (v70(v330) !== false) {return true} else {return (v53(v329, v75(0, v72(v330)), v75(1, v72(v330)), v75(1, v72(v331))) !== false ? v52(v329, v127(v330), v127(v331)) : false)}}, v52f = made(v52, 3)   // solve
const v53 = (v332, v333, v334, v335) => {if (v85(v333, v334, v335) !== false) {return true} else {if ((v67(v84(v334), "stuck") !== false ? (v67(v68(direct(v75(1, v334))(0)), "symbol") !== false ? v69(v336(direct(v75(1, v334))(0), v107(v333, v335, 0))) : false) : false) !== false) {v143(v332, direct(v75(1, v334))(0), v335); return true} else {return (true !== false ? v76(v332, v87("this pattern is for ", v87(v106(v107(v333, v335, 0)), v87(", not ", v106(v107(v333, v334, 0)))))) : undefined)}}}, v53f = made(v53, 4)   // solve_one
const v54 = (v338, v339) => {return direct(direct(v92(v84(v339), "makes", made((v340, v341) => {return v341}, 2)))(v338))(v339)}, v54f = made(v54, 2)   // what_makes
const v55 = (v342) => {return v65(v87(v71(v342), "%all"))}, v55f = made(v55, 1)   // siblings_of
const v56 = (v343) => {return v65(v87(v71(v343), "%con"))}, v56f = made(v56, 1)   // facts_of
const v57 = (v344) => {return v65(v87(v71(v344), "%view"))}, v57f = made(v57, 1)   // view_of
const v58 = (v345, v346) => {const v347 = v25(v345, v127(v346), list()); (v70(v75(2, v347)) !== false ? v76(v345, "expected data D:") : false); const v348 = v196(v75(0, v347), v127(v127(v75(1, v72(v75(2, v347)))))); v8(v75(0, v347), v72(v348)); const v349 = v28(v75(1, v347), v4(v72(v348))); const v350 = v80(v345, v349); const v351 = v75(1, v7(v345, "U", v75(0, v60(v350, list())))); const v352 = v15(v72(v346)); v18(v345, v72(v346), v352, v350, v354(v350, v352, list(v351))); const v353 = v98(direct(direct(direct(direct(direct((v355 ??= value(symbol("constructor"))))(v345))(v75(0, v347)))(v75(1, v347)))(v352))(v351), (v70(v75(1, v348)) !== false ? list() : v127(v72(v75(1, v348))))); v143(v345, v55(v352), v98((v323 ??= value(symbol("head"))), v353)); v143(v345, v57(v352), made((v356) => {return v356}, 1)); return list(v151(list(v65("%begin"), v59(v352, v349, list(v351)), v41(v57(v352), v178(v65("v"), v65("v")))), v98(direct((v204 ??= value(symbol("at"))))(1), v353)), list())}, v58f = made(v58, 2)   // data_type
const v59 = (v357, v358, v359) => {return v41(v357, list(list(list(v269("rigid"), v358), list(v65("%constant"), v357)), v181(v359)))}, v59f = made(v59, 3)   // rigid_code
const v60 = (v360, v361) => {if (v67(v84(v360), "Π") !== false) {const v362 = v16(v75(1, v360)); return v60(direct(v75(2, v360))(v362), v151(v361, list(list(v75(1, v360), v362))))} else {return (true !== false ? list(v360, v361) : undefined)}}, v60f = made(v60, 2)   // unroll
const v61 = (v363, v364, v365, v366, v367, v368) => {const v369 = v127(v127(v75(1, v368))); ((() => {const v378 = (v67(v159(v369), 2) !== false ? v67(v84(v24(v369)), v65("block")) : false); if (v378 !== false) {return v378} else {return v76(v363, "expected c : type")}})()); const v370 = v168(v364, v75(1, v24(v369))); const v371 = v28(v365, v4(v370)); const v372 = v80(v363, v371); const v373 = v60(v372, list()); const v374 = v54(v363, v72(v373)); const v375 = (v379) => {return v380(v230(v159(v365), v379), 0)}; const v376 = v161(v159(v365), v75(1, v373)); (v158(v367, v8(v364, v370)) !== false ? v76(v363, v87(v71(v72(v369)), v87(" is too big for U ", v129(v367)))) : false); (v265(made((v381) => {return v69(v62(v366, v72(v381)))}, 1), v376) !== false ? v76(v363, "a constructor can't take functions from its own data type") : false); ((() => {const v382 = (v67(v84(v374), "made") !== false ? (v67(v75(1, v374), v366) !== false ? v67(v375(v75(2, v374)), v375(v75(1, v373))) : false) : false); if (v382 !== false) {return v382} else {return v76(v363, v87("a constructor must make its own data type, not ", v88(v374)))}})()); const v377 = v15(v72(v369)); v18(v363, v72(v369), v377, v372, v354(v372, v377, list(v159(v365), v372))); v143(v363, v56(v72(v369)), list(v377, v159(v365), v372, v366)); return list(list(v377, v159(v376)), v59(v377, v371, list(v159(v365), v371)))}, v61f = made(v61, 6)   // constructor
const v62 = (v383, v384) => {if (v67(v84(v384), "Π") !== false) {return (v69(v336(v383, v107((v86 ??= value(symbol("type"))), v75(1, v384), 0))) !== false ? v62(v383, direct(v75(2, v384))(v16(v75(1, v384)))) : false)} else {return (true !== false ? v69(v265(direct((v385 ??= value(symbol("mentions"))))(v383), ((v67(v84(v384), "made") !== false ? v67(v75(1, v384), v383) : false) !== false ? v380(v75(2, v384), 0) : list(v107((v86 ??= value(symbol("type"))), v384, 0))))) : undefined)}}, v62f = made(v62, 2)   // positive
const v65 = direct(primitive(symbol("string->symbol")))
const v67 = direct(primitive(symbol("equal?")))
const v68 = direct(primitive(symbol("kind")))
const v69 = (v386) => {return v387(v386, false)}, v69f = made(v69, 1)   // not
const v70 = direct(primitive(symbol("null?")))
const v71 = direct(value(symbol("name")), 1)
const v72 = direct(primitive(symbol("car")))
const v75 = direct(value(symbol("at")), 2)
const v76 = direct(value(symbol("complain")), 2)
const v80 = direct(value(symbol("evaluate")), 2)
const v84 = direct(value(symbol("tag")), 1)
const v85 = direct(value(symbol("equal")), 3)
let v86
const v87 = direct(primitive(symbol("string-append")))
const v88 = direct(value(symbol("type_text")), 1)
const v92 = direct(value(symbol("how")), 3)
const v96 = direct(primitive(symbol("+")))
const v97 = direct(value(symbol("largest")), 1)
const v98 = (v388, v389) => {if (v70(v389) !== false) {return null} else {return v203(direct(v388)(v72(v389)), v98(v388, v127(v389)))}}, v98f = made(v98, 1)   // map
const v100 = direct(value(symbol("arguments")), 1)
const v106 = direct(value(symbol("text")), 1)
const v107 = direct(value(symbol("quote")), 3)
const v112 = direct(primitive(symbol("extend")))
const v114 = direct(primitive(symbol("eval")))
const v119 = direct(primitive(symbol("bound?")))
const v120 = direct(value(symbol("put")), 3)
const v126 = direct(value(symbol("give")), 2)
const v127 = direct(primitive(symbol("cdr")))
const v129 = direct(primitive(symbol("show")))
const v130 = direct(value(symbol("fresh")), 1)
const v132 = direct(value(symbol("variable_of")), 2)
const v141 = direct(value(symbol("declare")), 3)
let v142
const v143 = direct(value(symbol("assign")), 3)
const v150 = direct(value(symbol("enter")), 1)
const v151 = (v390, v391) => {if (v70(v390) !== false) {return v391} else {return v203(v72(v390), v151(v127(v390), v391))}}, v151f = made(v151, 1)   // append
const v153 = direct(value(symbol("known")), 2)
const v155 = direct(primitive(symbol("-")))
const v158 = direct(primitive(symbol("<")))
const v159 = direct(value(symbol("length")), 1)
const v160 = direct(value(symbol("symbolic")), 1)
const v161 = direct(value(symbol("drop")), 2)
const v168 = direct(value(symbol("group")), 2)
const v178 = direct(value(symbol("lambda")), 2)
const v181 = direct(value(symbol("data")), 1)
const v187 = direct(value(symbol("term")), 2)
const v196 = direct(value(symbol("fruit")), 2)
const v203 = direct(primitive(symbol("cons")))
let v204
const v230 = direct(value(symbol("take")), 2)
let v242
let v256
const v260 = direct(value(symbol("terminates")), 2)
const v261 = direct(value(symbol("concat")), 1)
const v263 = direct(value(symbol("call_sizes")), 3)
const v264 = (v392, v393) => {if (v70(v393) !== false) {return null} else {if (direct(v392)(v72(v393)) !== false) {return v203(v72(v393), v264(v392, v127(v393)))} else {if (true !== false) {return v264(v392, v127(v393))} else {return undefined}}}}, v264f = made(v264, 1)   // filter
const v265 = (v394, v395) => {if (v70(v395) !== false) {return false} else {return ((v396) => v396 !== false ? v396 : v265(v394, v127(v395)))(direct(v394)(v72(v395)))}}, v265f = made(v265, 1)   // any
const v268 = direct(value(symbol("covers")), 1)
const v269 = direct(value(symbol("builtin")), 1)
const v280 = direct(value(symbol("expression")), 2)
let v282
let v307
const v322 = direct(value(symbol("call")), 3)
let v323
const v336 = direct(value(symbol("mentions")), 2)
const v354 = direct(value(symbol("rigid")), 3)
let v355
const v380 = direct(value(symbol("codes")), 2)
let v385
const v387 = direct(primitive(symbol("eq?")))
return {"positive": v62f, "constructor": v61f, "unroll": v60f, "rigid_code": v59f, "data_type": v58f, "view_of": v57f, "facts_of": v56f, "siblings_of": v55f, "what_makes": v54f, "solve_one": v53f, "solve": v52f, "applied": v51f, "instance": v50f, "constructed": v49f, "no_pattern": v48f, "pattern": v47f, "after": v46f, "patterns": v45f, "pattern_code": v44f, "one_case": v43f, "by_cases": v42f, "defined": v41f, "finish": v40f, "cut": v39f, "split_line": v38f, "definition": v37f, "number": v36f, "abstraction": v33f, "product": v32f, "universe": v31f, "under_binders": v30f, "reading": v29f, "products": v28f, "lambdas": v27f, "named": v26f, "telescope": v25f, "last": v24f, "prefixed": v23f, "words": v22f, "locals": v21f, "assume": v20f, "symbol_of": v19f, "introduce": v18f, "constant": v17f, "someone": v16f, "unique": v15f, "infer": v14f, "look": v13f, "seen": v12f, "shown": v11f, "level_in": v10f, "level_of": v9f, "level": v8f, "must_be": v7f, "expect": v6f, "value": v5f, "code": v4f, "type_of": v3f, "is_typed": v2f, "typed": v1f}

