// cc4ecfc6338b92033cb26087c198f3b7fd3877bc digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v15, v16) => {const v17 = v19(v20("s"), v3(v16)); const v18 = v21(v15); v22(direct((v24 ??= value(symbol("variable"))))(v18), v17); return list(v4(v17, v5(v18, v25(v17), v25(v2(v16)))), list())}, v1f = made(v1, 2)   // rule
const v2 = (v26) => {if (v27(v25(v26)) !== false) {return v28(v26)} else {return v2(v25(v26))}}, v2f = made(v2, 1)   // last
const v3 = (v29) => {if (v27(v25(v29)) !== false) {return list()} else {return v19(v28(v29), v3(v25(v29)))}}, v3f = made(v3, 1)   // but_last
const v4 = (v30, v31) => {if (v27(v30) !== false) {return v31} else {return list(v20("%λ"), list(v28(v30)), v4(v25(v30), v31))}}, v4f = made(v4, 2)   // under
const v5 = (v32, v33, v34) => {if (v27(v25(v34)) !== false) {return v7(v32, v33, v28(v34))} else {return v6(v32, v33, v28(v34), v25(v25(v28(v34))), v25(v34))}}, v5f = made(v5, 3)   // lines
const v6 = (v35, v36, v37, v38, v39) => {const v40 = v28(v38); const v41 = (v27(v25(v38)) !== false ? "" : v45(v28(v25(v38)))); const v42 = v25(v25(v38)); const v43 = (v46, v47) => {v22(direct((v24 ??= value(symbol("variable"))))(v35), v46); return v4(v46, v5(v35, v49(v47, v11(v46, v36)), v39))}; const v44 = (v50(v41, "⇒") !== false ? list(list(list(list(v20("infer"), v20("s")), v40), (v27(v25(v42)) !== false ? "" : v45(v28(v42)))), v43((v27(v25(v42)) !== false ? v42 : v25(v42)), list())) : (v50(v41, "⇐") !== false ? ((() => {const v51 = v12(v36, v52(v35, v42)); return list(v43(list(v40), list(v40)), list(list(list(v20("expect"), v20("s")), v51), v40))})()) : (v50(v41, "=") !== false ? ((() => {const v53 = v52(v35, v42); return list(v43(list(v40), list(v40)), v53)})()) : (true !== false ? ((() => {const v54 = v55(v35, v37); return list(v43(list(v20("_")), list()), v54)})()) : undefined)))); return v44}, v6f = made(v6, 5)   // premise
const v7 = (v56, v57, v58) => {const v59 = v25(v25(v58)); const v60 = v8(v59); if (v50(v10(v60), v10(v59)) !== false) {return v55(v56, v58)} else {return list(list(v20("typed"), v13(v57, v20("as_code"), v52(v56, v60))), v12(v57, v52(v56, v9(v19("⇒", v60), v59))))}}, v7f = made(v7, 3)   // conclusion
const v8 = (v61) => {if (((() => {const v62 = v27(v61); if (v62 !== false) {return v62} else {return v50(v45(v28(v61)), "⇒")}})()) !== false) {return list()} else {return v19(v28(v61), v8(v25(v61)))}}, v8f = made(v8, 1)   // until_arrow
const v9 = (v63, v64) => {if (v27(v63) !== false) {return v64} else {return v9(v25(v63), v25(v64))}}, v9f = made(v9, 2)   // after
const v10 = (v65) => {if (v27(v65) !== false) {return 0} else {return v66(1, v10(v25(v65)))}}, v10f = made(v10, 1)   // length
const v11 = (v67, v68) => {return v69(made((v70) => {return v71(v72(direct((v73 ??= value(symbol("=="))))(v70), v67))}, 1), v68)}, v11f = made(v11, 2)   // without
const v12 = (v74, v75) => {return v13(v74, list(v20("as_value"), v20("s")), v75)}, v12f = made(v12, 2)   // as_type
const v13 = (v76, v77, v78) => {if (v27(v76) !== false) {return v78} else {if (v14(v28(v76), v78) !== false) {return list(v4(list(v28(v76)), v13(v25(v76), v77, v78)), list(v77, v28(v76)))} else {return (true !== false ? v13(v25(v76), v77, v78) : undefined)}}}, v13f = made(v13, 3)   // meaning
const v14 = (v79, v80) => {return ((() => {const v81 = v50(v80, v79); if (v81 !== false) {return v81} else {return (v50(v82(v80), "list") !== false ? v72(direct((v83 ??= value(symbol("mentions"))))(v79), v80) : false)}})())}, v14f = made(v14, 2)   // mentions
const v19 = direct(primitive(symbol("cons")))
const v20 = direct(primitive(symbol("string->symbol")))
const v21 = direct(value(symbol("enter")), 1)
const v22 = (v84, v85) => {if (v27(v85) !== false) {return null} else {return v19(direct(v84)(v28(v85)), v22(v84, v25(v85)))}}, v22f = made(v22, 1)   // map
const v23 = direct(value(symbol("variable")), 2)
let v24
const v25 = direct(primitive(symbol("cdr")))
const v27 = direct(primitive(symbol("null?")))
const v28 = direct(primitive(symbol("car")))
const v45 = direct(value(symbol("name")), 1)
const v49 = (v86, v87) => {if (v27(v86) !== false) {return v87} else {return v19(v28(v86), v49(v25(v86), v87))}}, v49f = made(v49, 1)   // append
const v50 = direct(primitive(symbol("equal?")))
const v52 = direct(value(symbol("expression")), 2)
const v55 = direct(value(symbol("group")), 2)
const v66 = direct(primitive(symbol("+")))
const v69 = (v88, v89) => {if (v27(v89) !== false) {return null} else {if (direct(v88)(v28(v89)) !== false) {return v19(v28(v89), v69(v88, v25(v89)))} else {if (true !== false) {return v69(v88, v25(v89))} else {return undefined}}}}, v69f = made(v69, 1)   // filter
const v71 = (v90) => {return v91(v90, false)}, v71f = made(v71, 1)   // not
const v72 = (v92, v93) => {if (v27(v93) !== false) {return false} else {return ((v94) => v94 !== false ? v94 : v72(v92, v25(v93)))(direct(v92)(v28(v93)))}}, v72f = made(v72, 1)   // any
let v73
const v82 = direct(primitive(symbol("kind")))
let v83
const v91 = direct(primitive(symbol("eq?")))
return {"mentions": v14f, "meaning": v13f, "as_type": v12f, "without": v11f, "length": v10f, "after": v9f, "until_arrow": v8f, "conclusion": v7f, "premise": v6f, "lines": v5f, "under": v4f, "but_last": v3f, "last": v2f, "rule": v1f}

