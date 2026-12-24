// 859123592c37c198d2672d4c3bc537373d802789 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v47, v48, v49) => {return list(v47, v48, v49)}, v1f = made(v1, 3)   // abstraction
const v2 = (v50) => {return direct((v51 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v50)}, v2f = made(v2, 1)   // lambda_
const v3 = (v52) => {return direct((v51 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v52))}, v3f = made(v3, 1)   // binders
const v4 = (v54) => {return direct((v51 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v54)))}, v4f = made(v4, 1)   // under_it
const v5 = (v55, v56) => {return v1(v57("%λ"), list(v55), v56)}, v5f = made(v5, 2)   // ↦
const v6 = (v58) => {return v57(v59(v60(v58), v59("%", v61(v62(0)))))}, v6f = made(v6, 1)   // name_
const v7 = (v63) => {return v57(v59("!%", v61(v62(0))))}, v7f = made(v7, 1)   // private
const v8 = (v64) => {return (v65(v66(v64), "symbol") !== false ? v67(v68(v64)) : false)}, v8f = made(v8, 1)   // is_name
const v9 = (v69, v70, v71) => {return list(v69, v70, v71)}, v9f = made(v9, 3)   // delayed
const v10 = (v72) => {return direct((v51 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v72)}, v10f = made(v10, 1)   // delay
const v11 = (v73) => {return direct((v51 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v73))}, v11f = made(v11, 1)   // action
const v12 = (v74) => {return direct((v51 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v74)))}, v12f = made(v12, 1)   // inner
const v13 = (v75, v76, v77) => {return list(v75, v76, v77)}, v13f = made(v13, 3)   // act
const v14 = (v78) => {return direct((v51 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v78)}, v14f = made(v14, 1)   // from
const v15 = (v79) => {return direct((v51 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v79))}, v15f = made(v15, 1)   // into
const v16 = (v80) => {return direct((v51 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v53 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v80)))}, v16f = made(v16, 1)   // swaps
const v17 = (v81, v82, v83) => {return v19(v13(v81, v82, false), v83)}, v17f = made(v17, 3)   // with
const v18 = (v84, v85, v86) => {return v19(v13(v84, v85, true), v86)}, v18f = made(v18, 3)   // swapped
const v19 = (v87, v88) => {if (((() => {const v89 = v68(v88); if (v89 !== false) {return v89} else {return v90(v88)}})()) !== false) {return v9(v57("%later"), v87, v88)} else {if (v65(v88, v14(v87)) !== false) {return v15(v87)} else {if ((v16(v87) !== false ? v65(v88, v15(v87)) : false) !== false) {return v14(v87)} else {return (true !== false ? v88 : undefined)}}}}, v19f = made(v19, 2)   // later
const v20 = (v91, v92, v93) => {if (v22(v93) !== false) {return v19(v92, v93)} else {if (v94(v93) !== false) {return v95(v91, direct(direct(v96(v97(v93), "push", made((v98, v99) => {return v100(v97(v99), v101(direct((v102 ??= value(symbol("later"))))(v98), v103(v99)))}, 2)))(v92))(v93))} else {if (v90(v93) !== false) {return v100(v19(v92, v97(v93)), v19(v92, v103(v93)))} else {return (true !== false ? v95(v91, v19(v92, v93)) : undefined)}}}}, v20f = made(v20, 3)   // push
const v21 = (v104) => {return (v90(v104) !== false ? v65(v10(v104), v57("%later")) : false)}, v21f = made(v21, 1)   // is_delayed
const v22 = (v105) => {return ((() => {const v106 = v68(v105); if (v106 !== false) {return v106} else {return v21(v105)}})())}, v22f = made(v22, 1)   // is_open
const v23 = (v107) => {if (v21(v107) !== false) {return v23(v12(v107))} else {return v107}}, v23f = made(v23, 1)   // base
const v24 = (v108, v109, v110) => {return v25(v108, v95(v110, v109), v110)}, v24f = made(v24, 3)   // #
const v25 = (v111, v112, v113) => {if (v68(v112) !== false) {if (((() => {const v114 = v65(v60(v115(v111)), "!"); if (v114 !== false) {return v114} else {return v26(v111, v112, v113)}})()) !== false) {return list(v113)} else {return v116(list(v112), direct(direct((v117 ??= value(symbol("#"))))(v111))(v112), list("#", v111, v112), v113)}} else {if (v94(v112) !== false) {return direct(direct(direct(v96(v97(v112), "apart", made((v118, v119) => {return direct(direct((v121 ??= value(symbol("each"))))(direct((v117 ??= value(symbol("#"))))(v118)))(v103(v119))}, 2)))(v111))(v112))(v113)} else {if (v90(v112) !== false) {return v122(v24(v111, v97(v112), v113), direct(direct((v117 ??= value(symbol("#"))))(v111))(v103(v112)))} else {return (true !== false ? (v65(v112, v111) !== false ? list() : list(v113)) : undefined)}}}}, v25f = made(v25, 3)   // apart_from
const v26 = (v123, v124, v125) => {return v126(made((v127) => {return v65(v128(v127), list("#", v123, v124))}, 1), v129(v125))}, v26f = made(v26, 3)   // promised
const v27 = (v130, v131, v132) => {const v133 = v11(v131); const v134 = direct(direct(direct((v136 ??= value(symbol("wait"))))(list(v23(v131))))(direct(direct((v117 ??= value(symbol("#"))))(v130))(v131)))(list("#", v130, v131)); const v135 = (v67(v16(v133)) !== false ? v65(v137(direct(direct((v117 ??= value(symbol("#"))))(v130))(v15(v133)), v132), true) : false); if (v16(v133) !== false) {return v24(v19(v133, v130), v12(v131), v132)} else {if (v65(v130, v14(v133)) !== false) {if (v135 !== false) {return list(v132)} else {return direct(v134)(v132)}} else {return v122(v24(v130, v12(v131), v132), (v135 !== false ? (v138 ??= value(symbol("yes"))) : v134))}}}, v27f = made(v27, 3)   // apart_later
const v28 = (v139) => {return (v90(v139) !== false ? v65(v2(v139), v57("%λ")) : false)}, v28f = made(v28, 1)   // is_plain
const v29 = (v140) => {return ((() => {const v141 = v28(v140); if (v141 !== false) {return v141} else {return (v90(v140) !== false ? v65(v10(v140), v57("%under")) : false)}})())}, v29f = made(v29, 1)   // is_tie
const v30 = (v142) => {if (v28(v142) !== false) {return v97(v3(v142))} else {return v30(v12(v142))}}, v30f = made(v30, 1)   // bound_by
const v31 = (v143, v144) => {if (v28(v143) !== false) {return v18(v30(v143), v144, v4(v143))} else {return v19(v11(v143), v31(v12(v143), v144))}}, v31f = made(v31, 2)   // open_at
const v32 = (v145, v146) => {return v9(v57("%under"), v145, v146)}, v32f = made(v32, 2)   // under
const v33 = (v147, v148) => {const v149 = v30(v148); if (v16(v147) !== false) {return v5(v19(v147, v149), v19(v147, v4(v148)))} else {if (v65(v149, v14(v147)) !== false) {return v148} else {if (((() => {const v150 = v68(v15(v147)); if (v150 !== false) {return v150} else {return ((() => {const v151 = v90(v15(v147)); if (v151 !== false) {return v151} else {return v65(v149, v15(v147))}})())}})()) !== false) {return v32(v147, v148)} else {return v5(v149, v19(v147, v4(v148)))}}}}, v33f = made(v33, 2)   // push_under
const v34 = (v152, v153) => {if ((v28(v153) !== false ? v65(v30(v153), v152) : false) !== false) {return (v138 ??= value(symbol("yes")))} else {return direct(direct((v117 ??= value(symbol("#"))))(v152))(v31(v153, v7(0)))}}, v34f = made(v34, 2)   // apart_under
const v35 = (v154, v155) => {if ((v28(v154) !== false ? (v28(v155) !== false ? v65(v30(v154), v30(v155)) : false) : false) !== false) {return direct(direct((v157 ??= value(symbol("≐"))))(v4(v154)))(v4(v155))} else {if (v29(v155) !== false) {return v36(v154, v155, direct((v158 ??= value(symbol("open_at"))))(v155))} else {return (true !== false ? direct(direct(v96(v57("%λ"), "extend", made((v159, v160) => {return (v161 ??= value(symbol("no")))}, 2)))(v154))(v155) : undefined)}}}, v35f = made(v35, 2)   // meet_tie
const v36 = (v162, v163, v164) => {const v165 = v6(v115(v30(v162))); return direct(direct((v167 ??= value(symbol("both"))))(direct(direct((v167 ??= value(symbol("both"))))(direct(direct((v117 ??= value(symbol("#"))))(v165))(v162)))(direct(direct((v117 ??= value(symbol("#"))))(v165))(v163))))(direct(direct((v157 ??= value(symbol("≐"))))(v31(v162, v165)))(direct(v164)(v165)))}, v36f = made(v36, 3)   // under_new
const v37 = (v168, v169, v170) => {if (v38(v170, v168) !== false) {return v40(v168, v169, v170)} else {if ((v21(v169) !== false ? v38(v170, v169) : false) !== false) {return v40(v169, v168, v170)} else {if ((v94(v169) !== false ? (v67(v21(v169)) !== false ? v96(v97(v169), "solve", false) : false) : false) !== false) {return direct(direct(direct(v96(v97(v169), "solve", false))(v169))(v168))(v170)} else {return (true !== false ? v116(v171(v41(v170, v168), v41(v170, v169)), direct(direct((v157 ??= value(symbol("≐"))))(v168))(v169), list("≐", v168, v169), v170) : undefined)}}}}, v37f = made(v37, 3)   // meet_later
const v38 = (v172, v173) => {return ((() => {const v174 = v68(v173); if (v174 !== false) {return v174} else {return (v38(v172, v12(v173)) !== false ? v39(v172, v11(v173), v12(v173)) : false)}})())}, v38f = made(v38, 2)   // can_undo
const v39 = (v175, v176, v177) => {const v178 = v95(v175, v15(v176)); if (v16(v176) !== false) {return v176} else {if (v65(v137(direct(direct((v117 ??= value(symbol("#"))))(v14(v176)))(v177), v175), true) !== false) {return v13(v14(v176), v14(v176), true)} else {if ((v8(v178) !== false ? ((() => {const v179 = v65(v178, v14(v176)); if (v179 !== false) {return v179} else {return v65(v137(direct(direct((v117 ??= value(symbol("#"))))(v178))(v177), v175), true)}})()) : false) !== false) {return v13(v14(v176), v178, true)} else {return false}}}}, v39f = made(v39, 3)   // as_swap
const v40 = (v180, v181, v182) => {return v156(v12(v180), v19(v39(v182, v11(v180), v12(v180)), v181), v182)}, v40f = made(v40, 3)   // undo
const v41 = (v183, v184) => {if (v68(v184) !== false) {return list(v184)} else {if (v21(v184) !== false) {const v185 = v95(v183, v15(v11(v184))); return v171((v68(v185) !== false ? list(v185) : list()), v41(v183, v12(v184)))} else {return (true !== false ? list() : undefined)}}}, v41f = made(v41, 2)   // waits_for
const v42 = (v186, v187, v188) => {if ((v65(v23(v187), v186) !== false ? v43(v187) : false) !== false) {return v120(made((v189) => {if (v65(v45(v189, v187), v189) !== false) {return (v138 ??= value(symbol("yes")))} else {return direct(direct((v117 ??= value(symbol("#"))))(v189))(v186)}}, 1), v44(v187), v188)} else {return (true !== false ? v116(v100(v186, v41(v188, v187)), direct(direct((v157 ??= value(symbol("≐"))))(v186))(v187), list("≐", v186, v187), v188) : undefined)}}, v42f = made(v42, 3)   // cycle
const v43 = (v190) => {return ((() => {const v191 = v68(v190); if (v191 !== false) {return v191} else {return (v16(v11(v190)) !== false ? v43(v12(v190)) : false)}})())}, v43f = made(v43, 1)   // only_swaps
const v44 = (v192) => {if (v68(v192) !== false) {return list()} else {if (v16(v11(v192)) !== false) {return v100(v14(v11(v192)), v100(v15(v11(v192)), v44(v12(v192))))} else {return (true !== false ? v100(v14(v11(v192)), v44(v12(v192))) : undefined)}}}, v44f = made(v44, 1)   // names_in
const v45 = (v193, v194) => {if (v68(v194) !== false) {return v193} else {return v19(v11(v194), v45(v193, v12(v194)))}}, v45f = made(v45, 2)   // moved
const v46 = (v195, v196, v197) => {return (((() => {const v198 = v199(v195, v196, v12(v197)); if (v198 !== false) {return v198} else {return (v67(v16(v11(v197))) !== false ? v199(v195, v196, v15(v11(v197))) : false)}})()) !== false ? "maybe" : false)}, v46f = made(v46, 3)   // occurs_later
let v51
let v53
const v57 = direct(primitive(symbol("string->symbol")))
const v59 = direct(primitive(symbol("string-append")))
const v60 = direct(value(symbol("stem")), 1)
const v61 = direct(primitive(symbol("show")))
const v62 = direct(value(symbol("fresh")), 1)
const v65 = direct(primitive(symbol("equal?")))
const v66 = direct(primitive(symbol("kind")))
const v67 = (v200) => {return v201(v200, false)}, v67f = made(v67, 1)   // not
const v68 = direct(value(symbol("is_unknown")), 1)
const v90 = direct(value(symbol("is_pair")), 1)
const v94 = direct(value(symbol("is_form")), 1)
const v95 = direct(value(symbol("walk")), 2)
const v96 = direct(value(symbol("ask")), 3)
const v97 = direct(primitive(symbol("car")))
const v100 = direct(primitive(symbol("cons")))
const v101 = (v202, v203) => {if (v204(v203) !== false) {return null} else {return v100(direct(v202)(v97(v203)), v101(v202, v103(v203)))}}, v101f = made(v101, 1)   // map
let v102
const v103 = direct(primitive(symbol("cdr")))
const v115 = direct(value(symbol("name")), 1)
const v116 = direct(value(symbol("wait")), 4)
let v117
const v120 = direct(value(symbol("each")), 3)
let v121
const v122 = direct(value(symbol("then")), 2)
const v126 = (v205, v206) => {if (v204(v206) !== false) {return false} else {return ((v207) => v207 !== false ? v207 : v126(v205, v103(v206)))(direct(v205)(v97(v206)))}}, v126f = made(v126, 1)   // any
const v128 = direct(value(symbol("shown")), 1)
const v129 = direct(value(symbol("waiting")), 1)
let v136
const v137 = direct(value(symbol("surely")), 2)
let v138
const v156 = direct(value(symbol("≐")), 3)
let v157
let v158
let v161
const v166 = direct(value(symbol("both")), 3)
let v167
const v171 = (v208, v209) => {if (v204(v208) !== false) {return v209} else {return v100(v97(v208), v171(v103(v208), v209))}}, v171f = made(v171, 1)   // append
const v199 = direct(value(symbol("occurs")), 3)
const v201 = direct(primitive(symbol("eq?")))
const v204 = direct(primitive(symbol("null?")))
return {"occurs_later": v46f, "moved": v45f, "names_in": v44f, "only_swaps": v43f, "cycle": v42f, "waits_for": v41f, "undo": v40f, "as_swap": v39f, "can_undo": v38f, "meet_later": v37f, "under_new": v36f, "meet_tie": v35f, "apart_under": v34f, "push_under": v33f, "under": v32f, "open_at": v31f, "bound_by": v30f, "is_tie": v29f, "is_plain": v28f, "apart_later": v27f, "promised": v26f, "apart_from": v25f, "#": v24f, "base": v23f, "is_open": v22f, "is_delayed": v21f, "push": v20f, "later": v19f, "swapped": v18f, "with": v17f, "swaps": v16f, "into": v15f, "from": v14f, "act": v13f, "inner": v12f, "action": v11f, "delay": v10f, "delayed": v9f, "is_name": v8f, "private": v7f, "name_": v6f, "↦": v5f, "under_it": v4f, "binders": v3f, "lambda_": v2f, "abstraction": v1f}

