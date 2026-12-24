// ec1ae80e1ce922764299ff72f1223973d08f492a digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v12, v13) => {const v14 = v18(v12, v13); const v15 = (v19((v20 ??= value(symbol("scope"))), (v21 ??= value(symbol("running")))) !== false ? v19((v20 ??= value(symbol("scope"))), (v21 ??= value(symbol("running")))) : v22(v23(v12, "../hypha/prelude.hypha"))); v24((v21 ??= value(symbol("running"))), (v20 ??= value(symbol("scope"))), v15); v2(v15, v25(v26(v14))); const v16 = v27(v12, v26(v14)); const v17 = v28(v15, v25(v26(v14))); return list(v29((v30(v31(v16), "U") !== false ? v32(v33(v12, v26(v14))) : v3(v16, v17)), v29(" : ", v32(v16))), v34(1, v14))}, v1f = made(v1, 2)   // run_rule
const v2 = (v35, v36) => {if (v30(v37(v36), "list") !== false) {return v38(direct((v39 ??= value(symbol("load"))))(v35), v36)} else {if (((() => {const v40 = v41((v30(v37(v36), "symbol") !== false ? v42(v36, (v43 ??= value(symbol("program")))) : false)); if (v40 !== false) {return v40} else {return v44(v35, v36)}})()) !== false) {return v36} else {if (v42(v36, (v45 ??= value(symbol("reprs")))) !== false) {return v46(v35, v36, v19(v36, (v45 ??= value(symbol("reprs")))))} else {return (true !== false ? ((() => {v46(v35, v36, "itself"); v2(v35, v19(v36, (v43 ??= value(symbol("program"))))); return v28(v35, list(v49("%define"), v36, v19(v36, (v43 ??= value(symbol("program"))))))})()) : undefined)}}}}, v2f = made(v2, 2)   // load
const v3 = (v50, v51) => {if (v52(v31(v50), "irrelevant", false) !== false) {return v53(v54(v50, v51, 0))} else {if (v30(v37(v51), "function") !== false) {return "a function"} else {if (v30(v31(v51), "stuck") !== false) {return v53(direct(v34(1, v51))(0))} else {if (v30(v31(v51), "made") !== false) {return v29(v55(v56(v34(1, v51))), v4(v57(v26(v34(3, v51)), v34(2, v51))))} else {return (true !== false ? v58(v51) : undefined)}}}}}, v3f = made(v3, 2)   // written
const v4 = (v59) => {if (v60(v59) !== false) {return ""} else {return v29(" ", v29(v5(v34(0, v26(v59)), v34(1, v26(v59))), v4(v61(v59))))}}, v4f = made(v4, 1)   // words_of
const v5 = (v62, v63) => {if ((v30(v31(v63), "made") !== false ? v64(v26(v34(3, v63)), v65(v34(2, v63))) : false) !== false) {return v29("(", v29(v3(v62, v63), ")"))} else {return v3(v62, v63)}}, v5f = made(v5, 2)   // word
const v6 = (v66, v67) => {const v68 = v26(v67); const v69 = v25(v26(v74(v66, list(v68)))); const v70 = (v44(v66, v75(v68)) !== false ? v28(v66, v75(v68)) : list()); const v71 = v23(v66, "../hypha/prelude.hypha"); const v72 = (v76) => {return v28(v71, v77(v71, v61(v67)))}; v78(v71, v49("λ"), (v79 ??= value(symbol("host_lambda")))); (v80(made((v81) => {return v30(v34(0, v81), v69)}, 1), v82(v66)) !== false ? v83(v66, "repr is for what is defined at the top") : false); const v73 = (v44(v66, v84(v69)) !== false ? ((() => {v38(direct(direct((v86 ??= value(symbol("plain_constructor"))))(v66))(v71), v28(v66, v84(v69))); return v24((v45 ??= value(symbol("reprs"))), v87(v69), v72(0))})()) : (v60(v70) !== false ? v24((v45 ??= value(symbol("reprs"))), v69, v72(0)) : (true !== false ? ((() => {v7(v66, v34(3, v70)); return v24((v45 ??= value(symbol("reprs"))), v69, v9(v34(1, v70), v72(0)))})()) : undefined))); v24((v21 ??= value(symbol("running"))), (v20 ??= value(symbol("scope"))), false); return list(list(v49("%begin")), list())}, v6f = made(v6, 2)   // repr
const v7 = (v89, v90) => {return ((() => {const v91 = v42(v87(v90), (v45 ??= value(symbol("reprs")))); if (v91 !== false) {return v91} else {return v24((v45 ??= value(symbol("reprs"))), v87(v90), direct(direct((v92 ??= value(symbol("no_view"))))(v89))(v90))}})())}, v7f = made(v7, 2)   // needs_view
const v8 = (v93, v94, v95) => {if (v30(v31(v95), "made") !== false) {return v95} else {return v83(v93, v29("repr ", v29(v55(v56(v94)), v29(" is missing, to take ", v29(v58(v95), " apart")))))}}, v8f = made(v8, 3)   // no_view
const v9 = (v96, v97) => {if (v30(v96, 0) !== false) {return v97} else {return made((v98) => {return v9(v99(v96, 1), v97)}, 1)}}, v9f = made(v9, 2)   // ignoring
const v10 = (v100, v101, v102) => {const v103 = v49(v55(v56(v26(v102)))); return v78(v101, v103, direct((v105 ??= value(symbol("constant"))))(v106(v107(v28(v100, v26(v102)), v38(made((v108) => {return "type"}, 1), v109(v34(1, v28(v100, v75(v103)))))))))}, v10f = made(v10, 3)   // plain_constructor
const v11 = (v110, v111) => {const v112 = v22(v110); v38(direct((v115 ??= value(symbol("variable"))))(v112), v116(v26(v111))); const v113 = v18(v112, v61(v111)); return list(v117(v116(v26(v111)), v26(v113)), v34(1, v113))}, v11f = made(v11, 2)   // host_lambda
const v18 = direct(value(symbol("fruit")), 2)
const v19 = direct(primitive(symbol("eval")))
let v20
let v21
const v22 = direct(value(symbol("enter")), 1)
const v23 = direct(value(symbol("module")), 2)
const v24 = direct(value(symbol("put")), 3)
const v25 = direct(value(symbol("code")), 1)
const v26 = direct(primitive(symbol("car")))
const v27 = direct(value(symbol("type_of")), 2)
const v28 = direct(value(symbol("evaluate")), 2)
const v29 = direct(primitive(symbol("string-append")))
const v30 = direct(primitive(symbol("equal?")))
const v31 = direct(value(symbol("tag")), 1)
const v32 = direct(value(symbol("type_text")), 1)
const v33 = direct(value(symbol("value")), 2)
const v34 = direct(value(symbol("at")), 2)
const v37 = direct(primitive(symbol("kind")))
const v38 = (v118, v119) => {if (v60(v119) !== false) {return null} else {return v120(direct(v118)(v26(v119)), v38(v118, v61(v119)))}}, v38f = made(v38, 1)   // map
let v39
const v41 = (v121) => {return v122(v121, false)}, v41f = made(v41, 1)   // not
const v42 = direct(primitive(symbol("bound?")))
let v43
const v44 = direct(value(symbol("known")), 2)
let v45
const v46 = direct(value(symbol("assign")), 3)
const v49 = direct(primitive(symbol("string->symbol")))
const v52 = direct(value(symbol("how")), 3)
const v53 = direct(value(symbol("text")), 1)
const v54 = direct(value(symbol("quote")), 3)
const v55 = direct(value(symbol("stem")), 1)
const v56 = direct(value(symbol("name")), 1)
const v57 = direct(value(symbol("drop")), 2)
const v58 = direct(primitive(symbol("show")))
const v60 = direct(primitive(symbol("null?")))
const v61 = direct(primitive(symbol("cdr")))
const v64 = direct(primitive(symbol("<")))
const v65 = direct(value(symbol("length")), 1)
const v74 = direct(value(symbol("term")), 2)
const v75 = direct(value(symbol("facts_of")), 1)
const v77 = direct(value(symbol("expression")), 2)
const v78 = direct(value(symbol("declare")), 3)
let v79
const v80 = (v123, v124) => {if (v60(v124) !== false) {return false} else {return ((v125) => v125 !== false ? v125 : v80(v123, v61(v124)))(direct(v123)(v26(v124)))}}, v80f = made(v80, 1)   // any
const v82 = direct(value(symbol("locals")), 1)
const v83 = direct(value(symbol("complain")), 2)
const v84 = direct(value(symbol("siblings_of")), 1)
let v86
const v87 = direct(value(symbol("view_of")), 1)
let v92
const v99 = direct(primitive(symbol("-")))
const v104 = direct(value(symbol("constant")), 3)
let v105
const v106 = direct(value(symbol("as_constant")), 1)
const v107 = direct(value(symbol("give")), 2)
const v109 = direct(value(symbol("range")), 1)
const v114 = direct(value(symbol("variable")), 2)
let v115
const v116 = direct(value(symbol("words")), 1)
const v117 = direct(value(symbol("abstracted")), 2)
const v120 = direct(primitive(symbol("cons")))
const v122 = direct(primitive(symbol("eq?")))
return {"host_lambda": v11f, "plain_constructor": v10f, "ignoring": v9f, "no_view": v8f, "needs_view": v7f, "repr": v6f, "word": v5f, "words_of": v4f, "written": v3f, "load": v2f, "run_rule": v1f}

