// b66991f290060df782bf30ac1d3a8fd72279948d digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v4, v5, v6, v7, v8, v9) => {if (v10(v4, v8, v9) !== false) {return v6} else {if ((v2(v8) !== false ? v2(v9) : false) !== false) {return v7} else {return (true !== false ? v11(v5, direct(direct((v13 ??= value(symbol("call"))))(v14("same_code")))(list(list((v15 ??= value(symbol("type"))), v4), list((v15 ??= value(symbol("type"))), v5), list(v5, v6), list(v5, v7), list(v4, v8), list(v4, v9)))) : undefined)}}}, v1f = made(v1, 6)   // same_code
const v2 = (v16) => {return (v17(v18(v16)) !== false ? v19(v20(1, v16)) : false)}, v2f = made(v2, 1)   // is_known
const v3 = (v21, v22, v23) => {const v24 = v31(v21, "□", v32(v21, v22)); const v25 = v33(v21, v24, v23); const v26 = list("≡", v24, v24, v34(v21, v22), v34(v21, v25)); const v27 = (v35) => {return v36(v21, v37(v38(v21, list(v39(v35)))), v40(v41((v15 ??= value(symbol("type"))), v26, 0), list("U", v42(v24))))}; const v28 = v36(v21, v27("some"), v40(v43(list("path", v44(v22), v44(v25))), v26)); const v29 = v32(v21, v28); const v30 = v33(v21, v29, v27("none")); return v40(v45(v14("same_code"), list(v41((v15 ??= value(symbol("type"))), v24, 0), v41((v15 ??= value(symbol("type"))), v29, 0), v44(v28), v44(v30), v44(v22), v44(v25))), v29)}, v3f = made(v3, 3)   // same_rule
const v10 = direct(value(symbol("equal")), 3)
const v11 = direct(value(symbol("unquote")), 2)
const v12 = direct(value(symbol("call")), 3)
let v13
const v14 = direct(value(symbol("reference")), 1)
let v15
const v17 = (v46) => {return v47(v46, false)}, v17f = made(v17, 1)   // not
const v18 = direct(value(symbol("is_unknown")), 1)
const v19 = direct(value(symbol("all_known")), 1)
const v20 = direct(value(symbol("at")), 2)
const v31 = direct(value(symbol("must_be")), 3)
const v32 = direct(value(symbol("type_of")), 2)
const v33 = direct(value(symbol("expect")), 3)
const v34 = direct(value(symbol("value")), 2)
const v36 = direct(value(symbol("application")), 3)
const v37 = direct(primitive(symbol("car")))
const v38 = direct(value(symbol("term")), 2)
const v39 = direct(primitive(symbol("string->symbol")))
const v40 = direct(value(symbol("typed")), 2)
const v41 = direct(value(symbol("quote")), 3)
const v42 = direct(value(symbol("level_of")), 1)
const v43 = direct(value(symbol("data")), 1)
const v44 = direct(value(symbol("code")), 1)
const v45 = direct(value(symbol("applied")), 2)
const v47 = direct(primitive(symbol("eq?")))
return {"same_rule": v3f, "is_known": v2f, "same_code": v1f}

