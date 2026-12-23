// 4b909462722b020689e9a5ea4500052b7d16a088 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v8) => {return list(v9("%λ"), list(v9("%s")), list(v9("%λ"), list(v9("_")), list(v8, v9("%s"))))}, v1f = made(v1, 1)   // waiting
const v2 = (v10, v11) => {if (v12(v11) !== false) {return v13("yes")} else {return list(list(v13("both"), v14(v10, v15(v11))), v2(v10, v16(v11)))}}, v2f = made(v2, 2)   // all_of
const v3 = (v17) => {if (v12(v16(v17)) !== false) {return v15(v17)} else {return v3(v16(v17))}}, v3f = made(v3, 1)   // last
const v4 = (v18) => {if (v12(v16(v18)) !== false) {return list()} else {return v19(v15(v18), v4(v16(v18)))}}, v4f = made(v4, 1)   // but_last
const v5 = (v20, v21) => {const v22 = v26(v20); const v23 = v4(v21); v27(direct((v29 ??= value(symbol("variable"))))(v22), v23); const v24 = (v30, v31) => {return list(list(v9("%λ"), list(v30), v31), list(v13("variable_"), 0))}; const v25 = (v32, v33) => {if (v12(v32) !== false) {return v33} else {return v24(v15(v32), v25(v16(v32), v33))}}; return list(v1(v25(v23, v2(v22, v16(v3(v21))))), list())}, v5f = made(v5, 2)   // fresh_rule
const v6 = (v34, v35) => {return list(v1(v7(v34, v16(v15(v35)))), v16(v35))}, v6f = made(v6, 2)   // either_rule
const v7 = (v36, v37) => {if (v12(v37) !== false) {return v13("no")} else {return list(list(v13("one_of"), v2(v26(v36), v16(v15(v37)))), v7(v36, v16(v37)))}}, v7f = made(v7, 2)   // alternatives
const v9 = direct(primitive(symbol("string->symbol")))
const v12 = direct(primitive(symbol("null?")))
const v13 = direct(value(symbol("reference")), 1)
const v14 = direct(value(symbol("group")), 2)
const v15 = direct(primitive(symbol("car")))
const v16 = direct(primitive(symbol("cdr")))
const v19 = direct(primitive(symbol("cons")))
const v26 = direct(value(symbol("enter")), 1)
const v27 = (v38, v39) => {if (v12(v39) !== false) {return null} else {return v19(direct(v38)(v15(v39)), v27(v38, v16(v39)))}}, v27f = made(v27, 1)   // map
const v28 = direct(value(symbol("variable")), 2)
let v29
return {"alternatives": v7f, "either_rule": v6f, "fresh_rule": v5f, "but_last": v4f, "last": v3f, "all_of": v2f, "waiting": v1f}

