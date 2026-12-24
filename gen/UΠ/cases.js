// ff27b5c7aaf2fd990cb39464b6624273b710f471 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v17) => {if (v18(v17) !== false) {return false} else {if (v18(v19(v17)) !== false) {return true} else {return (true !== false ? v2(v17, v20(made((v21) => {return v22(v23(v21, "x"))}, 1), v24((v25 ??= value(symbol("head"))), v17))) : undefined)}}}, v1f = made(v1, 1)   // covers
const v2 = (v26, v27) => {if (v18(v27) !== false) {return v1(v24((v28 ??= value(symbol("tail"))), v26))} else {return (true !== false ? v22(v29(made((v30) => {return v22(v1(v31(v24(direct((v32 ??= value(symbol("those_of"))))(v30), v26))))}, 1), v33(3, v19(v27)))) : undefined)}}, v2f = made(v2, 2)   // covers_by
const v3 = (v34, v35) => {if (v23(v19(v35), "x") !== false) {return list(v36(v24(made((v37) => {return "x"}, 1), v4(v33(1, v34))), v38(v35)))} else {if (v23(v33(0, v19(v35)), v33(0, v34)) !== false) {return list(v36(v33(2, v19(v35)), v38(v35)))} else {return (true !== false ? list() : undefined)}}}, v3f = made(v3, 2)   // those_of
const v4 = (v39) => {if (v23(v39, 0) !== false) {return list()} else {return v36(v4(v40(v39, 1)), list(v40(v39, 1)))}}, v4f = made(v4, 1)   // range
const v5 = (v41, v42) => {return v24(made((v43) => {return v24(direct(v42)(v43), v4(v41))}, 1), v4(v41))}, v5f = made(v5, 2)   // table
const v6 = (v44, v45, v46) => {return v24(direct((v47 ??= value(symbol("sizes"))))(v45), v7(v44, v46))}, v6f = made(v6, 3)   // call_sizes
const v7 = (v48, v49) => {if (v22(v23(v50(v49), "list")) !== false) {if (v23(v49, v48) !== false) {return list(list())} else {return list()}} else {return (true !== false ? ((() => {const v51 = v8(v49, list()); return v36((v23(v33(0, v51), v48) !== false ? list(v33(1, v51)) : list()), v31(v24(direct((v52 ??= value(symbol("calls"))))(v48), (v23(v33(0, v51), v48) !== false ? v33(1, v51) : v49))))})()) : undefined)}}, v7f = made(v7, 2)   // calls
const v8 = (v53, v54) => {if ((v23(v50(v53), "list") !== false ? v23(v55(v53), 2) : false) !== false) {return v8(v19(v53), v56(v33(1, v53), v54))} else {return list(v53, v54)}}, v8f = made(v8, 2)   // unwind
const v9 = (v57, v58) => {return v5(v55(v57), made((v59, v60) => {if (v61(v60, v55(v58)) !== false) {return v10(v33(v60, v58), v33(v59, v57))} else {return 0}}, 2))}, v9f = made(v9, 2)   // sizes
const v10 = (v62, v63) => {if (v23(v62, v33(0, v63)) !== false) {return 1} else {if (v11(v62, v63) !== false) {return 2} else {return 0}}}, v10f = made(v10, 2)   // compare
const v11 = (v64, v65) => {return v29(made((v66) => {return ((() => {const v67 = v23(v64, v33(0, v66)); if (v67 !== false) {return v67} else {return v11(v64, v66)}})())}, 1), v33(1, v65))}, v11f = made(v11, 2)   // part_of
const v12 = (v68, v69) => {return v22(v29(made((v70) => {return (v23(v13(v68, v70, v70), v70) !== false ? v22(v29(made((v71) => {return v23(v33(v71, v33(v71, v70)), 2)}, 1), v4(v68))) : false)}, 1), v15(v68, v69)))}, v12f = made(v12, 2)   // terminates
const v13 = (v72, v73, v74) => {return v5(v72, made((v75, v76) => {return v77(v24(made((v78) => {return v14(v33(v78, v33(v75, v73)), v33(v76, v33(v78, v74)))}, 1), v4(v72)))}, 2))}, v13f = made(v13, 3)   // after
const v14 = (v79, v80) => {if (((() => {const v81 = v23(v79, 0); if (v81 !== false) {return v81} else {return v23(v80, 0)}})()) !== false) {return 0} else {return v82(v79, v80)}}, v14f = made(v14, 2)   // through
const v15 = (v83, v84) => {const v85 = v16(v84, v31(v24(made((v86) => {return v24(direct(direct((v87 ??= value(symbol("after"))))(v83))(v86), v84)}, 1), v84))); if (v23(v55(v85), v55(v84)) !== false) {return v84} else {return v15(v83, v85)}}, v15f = made(v15, 2)   // combinations
const v16 = (v88, v89) => {if (v18(v89) !== false) {return v88} else {return v16((v29(direct((v90 ??= value(symbol("=="))))(v19(v89)), v88) !== false ? v88 : v36(v88, list(v19(v89)))), v38(v89))}}, v16f = made(v16, 2)   // add
const v18 = direct(primitive(symbol("null?")))
const v19 = direct(primitive(symbol("car")))
const v20 = (v91, v92) => {if (v18(v92) !== false) {return null} else {if (direct(v91)(v19(v92)) !== false) {return v56(v19(v92), v20(v91, v38(v92)))} else {if (true !== false) {return v20(v91, v38(v92))} else {return undefined}}}}, v20f = made(v20, 1)   // filter
const v22 = (v93) => {return v94(v93, false)}, v22f = made(v22, 1)   // not
const v23 = direct(primitive(symbol("equal?")))
const v24 = (v95, v96) => {if (v18(v96) !== false) {return null} else {return v56(direct(v95)(v19(v96)), v24(v95, v38(v96)))}}, v24f = made(v24, 1)   // map
let v25
let v28
const v29 = (v97, v98) => {if (v18(v98) !== false) {return false} else {return ((v99) => v99 !== false ? v99 : v29(v97, v38(v98)))(direct(v97)(v19(v98)))}}, v29f = made(v29, 1)   // any
const v31 = direct(value(symbol("concat")), 1)
let v32
const v33 = direct(value(symbol("at")), 2)
const v36 = (v100, v101) => {if (v18(v100) !== false) {return v101} else {return v56(v19(v100), v36(v38(v100), v101))}}, v36f = made(v36, 1)   // append
const v38 = direct(primitive(symbol("cdr")))
const v40 = direct(primitive(symbol("-")))
let v47
const v50 = direct(primitive(symbol("kind")))
let v52
const v55 = direct(value(symbol("length")), 1)
const v56 = direct(primitive(symbol("cons")))
const v61 = direct(primitive(symbol("<")))
const v77 = direct(value(symbol("largest")), 1)
const v82 = direct(value(symbol("larger")), 2)
let v87
let v90
const v94 = direct(primitive(symbol("eq?")))
return {"add": v16f, "combinations": v15f, "through": v14f, "after": v13f, "terminates": v12f, "part_of": v11f, "compare": v10f, "sizes": v9f, "unwind": v8f, "calls": v7f, "call_sizes": v6f, "table": v5f, "range": v4f, "those_of": v3f, "covers_by": v2f, "covers": v1f}

