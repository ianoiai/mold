// eb9e836506e942025ab0189a0c87768c98e63914 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v4, v5, v6, v7, v8, v9) => {if (v10(v4, v8, v9) !== false) {return v6} else {if ((v2(v8) !== false ? v2(v9) : false) !== false) {return v7} else {return (true !== false ? v11(v5, direct(direct((v13 ??= value(symbol("call"))))(v14("same_code")))(list(v15((v16 ??= value(symbol("type"))), v4), v15((v16 ??= value(symbol("type"))), v5), v15(v5, v6), v15(v5, v7), v15(v4, v8), v15(v4, v9)))) : undefined)}}}, v1f = made(v1, 6)   // same_code
const v2 = (v17) => {return (v18(v19(v17)) !== false ? v20(v21(v17)) : false)}, v2f = made(v2, 1)   // is_known
const v3 = (v22, v23, v24) => {const v25 = v32(v22, "□", v33(v22, v23)); const v26 = v34(v22, v25, v24); const v27 = list("≡", v25, v25, v35(v22, v23), v35(v22, v26)); const v28 = (v36) => {return v37(v22, v38(v39(v22, list(v40(v36)))), v41(v42((v16 ??= value(symbol("type"))), v27, 0), list("U", v43(v25))))}; const v29 = v37(v22, v28("some"), v41(v44(list("path", v45(v23), v45(v26))), v27)); const v30 = v33(v22, v29); const v31 = v34(v22, v30, v28("none")); return v41(v46(v14("same_code"), list(v42((v16 ??= value(symbol("type"))), v25, 0), v42((v16 ??= value(symbol("type"))), v30, 0), v45(v29), v45(v31), v45(v23), v45(v26))), v30)}, v3f = made(v3, 3)   // same_rule
const v10 = direct(value(symbol("equal")), 3)
const v11 = direct(value(symbol("unquote")), 2)
const v12 = direct(value(symbol("call")), 3)
let v13
const v14 = direct(value(symbol("reference")), 1)
const v15 = direct(value(symbol("argument")), 2)
let v16
const v18 = (v47) => {return v48(v47, false)}, v18f = made(v18, 1)   // not
const v19 = direct(value(symbol("is_unknown")), 1)
const v20 = direct(value(symbol("all_known")), 1)
const v21 = direct(value(symbol("contents")), 1)
const v32 = direct(value(symbol("must_be")), 3)
const v33 = direct(value(symbol("type_of")), 2)
const v34 = direct(value(symbol("expect")), 3)
const v35 = direct(value(symbol("value")), 2)
const v37 = direct(value(symbol("application")), 3)
const v38 = direct(value(symbol("result")), 1)
const v39 = direct(value(symbol("term")), 2)
const v40 = direct(primitive(symbol("string->symbol")))
const v41 = direct(value(symbol("typed")), 2)
const v42 = direct(value(symbol("quote")), 3)
const v43 = direct(value(symbol("level_of")), 1)
const v44 = direct(value(symbol("data")), 1)
const v45 = direct(value(symbol("code")), 1)
const v46 = direct(value(symbol("applied")), 2)
const v48 = direct(primitive(symbol("eq?")))
return {"same_rule": v3f, "is_known": v2f, "same_code": v1f}

