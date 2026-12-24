// 55725cb93e2a04b5384fd79c6b814b582bd92a08 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v25, v26) => {return v2(v25, v27(v25, v26))}, v1f = made(v1, 2)   // head_normal
const v2 = (v28, v29) => {if (v5(v28, v29) !== false) {return v3(v28, v1(v28, v30(v29)), v27(v28, v31(v29)))} else {return v29}}, v2f = made(v2, 2)   // normal_call
const v3 = (v32, v33, v34) => {if (v35(v33) !== false) {return v1(v32, v4(v30(v34), v33))} else {return v36(v33, v34)}}, v3f = made(v3, 3)   // reduced
const v4 = (v37, v38) => {if (v39(v38) !== false) {return v40(v41(v38), v37, v42(v38))} else {const v43 = v44(0); return v40(v43, v37, v45(v38, v43))}}, v4f = made(v4, 2)   // applied_to
const v5 = (v46, v47) => {return (v48(v47) !== false ? (v49(v50(v47)) !== false ? (v49(v6(v27(v46, v30(v47)))) !== false ? v7(v27(v46, v31(v47))) : false) : false) : false)}, v5f = made(v5, 2)   // is_call
const v6 = (v51) => {return (v52(v53(v51), "symbol") !== false ? v52(v54(v55(v51)), "") : false)}, v6f = made(v6, 1)   // is_mark
const v7 = (v56) => {return (v48(v56) !== false ? v57(v31(v56)) : false)}, v7f = made(v7, 1)   // one
const v8 = (v58, v59) => {return (v5(v58, v59) !== false ? v9(v58, v27(v58, v30(v59))) : false)}, v8f = made(v8, 2)   // called
const v9 = (v60, v61) => {if (v62(v61) !== false) {return v63(v61)} else {return (true !== false ? v8(v60, v61) : undefined)}}, v9f = made(v9, 2)   // unknown_head
const v10 = (v64, v65) => {return direct(direct(direct((v67 ??= value(symbol("unify"))))((v68 ??= value(symbol("calling")))))(v64))(v65)}, v10f = made(v10, 2)   // ≡
const v11 = (v69, v70) => {return direct(direct(direct((v72 ??= value(symbol("apart"))))((v68 ??= value(symbol("calling")))))(v69))(v70)}, v11f = made(v11, 2)   // is_free
const v12 = (v73) => {return v13(v74(direct((v75 ??= value(symbol("is_stuck"))))(v73), v76(v73)), v73)}, v12f = made(v12, 1)   // guessed
const v13 = (v77, v78) => {if (v57(v77) !== false) {return list(v78)} else {return v17(v15(v78, v79(v30(v77))), v78)}}, v13f = made(v13, 2)   // guess_one
const v14 = (v80, v81) => {return (v52(v30(v79(v81)), "≐") !== false ? v49(v57(v15(v80, v79(v81)))) : false)}, v14f = made(v14, 2)   // is_stuck
const v15 = (v82, v83) => {if ((v50(v16(1, v82, v83)) !== false ? v49(v62(v16(2, v82, v83))) : false) !== false) {return list(v16(1, v82, v83), v16(2, v82, v83))} else {if ((v50(v16(2, v82, v83)) !== false ? v49(v62(v16(1, v82, v83))) : false) !== false) {return list(v16(2, v82, v83), v16(1, v82, v83))} else {return (true !== false ? list() : undefined)}}}, v15f = made(v15, 2)   // sides
const v16 = (v84, v85, v86) => {return v1(v85, (v52(v84, 1) !== false ? v87(v86) : v87(v31(v86))))}, v16f = made(v16, 3)   // side
const v17 = (v88, v89) => {const v90 = v63(v30(v88)); const v91 = v87(v88); const v92 = v19(v89, v30(v88)); const v93 = v94(v92, (v5(v89, v91) !== false ? v95(direct(direct((v96 ??= value(symbol("outline"))))(v89))(v91), v94(v74(direct(direct((v97 ??= value(symbol("is_function_in"))))(v89))(v30(v88)), v92), list(list()))) : list(v21(v89, v91, list())))); return made((v98) => {return v99(v18(v95(direct((v101 ??= value(symbol("bind"))))(v90), v93), v89), made((v102, v103) => {return v12(v102)}, 2))}, 1)}, v17f = made(v17, 2)   // guess_for
const v18 = (v104, v105) => {if (v57(v104) !== false) {return list()} else {return v106(direct(v30(v104))(v105), v18(v31(v104), v105))}}, v18f = made(v18, 2)   // any_of
const v19 = (v107, v108) => {return v74(made((v109) => {return v49(v52(v110(v11(v109, v63(v108)), v107), true))}, 1), v111(v108))}, v19f = made(v19, 2)   // put_away
const v20 = (v112, v113, v114) => {const v115 = v27(v112, v116(v114, v113)); return ((() => {const v117 = v118(v115); if (v117 !== false) {return v117} else {return v35(v115)}})())}, v20f = made(v20, 3)   // is_function_in
const v21 = (v119, v120, v121) => {if (v5(v119, v120) !== false) {return list(v21(v119, v27(v119, v30(v120)), v121), v122(0))} else {if (v118(v121) !== false) {return v121} else {if (v35(v120) !== false) {return v123(v124(v55(v41(v120))), v122(0))} else {if (v48(v120) !== false) {return v36(v23(v119, v30(v120)), v22(v119, v27(v119, v31(v120))))} else {return (true !== false ? v120 : undefined)}}}}}, v21f = made(v21, 3)   // outline
const v22 = (v125, v126) => {if (v48(v126) !== false) {return v36(v23(v125, v30(v126)), v22(v125, v27(v125, v31(v126))))} else {return v126}}, v22f = made(v22, 2)   // map_rest
const v23 = (v127, v128) => {const v129 = v27(v127, v128); if (((() => {const v130 = v6(v129); if (v130 !== false) {return v130} else {return ((() => {const v131 = v52(v53(v129), "string"); if (v131 !== false) {return v131} else {return v52(v53(v129), "number")}})())}})()) !== false) {return v129} else {return v122(0)}}, v23f = made(v23, 2)   // kept
const v24 = (v132, v133) => {return v134((v68 ??= value(symbol("calling"))), v132, made((v135) => {return direct(direct((v137 ??= value(symbol("both"))))(direct(v133)(v135)))((v138 ??= value(symbol("guessed"))))}, 1))}, v24f = made(v24, 2)   // solve_calls
const v27 = direct(value(symbol("walk")), 2)
const v30 = direct(primitive(symbol("car")))
const v31 = direct(primitive(symbol("cdr")))
const v35 = direct(value(symbol("is_tie")), 1)
const v36 = direct(primitive(symbol("cons")))
const v39 = direct(value(symbol("is_plain")), 1)
const v40 = direct(value(symbol("with")), 3)
const v41 = direct(value(symbol("bound_by")), 1)
const v42 = direct(value(symbol("under_it")), 1)
const v44 = direct(value(symbol("private")), 1)
const v45 = direct(value(symbol("open_at")), 2)
const v48 = direct(value(symbol("is_pair")), 1)
const v49 = (v139) => {return v140(v139, false)}, v49f = made(v49, 1)   // not
const v50 = direct(value(symbol("is_delayed")), 1)
const v52 = direct(primitive(symbol("equal?")))
const v53 = direct(primitive(symbol("kind")))
const v54 = direct(value(symbol("stem")), 1)
const v55 = direct(value(symbol("name")), 1)
const v57 = direct(primitive(symbol("null?")))
const v62 = direct(value(symbol("is_open")), 1)
const v63 = direct(value(symbol("base")), 1)
const v66 = direct(value(symbol("unify")), 4)
let v67
let v68
const v71 = direct(value(symbol("apart")), 4)
let v72
const v74 = (v141, v142) => {if (v57(v142) !== false) {return null} else {if (direct(v141)(v30(v142)) !== false) {return v36(v30(v142), v74(v141, v31(v142)))} else {if (true !== false) {return v74(v141, v31(v142))} else {return undefined}}}}, v74f = made(v74, 1)   // filter
let v75
const v76 = direct(value(symbol("pending")), 1)
const v79 = direct(value(symbol("shown")), 1)
const v87 = direct(value(symbol("at1")), 1)
const v94 = (v143, v144) => {if (v57(v143) !== false) {return v144} else {return v36(v30(v143), v94(v31(v143), v144))}}, v94f = made(v94, 1)   // append
const v95 = (v145, v146) => {if (v57(v146) !== false) {return null} else {return v36(direct(v145)(v30(v146)), v95(v145, v31(v146)))}}, v95f = made(v95, 1)   // map
let v96
let v97
const v99 = direct(value(symbol("then")), 2)
const v100 = direct(value(symbol("bind")), 3)
let v101
const v106 = direct(value(symbol("or_else")), 2)
const v110 = direct(value(symbol("surely")), 2)
const v111 = direct(value(symbol("names_in")), 1)
const v116 = direct(value(symbol("moved")), 2)
const v118 = direct(value(symbol("is_name")), 1)
const v122 = direct(value(symbol("unknown_")), 1)
const v123 = direct(value(symbol("↦")), 2)
const v124 = direct(value(symbol("name_")), 1)
const v134 = direct(value(symbol("answers")), 3)
const v136 = direct(value(symbol("both")), 3)
let v137
let v138
const v140 = direct(primitive(symbol("eq?")))
return {"solve_calls": v24f, "kept": v23f, "map_rest": v22f, "outline": v21f, "is_function_in": v20f, "put_away": v19f, "any_of": v18f, "guess_for": v17f, "side": v16f, "sides": v15f, "is_stuck": v14f, "guess_one": v13f, "guessed": v12f, "is_free": v11f, "≡": v10f, "unknown_head": v9f, "called": v8f, "one": v7f, "is_mark": v6f, "is_call": v5f, "applied_to": v4f, "reduced": v3f, "normal_call": v2f, "head_normal": v1f}

