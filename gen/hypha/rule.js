// 6dde7ca81b66ab066b9c72b6239a27900f89b006 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v7, v8) => {const v9 = v11(v12("s"), v3(v8)); const v10 = v13(v7); v14(direct((v16 ??= value(symbol("variable"))))(v10), v9); return list(v4(v9, v5(v10, v17(v2(v8)))), list())}, v1f = made(v1, 2)   // rule
const v2 = (v18) => {if (v19(v17(v18)) !== false) {return v20(v18)} else {return v2(v17(v18))}}, v2f = made(v2, 1)   // last
const v3 = (v21) => {if (v19(v17(v21)) !== false) {return list()} else {return v11(v20(v21), v3(v17(v21)))}}, v3f = made(v3, 1)   // but_last
const v4 = (v22, v23) => {if (v19(v22) !== false) {return v23} else {return list(v12("%λ"), list(v20(v22)), v4(v17(v22), v23))}}, v4f = made(v4, 2)   // under
const v5 = (v24, v25) => {if (v19(v17(v25)) !== false) {return v26(v24, v20(v25))} else {return v6(v24, v20(v25), v17(v17(v20(v25))), v17(v25))}}, v5f = made(v5, 2)   // lines
const v6 = (v27, v28, v29, v30) => {const v31 = v20(v29); const v32 = (v19(v17(v29)) !== false ? "" : v36(v20(v17(v29)))); const v33 = v17(v17(v29)); const v34 = (v37) => {v14(direct((v16 ??= value(symbol("variable"))))(v27), v37); return v4(v37, v5(v27, v30))}; const v35 = (v39(v32, "⇒") !== false ? list(list(list(list(v12("infer"), v12("s")), v31), (v19(v17(v33)) !== false ? "" : v36(v20(v33)))), v34((v19(v17(v33)) !== false ? v33 : v17(v33)))) : (v39(v32, "⇐") !== false ? ((() => {const v40 = v26(v27, v28); return list(v34(list(v31)), v40)})()) : (v39(v32, "=") !== false ? ((() => {const v41 = v42(v27, v33); return list(v34(list(v31)), v41)})()) : (true !== false ? ((() => {const v43 = v26(v27, v28); return list(v34(list(v12("_"))), v43)})()) : undefined)))); return v35}, v6f = made(v6, 4)   // premise
const v11 = direct(primitive(symbol("cons")))
const v12 = direct(primitive(symbol("string->symbol")))
const v13 = direct(value(symbol("enter")), 1)
const v14 = (v44, v45) => {if (v19(v45) !== false) {return null} else {return v11(direct(v44)(v20(v45)), v14(v44, v17(v45)))}}, v14f = made(v14, 1)   // map
const v15 = direct(value(symbol("variable")), 2)
let v16
const v17 = direct(primitive(symbol("cdr")))
const v19 = direct(primitive(symbol("null?")))
const v20 = direct(primitive(symbol("car")))
const v26 = direct(value(symbol("group")), 2)
const v36 = direct(value(symbol("name")), 1)
const v39 = direct(primitive(symbol("equal?")))
const v42 = direct(value(symbol("expression")), 2)
return {"premise": v6f, "lines": v5f, "under": v4f, "but_last": v3f, "last": v2f, "rule": v1f}

