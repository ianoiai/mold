// 75c0f3b53527db0115419e57fd01b8d265a59022 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v26, v27) => {return list(v26, v27)}, v1f = made(v1, 2)   // alternative
const v2 = (v28) => {return direct((v29 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v28)}, v2f = made(v2, 1)   // maker
const v3 = (v30) => {return direct((v29 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v31 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v30))}, v3f = made(v3, 1)   // arity
const v4 = (v32, v33) => {return list(v32, v33)}, v4f = made(v4, 2)   // argument_tree
const v5 = (v34) => {return direct((v29 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v34)}, v5f = made(v5, 1)   // whole
const v6 = (v35) => {return direct((v29 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v31 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v35))}, v6f = made(v6, 1)   // subtrees
const v7 = (v36, v37) => {return list(v36, v37)}, v7f = made(v7, 2)   // spine
const v8 = (v38) => {return direct((v29 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v38)}, v8f = made(v8, 1)   // called
const v9 = (v39) => {return direct((v29 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v31 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v39))}, v9f = made(v9, 1)   // given
const v10 = (v40) => {if (v41(v40) !== false) {return false} else {if (v41(v42(v40)) !== false) {return true} else {return (true !== false ? v11(v40, v43(made((v44) => {return v45(v46(v44, "x"))}, 1), v47((v48 ??= value(symbol("head"))), v40))) : undefined)}}}, v10f = made(v10, 1)   // covers
const v11 = (v49, v50) => {if (v41(v50) !== false) {return v10(v47((v51 ??= value(symbol("tail"))), v49))} else {return (true !== false ? v45(v52(made((v53) => {return v45(v10(v54(v47(direct((v55 ??= value(symbol("those_of"))))(v53), v49))))}, 1), v56(v42(v50)))) : undefined)}}, v11f = made(v11, 2)   // covers_by
const v12 = (v57, v58) => {if (v46(v42(v58), "x") !== false) {return list(v59(v47(made((v60) => {return "x"}, 1), v13(v3(v57))), v61(v58)))} else {if (v46(v2(v42(v58)), v2(v57)) !== false) {return list(v59(v62(v42(v58)), v61(v58)))} else {return (true !== false ? list() : undefined)}}}, v12f = made(v12, 2)   // those_of
const v13 = (v63) => {if (v46(v63, 0) !== false) {return list()} else {return v59(v13(v64(v63, 1)), list(v64(v63, 1)))}}, v13f = made(v13, 1)   // range
const v14 = (v65, v66) => {return v47(made((v67) => {return v47(direct(v66)(v67), v13(v65))}, 1), v13(v65))}, v14f = made(v14, 2)   // table
const v15 = (v68, v69, v70) => {return v47(direct((v71 ??= value(symbol("sizes"))))(v69), v16(v68, v70))}, v15f = made(v15, 3)   // call_sizes
const v16 = (v72, v73) => {if (v45(v46(v74(v73), "list")) !== false) {if (v46(v73, v72) !== false) {return list(list())} else {return list()}} else {return (true !== false ? ((() => {const v75 = v17(v73, list()); return v59((v46(v8(v75), v72) !== false ? list(v9(v75)) : list()), v54(v47(direct((v76 ??= value(symbol("calls"))))(v72), (v46(v8(v75), v72) !== false ? v9(v75) : v73))))})()) : undefined)}}, v16f = made(v16, 2)   // calls
const v17 = (v77, v78) => {if ((v46(v74(v77), "list") !== false ? v46(v79(v77), 2) : false) !== false) {return v17(v42(v77), v80(v81(1, v77), v78))} else {return v7(v77, v78)}}, v17f = made(v17, 2)   // unwind
const v18 = (v82, v83) => {return v14(v79(v82), made((v84, v85) => {if (v86(v85, v79(v83)) !== false) {return v19(v81(v85, v83), v81(v84, v82))} else {return 0}}, 2))}, v18f = made(v18, 2)   // sizes
const v19 = (v87, v88) => {if (v46(v87, v5(v88)) !== false) {return 1} else {if (v20(v87, v88) !== false) {return 2} else {return 0}}}, v19f = made(v19, 2)   // compare
const v20 = (v89, v90) => {return v52(made((v91) => {return ((() => {const v92 = v46(v89, v5(v91)); if (v92 !== false) {return v92} else {return v20(v89, v91)}})())}, 1), v6(v90))}, v20f = made(v20, 2)   // part_of
const v21 = (v93, v94) => {return v45(v52(made((v95) => {return (v46(v22(v93, v95, v95), v95) !== false ? v45(v52(made((v96) => {return v46(v81(v96, v81(v96, v95)), 2)}, 1), v13(v93))) : false)}, 1), v24(v93, v94)))}, v21f = made(v21, 2)   // terminates
const v22 = (v97, v98, v99) => {return v14(v97, made((v100, v101) => {return v102(v47(made((v103) => {return v23(v81(v103, v81(v100, v98)), v81(v101, v81(v103, v99)))}, 1), v13(v97)))}, 2))}, v22f = made(v22, 3)   // after
const v23 = (v104, v105) => {if (((() => {const v106 = v46(v104, 0); if (v106 !== false) {return v106} else {return v46(v105, 0)}})()) !== false) {return 0} else {return v107(v104, v105)}}, v23f = made(v23, 2)   // through
const v24 = (v108, v109) => {const v110 = v25(v109, v54(v47(made((v111) => {return v47(direct(direct((v112 ??= value(symbol("after"))))(v108))(v111), v109)}, 1), v109))); if (v46(v79(v110), v79(v109)) !== false) {return v109} else {return v24(v108, v110)}}, v24f = made(v24, 2)   // combinations
const v25 = (v113, v114) => {if (v41(v114) !== false) {return v113} else {return v25((v52(direct((v115 ??= value(symbol("=="))))(v42(v114)), v113) !== false ? v113 : v59(v113, list(v42(v114)))), v61(v114))}}, v25f = made(v25, 2)   // add
let v29
let v31
const v41 = direct(primitive(symbol("null?")))
const v42 = direct(primitive(symbol("car")))
const v43 = (v116, v117) => {if (v41(v117) !== false) {return null} else {if (direct(v116)(v42(v117)) !== false) {return v80(v42(v117), v43(v116, v61(v117)))} else {if (true !== false) {return v43(v116, v61(v117))} else {return undefined}}}}, v43f = made(v43, 1)   // filter
const v45 = (v118) => {return v119(v118, false)}, v45f = made(v45, 1)   // not
const v46 = direct(primitive(symbol("equal?")))
const v47 = (v120, v121) => {if (v41(v121) !== false) {return null} else {return v80(direct(v120)(v42(v121)), v47(v120, v61(v121)))}}, v47f = made(v47, 1)   // map
let v48
let v51
const v52 = (v122, v123) => {if (v41(v123) !== false) {return false} else {return ((v124) => v124 !== false ? v124 : v52(v122, v61(v123)))(direct(v122)(v42(v123)))}}, v52f = made(v52, 1)   // any
const v54 = direct(value(symbol("concat")), 1)
let v55
const v56 = direct(value(symbol("siblings")), 1)
const v59 = (v125, v126) => {if (v41(v125) !== false) {return v126} else {return v80(v42(v125), v59(v61(v125), v126))}}, v59f = made(v59, 1)   // append
const v61 = direct(primitive(symbol("cdr")))
const v62 = direct(value(symbol("inner")), 1)
const v64 = direct(primitive(symbol("-")))
let v71
const v74 = direct(primitive(symbol("kind")))
let v76
const v79 = direct(value(symbol("length")), 1)
const v80 = direct(primitive(symbol("cons")))
const v81 = direct(value(symbol("at")), 2)
const v86 = direct(primitive(symbol("<")))
const v102 = direct(value(symbol("largest")), 1)
const v107 = direct(value(symbol("larger")), 2)
let v112
let v115
const v119 = direct(primitive(symbol("eq?")))
return {"add": v25f, "combinations": v24f, "through": v23f, "after": v22f, "terminates": v21f, "part_of": v20f, "compare": v19f, "sizes": v18f, "unwind": v17f, "calls": v16f, "call_sizes": v15f, "table": v14f, "range": v13f, "those_of": v12f, "covers_by": v11f, "covers": v10f, "given": v9f, "called": v8f, "spine": v7f, "subtrees": v6f, "whole": v5f, "argument_tree": v4f, "arity": v3f, "maker": v2f, "alternative": v1f}

