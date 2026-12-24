// 74ab466f514ade124f58fa1f2876957aa3961ffd digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v5, v6, v7, v8, v9, v10) => {if (v11(v5, v9, v10) !== false) {return v7} else {if ((v2(v9) !== false ? v2(v10) : false) !== false) {return v8} else {return (true !== false ? v12(v6, direct(direct((v14 ??= value(symbol("call"))))(v15("same_code")))(list(list((v16 ??= value(symbol("type"))), v5), list((v16 ??= value(symbol("type"))), v6), list(v6, v7), list(v6, v8), list(v5, v9), list(v5, v10)))) : undefined)}}}, v1f = made(v1, 6)   // same_code
const v2 = (v17) => {return (v18(v19(v17)) !== false ? v3(v20(1, v17)) : false)}, v2f = made(v2, 1)   // is_known
const v3 = (v21) => {return ((() => {const v22 = v23(v21); if (v22 !== false) {return v22} else {return (v18(v24(v21)) !== false ? v18(v25(made((v26) => {return v18(v3(v26))}, 1), v21)) : false)}})())}, v3f = made(v3, 1)   // all_known
const v4 = (v27, v28, v29) => {const v30 = v37(v27, "□", v38(v27, v28)); const v31 = v39(v27, v30, v29); const v32 = list("≡", v30, v30, v40(v27, v28), v40(v27, v31)); const v33 = (v41) => {return v42(v27, v43(v44(v27, list(v45(v41)))), v46(v47((v16 ??= value(symbol("type"))), v32, 0), list("U", v48(v30))))}; const v34 = v42(v27, v33("some"), v46(v49(list("path", v50(v28), v50(v31))), v32)); const v35 = v38(v27, v34); const v36 = v39(v27, v35, v33("none")); return v46(v51(v15("same_code"), list(v47((v16 ??= value(symbol("type"))), v30, 0), v47((v16 ??= value(symbol("type"))), v35, 0), v50(v34), v50(v36), v50(v28), v50(v31))), v35)}, v4f = made(v4, 3)   // same_rule
const v11 = direct(value(symbol("equal")), 3)
const v12 = direct(value(symbol("unquote")), 2)
const v13 = direct(value(symbol("call")), 3)
let v14
const v15 = direct(value(symbol("reference")), 1)
let v16
const v18 = (v52) => {return v53(v52, false)}, v18f = made(v18, 1)   // not
const v19 = direct(value(symbol("is_unknown")), 1)
const v20 = direct(value(symbol("at")), 2)
const v23 = direct(value(symbol("is_atom")), 1)
const v24 = direct(value(symbol("is_splice")), 1)
const v25 = (v54, v55) => {if (v56(v55) !== false) {return false} else {return ((v57) => v57 !== false ? v57 : v25(v54, v58(v55)))(direct(v54)(v43(v55)))}}, v25f = made(v25, 1)   // any
const v37 = direct(value(symbol("must_be")), 3)
const v38 = direct(value(symbol("type_of")), 2)
const v39 = direct(value(symbol("expect")), 3)
const v40 = direct(value(symbol("value")), 2)
const v42 = direct(value(symbol("application")), 3)
const v43 = direct(primitive(symbol("car")))
const v44 = direct(value(symbol("term")), 2)
const v45 = direct(primitive(symbol("string->symbol")))
const v46 = direct(value(symbol("typed")), 2)
const v47 = direct(value(symbol("quote")), 3)
const v48 = direct(value(symbol("level_of")), 1)
const v49 = direct(value(symbol("data")), 1)
const v50 = direct(value(symbol("code")), 1)
const v51 = direct(value(symbol("applied")), 2)
const v53 = direct(primitive(symbol("eq?")))
const v56 = direct(primitive(symbol("null?")))
const v58 = direct(primitive(symbol("cdr")))
return {"same_rule": v4f, "all_known": v3f, "is_known": v2f, "same_code": v1f}

