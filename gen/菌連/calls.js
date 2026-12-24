// c1ca501696e762c281419fb7ec95a207a289ff26 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v20, v21, v22) => {return list(v20, v21, v22)}, v1f = made(v1, 3)   // called
const v2 = (v23) => {return direct((v24 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v23)}, v2f = made(v2, 1)   // call
const v3 = (v25) => {return direct((v24 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v26 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v25))}, v3f = made(v3, 1)   // callee
const v4 = (v27) => {return direct((v24 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v26 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v26 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v27)))}, v4f = made(v4, 1)   // operand
const v5 = (v28, v29) => {return v1(v30("%call"), v28, v29)}, v5f = made(v5, 2)   // ·
const v6 = (v31, v32) => {const v33 = v34(v31, v3(v32)); if (v35(v33) !== false) {return v34(v31, v7(v4(v32), v33))} else {return v1(v30((v36(v9(v33)) !== false ? "%calling" : "%call")), v33, v4(v32))}}, v6f = made(v6, 2)   // walk_call
const v7 = (v37, v38) => {if (v39(v38) !== false) {return v40(v41(v38), v37, v42(v38))} else {const v43 = v44(0); return v40(v43, v37, v45(v38, v43))}}, v7f = made(v7, 2)   // applied_to
const v8 = (v46) => {return (v47(v46) !== false ? ((() => {const v48 = v49(v2(v46), v30("%call")); if (v48 !== false) {return v48} else {return v49(v2(v46), v30("%calling"))}})()) : false)}, v8f = made(v8, 1)   // is_call
const v9 = (v50) => {if (v8(v50) !== false) {return v9(v3(v50))} else {return v51(v50)}}, v9f = made(v9, 1)   // function_of
const v10 = (v52) => {return direct(direct((v54 ??= value(symbol("bind"))))(v9(v52)))(v55(v56("y"), v57(0)))}, v10f = made(v10, 1)   // as_function
const v11 = (v58, v59) => {if (v8(v59) !== false) {return direct(direct((v61 ??= value(symbol("both"))))(direct(direct((v63 ??= value(symbol("≐"))))(v3(v58)))(v3(v59))))(direct(direct((v63 ??= value(symbol("≐"))))(v4(v58)))(v4(v59)))} else {if (v35(v59) !== false) {return direct(direct((v65 ??= value(symbol("meet"))))(v59))(v58)} else {return (true !== false ? (v66 ??= value(symbol("no"))) : undefined)}}}, v11f = made(v11, 2)   // meet_call
const v12 = (v67) => {return v13(v68(made((v69) => {return v70(v71(v69))}, 1), v72(made((v73) => {return v14(v67, v74(v73))}, 1), v75(v67))), v67)}, v12f = made(v12, 1)   // guessed
const v13 = (v76, v77) => {if (v71(v76) !== false) {return list(v77)} else {return v16(v78(v76), v77)}}, v13f = made(v13, 2)   // guess_one
const v14 = (v79, v80) => {if (v70(v49(v78(v80), "≐")) !== false) {return list()} else {return (true !== false ? ((() => {const v81 = v72(direct((v82 ??= value(symbol("walk"))))(v79), v83(v80)); return v84(v15(v81), v15(list(v78(v83(v81)), v78(v81))))})()) : undefined)}}, v14f = made(v14, 2)   // sides
const v15 = (v85) => {if ((v86(v78(v85)) !== false ? v70(v87(v78(v83(v85)))) : false) !== false) {return v85} else {return list()}}, v15f = made(v15, 1)   // one_side
const v16 = (v88, v89) => {const v90 = v78(v88); const v91 = v78(v83(v88)); const v92 = (v96) => {return v49(v97(direct(direct((v99 ??= value(symbol("#"))))(v96))(v51(v90)), v89), true)}; const v93 = (v100) => {const v101 = v34(v89, v102(v100, v90)); return ((() => {const v103 = v104(v101); if (v103 !== false) {return v103} else {return v35(v101)}})())}; const v94 = v68(made((v105) => {return v70(v92(v105))}, 1), v106(v90)); const v95 = (v8(v91) !== false ? v107(list(), v68(made(v93, 1), v94)) : list(list())); return made((v108) => {return v109(v17(v72(direct((v54 ??= value(symbol("bind"))))(v51(v90)), v84(v94, v72(direct(direct((v110 ??= value(symbol("outline"))))(v89))(v91), v95))), v89), made((v111, v112) => {return v12(v111)}, 2))}, 1)}, v16f = made(v16, 2)   // guess_for
const v17 = (v113, v114) => {if (v71(v113) !== false) {return list()} else {return v115(direct(v78(v113))(v114), v17(v83(v113), v114))}}, v17f = made(v17, 2)   // any_of
const v18 = (v116, v117, v118) => {if (v8(v117) !== false) {return v5(v18(v116, v34(v116, v3(v117)), v118), v57(0))} else {if (v104(v118) !== false) {return v118} else {if (v35(v117) !== false) {return v55(v56(v119(v41(v117))), v57(0))} else {if (v47(v117) !== false) {return v107(((() => {const v120 = v34(v116, v78(v117)); if (((() => {const v121 = v49(v122(v120), "string"); if (v121 !== false) {return v121} else {return v49(v122(v120), "number")}})()) !== false) {return v120} else {return v57(0)}})()), v18(v116, v34(v116, v83(v117)), list()))} else {return (true !== false ? v117 : undefined)}}}}}, v18f = made(v18, 3)   // outline
const v19 = (v123, v124) => {return v125(v123, made((v126) => {return direct(direct((v61 ??= value(symbol("both"))))(direct(v124)(v126)))((v127 ??= value(symbol("guessed"))))}, 1))}, v19f = made(v19, 2)   // solve_calls
let v24
let v26
const v30 = direct(primitive(symbol("string->symbol")))
const v34 = direct(value(symbol("walk")), 2)
const v35 = direct(value(symbol("is_tie")), 1)
const v36 = direct(value(symbol("is_unknown")), 1)
const v39 = direct(value(symbol("is_plain")), 1)
const v40 = direct(value(symbol("with")), 3)
const v41 = direct(value(symbol("bound_by")), 1)
const v42 = direct(value(symbol("under_it")), 1)
const v44 = direct(value(symbol("private")), 1)
const v45 = direct(value(symbol("open_at")), 2)
const v47 = direct(value(symbol("is_pair")), 1)
const v49 = direct(primitive(symbol("equal?")))
const v51 = direct(value(symbol("base")), 1)
const v53 = direct(value(symbol("bind")), 3)
let v54
const v55 = direct(value(symbol("↦")), 2)
const v56 = direct(value(symbol("name_")), 1)
const v57 = direct(value(symbol("unknown_")), 1)
const v60 = direct(value(symbol("both")), 3)
let v61
const v62 = direct(value(symbol("≐")), 3)
let v63
const v64 = direct(value(symbol("meet")), 3)
let v65
let v66
const v68 = (v128, v129) => {if (v71(v129) !== false) {return null} else {if (direct(v128)(v78(v129)) !== false) {return v107(v78(v129), v68(v128, v83(v129)))} else {if (true !== false) {return v68(v128, v83(v129))} else {return undefined}}}}, v68f = made(v68, 1)   // filter
const v70 = (v130) => {return v131(v130, false)}, v70f = made(v70, 1)   // not
const v71 = direct(primitive(symbol("null?")))
const v72 = (v132, v133) => {if (v71(v133) !== false) {return null} else {return v107(direct(v132)(v78(v133)), v72(v132, v83(v133)))}}, v72f = made(v72, 1)   // map
const v74 = direct(value(symbol("shown")), 1)
const v75 = direct(value(symbol("waiting")), 1)
const v78 = direct(primitive(symbol("car")))
let v82
const v83 = direct(primitive(symbol("cdr")))
const v84 = (v134, v135) => {if (v71(v134) !== false) {return v135} else {return v107(v78(v134), v84(v83(v134), v135))}}, v84f = made(v84, 1)   // append
const v86 = direct(value(symbol("is_delayed")), 1)
const v87 = direct(value(symbol("is_open")), 1)
const v97 = direct(value(symbol("surely")), 2)
const v98 = direct(value(symbol("#")), 3)
let v99
const v102 = direct(value(symbol("moved")), 2)
const v104 = direct(value(symbol("is_name")), 1)
const v106 = direct(value(symbol("names_in")), 1)
const v107 = direct(primitive(symbol("cons")))
const v109 = direct(value(symbol("then")), 2)
let v110
const v115 = direct(value(symbol("or_else")), 2)
const v119 = direct(value(symbol("name")), 1)
const v122 = direct(primitive(symbol("kind")))
const v125 = direct(value(symbol("solve")), 2)
let v127
const v131 = direct(primitive(symbol("eq?")))
return {"solve_calls": v19f, "outline": v18f, "any_of": v17f, "guess_for": v16f, "one_side": v15f, "sides": v14f, "guess_one": v13f, "guessed": v12f, "meet_call": v11f, "as_function": v10f, "function_of": v9f, "is_call": v8f, "applied_to": v7f, "walk_call": v6f, "·": v5f, "operand": v4f, "callee": v3f, "call": v2f, "called": v1f}

