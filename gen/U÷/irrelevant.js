// 764a4e8bbbb0b540826cce557979759ae3f2e386 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
let v8; const v1 = (...a) => (v8 ??= direct(value(symbol("irrelevant_type")), 2))(...a)   // irrelevant_type
let v12; const v2 = (...a) => (v12 ??= direct(value(symbol("irr_rule")), 2))(...a)   // irr_rule
const v3 = (v13, v14, v15) => {const v16 = v21(1, v22(v13, "÷", v23(v13, v14))); const v17 = v22(v13, "Π", v23(v13, v15)); const v18 = v24(v13, list("Π", v16, v21(2, v17)), v15); const v19 = v25(v26("x")); const v20 = direct(v21(2, v17))(v27(v16, v19)); ((() => {const v28 = v29(v30(v20), "irrelevant", false); if (v28 !== false) {return v28} else {return v31(v13, v32("since is only for what is irrelevant itself, not ", v33(v20)))}})()); (v34(v19, v35((v36 ??= value(symbol("type"))), v20, 0)) !== false ? v31(v13, v32("since can't say which one ", v32(v33(v20), " is about"))) : false); return v37(v38(v39("since"), list(v35((v36 ??= value(symbol("type"))), v20, 0), v40(v14), v40(v18))), v20)}, v3f = made(v3, 3)   // since_rule
const v6 = direct(value(symbol("infer")), 4)
const v21 = direct(value(symbol("at")), 2)
const v22 = direct(value(symbol("must_be")), 3)
const v23 = direct(value(symbol("type_of")), 2)
const v24 = direct(value(symbol("expect")), 3)
const v25 = direct(value(symbol("unique")), 1)
const v26 = direct(primitive(symbol("string->symbol")))
const v27 = direct(value(symbol("variable_of")), 2)
const v29 = direct(value(symbol("how")), 3)
const v30 = direct(value(symbol("tag")), 1)
const v31 = direct(value(symbol("complain")), 2)
const v32 = direct(primitive(symbol("string-append")))
const v33 = direct(value(symbol("type_text")), 1)
const v34 = direct(value(symbol("mentions")), 2)
const v35 = direct(value(symbol("quote")), 3)
let v36
const v37 = direct(value(symbol("typed")), 2)
const v38 = direct(value(symbol("applied")), 2)
const v39 = direct(value(symbol("reference")), 1)
const v40 = direct(value(symbol("code")), 1)
return {"since_rule": v3f}

