// 5170b10af039914d9523993b4cac89357ff616d8 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v49, v50, v51) => {return list(v49, v50, v51)}, v1f = made(v1, 3)   // abstraction
const v2 = (v52) => {return direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v52)}, v2f = made(v2, 1)   // lambda_
const v3 = (v54) => {return direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v55 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v54))}, v3f = made(v3, 1)   // binders
const v4 = (v56) => {return direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v55 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v55 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v56)))}, v4f = made(v4, 1)   // under_it
const v5 = (v57, v58) => {return v1(v59("%λ"), list(v57), v58)}, v5f = made(v5, 2)   // ↦
const v6 = (v60) => {return v59(v61(v62(v60), v61("%", v63(v64(0)))))}, v6f = made(v6, 1)   // name_
const v7 = (v65) => {return v59(v61("!%", v63(v64(0))))}, v7f = made(v7, 1)   // private
const v8 = (v66) => {return (v67(v68(v66), "symbol") !== false ? v69(v70(v66)) : false)}, v8f = made(v8, 1)   // is_name
const v9 = (v71, v72, v73) => {return list(v71, v72, v73)}, v9f = made(v9, 3)   // delayed
const v10 = (v74) => {return direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v74)}, v10f = made(v10, 1)   // delay
const v11 = (v75) => {return direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v55 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v75))}, v11f = made(v11, 1)   // action
const v12 = (v76) => {return direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v55 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v55 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v76)))}, v12f = made(v12, 1)   // inner
const v13 = (v77, v78, v79) => {return list(v77, v78, v79)}, v13f = made(v13, 3)   // act
const v14 = (v80) => {return direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v80)}, v14f = made(v14, 1)   // from
const v15 = (v81) => {return direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v55 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v81))}, v15f = made(v15, 1)   // into
const v16 = (v82) => {return direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v55 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v55 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v82)))}, v16f = made(v16, 1)   // swaps
const v17 = (v83, v84, v85) => {return v19(v13(v83, v84, false), v85)}, v17f = made(v17, 3)   // with
const v18 = (v86, v87, v88) => {return v19(v13(v86, v87, true), v88)}, v18f = made(v18, 3)   // swapped
const v19 = (v89, v90) => {if (((() => {const v91 = v70(v90); if (v91 !== false) {return v91} else {return v92(v90)}})()) !== false) {return v9(v59("%later"), v89, v90)} else {if (v67(v90, v14(v89)) !== false) {return v15(v89)} else {if ((v16(v89) !== false ? v67(v90, v15(v89)) : false) !== false) {return v14(v89)} else {return (true !== false ? v90 : undefined)}}}}, v19f = made(v19, 2)   // later
const v20 = (v93, v94, v95) => {if (v23(v95) !== false) {return v19(v94, v95)} else {if (v96(v95) !== false) {return v97(v93, direct(direct(v98(v99(v95), "push", made((v100, v101) => {return v102(v99(v101), v103(direct((v104 ??= value(symbol("later"))))(v100), v105(v101)))}, 2)))(v94))(v95))} else {if (v92(v95) !== false) {return v102(v19(v94, v99(v95)), v19(v94, v105(v95)))} else {return (true !== false ? v97(v93, v19(v94, v95)) : undefined)}}}}, v20f = made(v20, 3)   // push
const v21 = (v106, v107) => {return v20(v106, v11(v107), v97(v106, v12(v107)))}, v21f = made(v21, 2)   // walk_later
const v22 = (v108) => {return (v92(v108) !== false ? v67(v10(v108), v59("%later")) : false)}, v22f = made(v22, 1)   // is_delayed
const v23 = (v109) => {return ((() => {const v110 = v70(v109); if (v110 !== false) {return v110} else {return v22(v109)}})())}, v23f = made(v23, 1)   // is_open
const v24 = (v111) => {if (v22(v111) !== false) {return v24(v12(v111))} else {return v111}}, v24f = made(v24, 1)   // base
const v25 = (v112, v113, v114) => {return v26(v112, v97(v114, v113), v114)}, v25f = made(v25, 3)   // #
const v26 = (v115, v116, v117) => {if (v70(v116) !== false) {if (((() => {const v118 = v67(v62(v119(v115)), "!"); if (v118 !== false) {return v118} else {return v27(v115, v116, v117)}})()) !== false) {return list(v117)} else {return v120(list(v116), direct(direct((v121 ??= value(symbol("#"))))(v115))(v116), list("#", v115, v116), v117)}} else {if (v96(v116) !== false) {return direct(direct(direct(v98(v99(v116), "apart", made((v122, v123) => {return direct(direct((v125 ??= value(symbol("each"))))(direct((v121 ??= value(symbol("#"))))(v122)))(v105(v123))}, 2)))(v115))(v116))(v117)} else {if (v92(v116) !== false) {return v126(v25(v115, v99(v116), v117), direct(direct((v121 ??= value(symbol("#"))))(v115))(v105(v116)))} else {return (true !== false ? (v67(v116, v115) !== false ? list() : list(v117)) : undefined)}}}}, v26f = made(v26, 3)   // apart_from
const v27 = (v127, v128, v129) => {return v130(made((v131) => {return v67(v132(v131), list("#", v127, v128))}, 1), v133(v129))}, v27f = made(v27, 3)   // promised
const v28 = (v134, v135, v136) => {const v137 = v11(v135); const v138 = direct(direct(direct((v140 ??= value(symbol("wait"))))(list(v24(v135))))(direct(direct((v121 ??= value(symbol("#"))))(v134))(v135)))(list("#", v134, v135)); const v139 = (v69(v16(v137)) !== false ? v67(v141(direct(direct((v121 ??= value(symbol("#"))))(v134))(v15(v137)), v136), true) : false); if (v16(v137) !== false) {return v25(v19(v137, v134), v12(v135), v136)} else {if (v67(v134, v14(v137)) !== false) {if (v139 !== false) {return list(v136)} else {return direct(v138)(v136)}} else {return v126(v25(v134, v12(v135), v136), (v139 !== false ? (v142 ??= value(symbol("yes"))) : v138))}}}, v28f = made(v28, 3)   // apart_later
const v29 = (v143) => {return (v92(v143) !== false ? v67(v2(v143), v59("%λ")) : false)}, v29f = made(v29, 1)   // is_plain
const v30 = (v144) => {return ((() => {const v145 = v29(v144); if (v145 !== false) {return v145} else {return (v92(v144) !== false ? v67(v10(v144), v59("%under")) : false)}})())}, v30f = made(v30, 1)   // is_tie
const v31 = (v146) => {if (v29(v146) !== false) {return v99(v3(v146))} else {return v31(v12(v146))}}, v31f = made(v31, 1)   // bound_by
const v32 = (v147, v148) => {if (v29(v147) !== false) {return v18(v31(v147), v148, v4(v147))} else {return v19(v11(v147), v32(v12(v147), v148))}}, v32f = made(v32, 2)   // open_at
const v33 = (v149, v150) => {return v9(v59("%under"), v149, v150)}, v33f = made(v33, 2)   // under
const v34 = (v151, v152) => {const v153 = v31(v152); if (v16(v151) !== false) {return v5(v19(v151, v153), v19(v151, v4(v152)))} else {if (v67(v153, v14(v151)) !== false) {return v152} else {if (((() => {const v154 = v70(v15(v151)); if (v154 !== false) {return v154} else {return ((() => {const v155 = v92(v15(v151)); if (v155 !== false) {return v155} else {return v67(v153, v15(v151))}})())}})()) !== false) {return v33(v151, v152)} else {return v5(v153, v19(v151, v4(v152)))}}}}, v34f = made(v34, 2)   // push_under
const v35 = (v156, v157) => {if ((v29(v157) !== false ? v67(v31(v157), v156) : false) !== false) {return (v142 ??= value(symbol("yes")))} else {return direct(direct((v121 ??= value(symbol("#"))))(v156))(v32(v157, v7(0)))}}, v35f = made(v35, 2)   // apart_under
const v36 = (v158, v159, v160) => {return v161(v158, v159, v32(v160, v7(0)))}, v36f = made(v36, 3)   // occurs_under
const v37 = (v162, v163) => {if ((v29(v162) !== false ? (v29(v163) !== false ? v67(v31(v162), v31(v163)) : false) : false) !== false) {return direct(direct((v165 ??= value(symbol("≐"))))(v4(v162)))(v4(v163))} else {if (v29(v163) !== false) {return direct(direct((v167 ??= value(symbol("both"))))(direct(direct((v121 ??= value(symbol("#"))))(v31(v163)))(v162)))(direct(direct((v165 ??= value(symbol("≐"))))(v32(v162, v31(v163))))(v4(v163)))} else {if ((v29(v162) !== false ? v30(v163) : false) !== false) {return v37(v163, v162)} else {if (v30(v163) !== false) {return v38(v162, v163, direct((v168 ??= value(symbol("open_at"))))(v163))} else {return (true !== false ? direct(direct(v98(v59("%λ"), "extend", made((v169, v170) => {return (v171 ??= value(symbol("no")))}, 2)))(v162))(v163) : undefined)}}}}}, v37f = made(v37, 2)   // meet_tie
const v38 = (v172, v173, v174) => {const v175 = v6(v119(v31(v172))); return direct(direct((v167 ??= value(symbol("both"))))(direct(direct((v167 ??= value(symbol("both"))))(direct(direct((v121 ??= value(symbol("#"))))(v175))(v172)))(direct(direct((v121 ??= value(symbol("#"))))(v175))(v173))))(direct(direct((v165 ??= value(symbol("≐"))))(v32(v172, v175)))(direct(v174)(v175)))}, v38f = made(v38, 3)   // under_new
const v39 = (v176, v177, v178) => {if (v40(v178, v176) !== false) {return v42(v176, v177, v178)} else {if ((v22(v177) !== false ? v40(v178, v177) : false) !== false) {return v42(v177, v176, v178)} else {if ((v96(v177) !== false ? (v69(v22(v177)) !== false ? v98(v99(v177), "solve", false) : false) : false) !== false) {return direct(direct(direct(v98(v99(v177), "solve", false))(v177))(v176))(v178)} else {return (true !== false ? v120(v179(v43(v178, v176), v43(v178, v177)), direct(direct((v165 ??= value(symbol("≐"))))(v176))(v177), list("≐", v176, v177), v178) : undefined)}}}}, v39f = made(v39, 3)   // meet_later
const v40 = (v180, v181) => {return ((() => {const v182 = v70(v181); if (v182 !== false) {return v182} else {return (v40(v180, v12(v181)) !== false ? v41(v180, v11(v181), v12(v181)) : false)}})())}, v40f = made(v40, 2)   // can_undo
const v41 = (v183, v184, v185) => {const v186 = v97(v183, v15(v184)); if (v16(v184) !== false) {return v184} else {if (v67(v141(direct(direct((v121 ??= value(symbol("#"))))(v14(v184)))(v185), v183), true) !== false) {return v13(v14(v184), v14(v184), true)} else {if ((v8(v186) !== false ? ((() => {const v187 = v67(v186, v14(v184)); if (v187 !== false) {return v187} else {return v67(v141(direct(direct((v121 ??= value(symbol("#"))))(v186))(v185), v183), true)}})()) : false) !== false) {return v13(v14(v184), v186, true)} else {return false}}}}, v41f = made(v41, 3)   // as_swap
const v42 = (v188, v189, v190) => {return v164(v12(v188), v19(v41(v190, v11(v188), v12(v188)), v189), v190)}, v42f = made(v42, 3)   // undo
const v43 = (v191, v192) => {if (v70(v192) !== false) {return list(v192)} else {if (v22(v192) !== false) {const v193 = v97(v191, v15(v11(v192))); return v179((v70(v193) !== false ? list(v193) : list()), v43(v191, v12(v192)))} else {return (true !== false ? list() : undefined)}}}, v43f = made(v43, 2)   // waits_for
const v44 = (v194, v195, v196) => {if ((v67(v24(v195), v194) !== false ? v45(v195) : false) !== false) {return v124(made((v197) => {if (v67(v47(v197, v195), v197) !== false) {return (v142 ??= value(symbol("yes")))} else {return direct(direct((v121 ??= value(symbol("#"))))(v197))(v194)}}, 1), v46(v195), v196)} else {return (true !== false ? v120(v102(v194, v43(v196, v195)), direct(direct((v165 ??= value(symbol("≐"))))(v194))(v195), list("≐", v194, v195), v196) : undefined)}}, v44f = made(v44, 3)   // cycle
const v45 = (v198) => {return ((() => {const v199 = v70(v198); if (v199 !== false) {return v199} else {return (v16(v11(v198)) !== false ? v45(v12(v198)) : false)}})())}, v45f = made(v45, 1)   // only_swaps
const v46 = (v200) => {if (v70(v200) !== false) {return list()} else {if (v16(v11(v200)) !== false) {return v102(v14(v11(v200)), v102(v15(v11(v200)), v46(v12(v200))))} else {return (true !== false ? v102(v14(v11(v200)), v46(v12(v200))) : undefined)}}}, v46f = made(v46, 1)   // names_in
const v47 = (v201, v202) => {if (v70(v202) !== false) {return v201} else {return v19(v11(v202), v47(v201, v12(v202)))}}, v47f = made(v47, 2)   // moved
const v48 = (v203, v204, v205) => {return (((() => {const v206 = v161(v203, v204, v12(v205)); if (v206 !== false) {return v206} else {return (v69(v16(v11(v205))) !== false ? v161(v203, v204, v15(v11(v205))) : false)}})()) !== false ? "maybe" : false)}, v48f = made(v48, 3)   // occurs_later
let v53
let v55
const v59 = direct(primitive(symbol("string->symbol")))
const v61 = direct(primitive(symbol("string-append")))
const v62 = direct(value(symbol("stem")), 1)
const v63 = direct(primitive(symbol("show")))
const v64 = direct(value(symbol("fresh")), 1)
const v67 = direct(primitive(symbol("equal?")))
const v68 = direct(primitive(symbol("kind")))
const v69 = (v207) => {return v208(v207, false)}, v69f = made(v69, 1)   // not
const v70 = direct(value(symbol("is_unknown")), 1)
const v92 = direct(value(symbol("is_pair")), 1)
const v96 = direct(value(symbol("is_form")), 1)
const v97 = direct(value(symbol("walk")), 2)
const v98 = direct(value(symbol("how")), 3)
const v99 = direct(primitive(symbol("car")))
const v102 = direct(primitive(symbol("cons")))
const v103 = (v209, v210) => {if (v211(v210) !== false) {return null} else {return v102(direct(v209)(v99(v210)), v103(v209, v105(v210)))}}, v103f = made(v103, 1)   // map
let v104
const v105 = direct(primitive(symbol("cdr")))
const v119 = direct(value(symbol("name")), 1)
const v120 = direct(value(symbol("wait")), 4)
let v121
const v124 = direct(value(symbol("each")), 3)
let v125
const v126 = direct(value(symbol("then")), 2)
const v130 = (v212, v213) => {if (v211(v213) !== false) {return false} else {return ((v214) => v214 !== false ? v214 : v130(v212, v105(v213)))(direct(v212)(v99(v213)))}}, v130f = made(v130, 1)   // any
const v132 = direct(value(symbol("shown")), 1)
const v133 = direct(value(symbol("waiting")), 1)
let v140
const v141 = direct(value(symbol("surely")), 2)
let v142
const v161 = direct(value(symbol("occurs")), 3)
const v164 = direct(value(symbol("≐")), 3)
let v165
const v166 = direct(value(symbol("both")), 3)
let v167
let v168
let v171
const v179 = (v215, v216) => {if (v211(v215) !== false) {return v216} else {return v102(v99(v215), v179(v105(v215), v216))}}, v179f = made(v179, 1)   // append
const v208 = direct(primitive(symbol("eq?")))
const v211 = direct(primitive(symbol("null?")))
return {"occurs_later": v48f, "moved": v47f, "names_in": v46f, "only_swaps": v45f, "cycle": v44f, "waits_for": v43f, "undo": v42f, "as_swap": v41f, "can_undo": v40f, "meet_later": v39f, "under_new": v38f, "meet_tie": v37f, "occurs_under": v36f, "apart_under": v35f, "push_under": v34f, "under": v33f, "open_at": v32f, "bound_by": v31f, "is_tie": v30f, "is_plain": v29f, "apart_later": v28f, "promised": v27f, "apart_from": v26f, "#": v25f, "base": v24f, "is_open": v23f, "is_delayed": v22f, "walk_later": v21f, "push": v20f, "later": v19f, "swapped": v18f, "with": v17f, "swaps": v16f, "into": v15f, "from": v14f, "act": v13f, "inner": v12f, "action": v11f, "delay": v10f, "delayed": v9f, "is_name": v8f, "private": v7f, "name_": v6f, "↦": v5f, "under_it": v4f, "binders": v3f, "lambda_": v2f, "abstraction": v1f}

