// 75c1388e492ec5e4ab97676528dbd7b6dbea9185 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v9) => {return list(v10("%λ"), list(v10("%s")), list(v10("%λ"), list(v10("_")), list(v9, v10("%s"))))}, v1f = made(v1, 1)   // waiting
const v2 = (v11, v12) => {if (v13(v12) !== false) {return v14("yes")} else {return list(list(v14("both"), v15(v11, v16(v12))), v2(v11, v17(v12)))}}, v2f = made(v2, 2)   // all_of
const v3 = (v18) => {if (v13(v17(v18)) !== false) {return v16(v18)} else {return v3(v17(v18))}}, v3f = made(v3, 1)   // last
const v4 = (v19) => {if (v13(v17(v19)) !== false) {return list()} else {return v20(v16(v19), v4(v17(v19)))}}, v4f = made(v4, 1)   // but_last
const v5 = (v21, v22) => {return v6(made((v23) => {return list(v14("unknown_"), 0)}, 1), v21, v22)}, v5f = made(v5, 2)   // fresh_rule
const v6 = (v24, v25, v26) => {const v27 = v31(v25); const v28 = v4(v26); v32(direct((v34 ??= value(symbol("variable"))))(v27), v28); const v29 = (v35, v36) => {return list(list(v10("%λ"), list(v35), v36), direct(v24)(v35))}; const v30 = (v37, v38) => {if (v13(v37) !== false) {return v38} else {return v29(v16(v37), v30(v17(v37), v38))}}; return list(v1(v30(v28, v2(v27, v17(v3(v26))))), list())}, v6f = made(v6, 3)   // making
const v7 = (v39, v40) => {return list(v1(v8(v39, v17(v16(v40)))), v17(v40))}, v7f = made(v7, 2)   // either_rule
const v8 = (v41, v42) => {if (v13(v42) !== false) {return v14("no")} else {return list(list(v14("one_of"), v2(v31(v41), v17(v16(v42)))), v8(v41, v17(v42)))}}, v8f = made(v8, 2)   // alternatives
const v10 = direct(primitive(symbol("string->symbol")))
const v13 = direct(primitive(symbol("null?")))
const v14 = direct(value(symbol("reference")), 1)
const v15 = direct(value(symbol("group")), 2)
const v16 = direct(primitive(symbol("car")))
const v17 = direct(primitive(symbol("cdr")))
const v20 = direct(primitive(symbol("cons")))
const v31 = direct(value(symbol("enter")), 1)
const v32 = (v43, v44) => {if (v13(v44) !== false) {return null} else {return v20(direct(v43)(v16(v44)), v32(v43, v17(v44)))}}, v32f = made(v32, 1)   // map
const v33 = direct(value(symbol("variable")), 2)
let v34
return {"alternatives": v8f, "either_rule": v7f, "making": v6f, "fresh_rule": v5f, "but_last": v4f, "last": v3f, "all_of": v2f, "waiting": v1f}

