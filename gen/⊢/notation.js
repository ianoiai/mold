// 231d4afd7a6b7cc4408f66fea39257151e2658bf digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v5, v6) => {return list(v7(v8("%begin"), v9(direct(direct((v10 ??= value(symbol("answer_rule"))))(v5))(v7(v8("%list"), v4(v6))), v11(v3(v6)))), list())}, v1f = made(v1, 2)   // form_rule
const v2 = (v12, v13, v14) => {const v15 = v11(v11(v14)); const v16 = v8("%answer"); const v17 = direct((v20 ??= value(symbol("append"))))(list(v21(v14), v21(v11(v14)))); const v18 = v22(v12, list(v8("block"), direct(v17)(v7(v8("def"), v7(v16, v11(v15)))), direct(v17)(list(v16)))); return list(list(list(v23("says"), v13), v24(v21(v15))), v18)}, v2f = made(v2, 3)   // answer_rule
const v3 = (v25) => {if (v26(v11(v25)) !== false) {return v21(v25)} else {return v3(v11(v25))}}, v3f = made(v3, 1)   // last
const v4 = (v27) => {if (v26(v11(v27)) !== false) {return list()} else {return v7(v21(v27), v4(v11(v27)))}}, v4f = made(v4, 1)   // but_last
const v7 = direct(primitive(symbol("cons")))
const v8 = direct(primitive(symbol("string->symbol")))
const v9 = (v28, v29) => {if (v26(v29) !== false) {return null} else {return v7(direct(v28)(v21(v29)), v9(v28, v11(v29)))}}, v9f = made(v9, 1)   // map
let v10
const v11 = direct(primitive(symbol("cdr")))
const v19 = (v30, v31) => {if (v26(v30) !== false) {return v31} else {return v7(v21(v30), v19(v11(v30), v31))}}, v19f = made(v19, 1)   // append
let v20
const v21 = direct(primitive(symbol("car")))
const v22 = direct(value(symbol("block")), 2)
const v23 = direct(value(symbol("reference")), 1)
const v24 = direct(value(symbol("name")), 1)
const v26 = direct(primitive(symbol("null?")))
return {"but_last": v4f, "last": v3f, "answer_rule": v2f, "form_rule": v1f}

