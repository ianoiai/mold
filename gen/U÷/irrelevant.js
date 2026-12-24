// e4d11f8dbe070705c4fbb5212ffd667dff07391b digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v4, v5) => {return v6(v4, v5, "U", made((v7) => {return v8(((() => {const v9 = v10(v5); return v11(list("÷", v9))})()), list("U", v7))}, 1))}, v1f = made(v1, 2)   // irrelevant_type
const v2 = (v12, v13) => {return v6(v12, v13, "", made((v14) => {return v8(((() => {const v15 = v10(v13); return list(v16("irr"), v15)})()), list("÷", v14))}, 1))}, v2f = made(v2, 2)   // irr_rule
const v3 = (v17, v18, v19) => {const v20 = v25(1, v26(v17, "÷", v27(v17, v18))); const v21 = v26(v17, "Π", v27(v17, v19)); const v22 = v28(v17, list("Π", v20, v25(2, v21)), v19); const v23 = v29(v30("x")); const v24 = direct(v25(2, v21))(v31(v20, v23)); ((() => {const v32 = v33(v34(v24), "irrelevant", false); if (v32 !== false) {return v32} else {return v35(v17, v36("since is only for what is irrelevant itself, not ", v37(v24)))}})()); (v38(v23, v39((v40 ??= value(symbol("type"))), v24, 0)) !== false ? v35(v17, v36("since can't say which one ", v36(v37(v24), " is about"))) : false); return v8(v41(v16("since"), list(v39((v40 ??= value(symbol("type"))), v24, 0), v42(v18), v42(v22))), v24)}, v3f = made(v3, 3)   // since_rule
const v6 = direct(value(symbol("infer")), 4)
const v8 = direct(value(symbol("typed")), 2)
const v10 = direct(value(symbol("as_code")), 1)
const v11 = direct(value(symbol("data")), 1)
const v16 = direct(value(symbol("reference")), 1)
const v25 = direct(value(symbol("at")), 2)
const v26 = direct(value(symbol("must_be")), 3)
const v27 = direct(value(symbol("type_of")), 2)
const v28 = direct(value(symbol("expect")), 3)
const v29 = direct(value(symbol("unique")), 1)
const v30 = direct(primitive(symbol("string->symbol")))
const v31 = direct(value(symbol("variable_of")), 2)
const v33 = direct(value(symbol("how")), 3)
const v34 = direct(value(symbol("tag")), 1)
const v35 = direct(value(symbol("complain")), 2)
const v36 = direct(primitive(symbol("string-append")))
const v37 = direct(value(symbol("type_text")), 1)
const v38 = direct(value(symbol("mentions")), 2)
const v39 = direct(value(symbol("quote")), 3)
let v40
const v41 = direct(value(symbol("applied")), 2)
const v42 = direct(value(symbol("code")), 1)
return {"since_rule": v3f, "irr_rule": v2f, "irrelevant_type": v1f}

