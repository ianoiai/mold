// 1d76ae4a51e531a5f726a634155aef05b9343dbf digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v3, v4) => {return v5(v3, v4, "", made((v6) => {return v7(((() => {const v8 = v9(v4); return list(v10("irr"), v8)})()), list("÷", v6))}, 1))}, v1f = made(v1, 2)   // irr_rule
const v2 = (v11, v12, v13) => {const v14 = v19(1, v20(v11, "÷", v21(v11, v12))); const v15 = v20(v11, "Π", v21(v11, v13)); const v16 = v22(v11, list("Π", v14, v19(2, v15)), v13); const v17 = v23(v24("x")); const v18 = direct(v19(2, v15))(v25(v14, v17)); ((() => {const v26 = v27(v28(v18), "irrelevant", false); if (v26 !== false) {return v26} else {return v29(v11, v30("since is only for what is irrelevant itself, not ", v31(v18)))}})()); (v32(v17, v33((v34 ??= value(symbol("type"))), v18, 0)) !== false ? v29(v11, v30("since can't say which one ", v30(v31(v18), " is about"))) : false); return v7(v35(v10("since"), list(v33((v34 ??= value(symbol("type"))), v18, 0), v36(v12), v36(v16))), v18)}, v2f = made(v2, 3)   // since_rule
const v5 = direct(value(symbol("infer")), 4)
const v7 = direct(value(symbol("typed")), 2)
const v9 = direct(value(symbol("as_code")), 1)
const v10 = direct(value(symbol("reference")), 1)
const v19 = direct(value(symbol("at")), 2)
const v20 = direct(value(symbol("must_be")), 3)
const v21 = direct(value(symbol("type_of")), 2)
const v22 = direct(value(symbol("expect")), 3)
const v23 = direct(value(symbol("unique")), 1)
const v24 = direct(primitive(symbol("string->symbol")))
const v25 = direct(value(symbol("variable_of")), 2)
const v27 = direct(value(symbol("how")), 3)
const v28 = direct(value(symbol("tag")), 1)
const v29 = direct(value(symbol("complain")), 2)
const v30 = direct(primitive(symbol("string-append")))
const v31 = direct(value(symbol("type_text")), 1)
const v32 = direct(value(symbol("mentions")), 2)
const v33 = direct(value(symbol("quote")), 3)
let v34
const v35 = direct(value(symbol("applied")), 2)
const v36 = direct(value(symbol("code")), 1)
return {"since_rule": v2f, "irr_rule": v1f}

