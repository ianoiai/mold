// 167706ab2eae49b880109f58285997eb8b5556cd digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v7, v8, v9) => {if (v3(v7) !== false) {return v2(v10(v8), v11(v4(v7), (v12 ??= value(symbol("formers")))), v9)} else {return v9}}, v1f = made(v1, 3)   // how
const v2 = (v13, v14, v15) => {if (v16(v13, v14) !== false) {return v11(v13, v14)} else {return v15}}, v2f = made(v2, 3)   // looked_up
const v3 = (v17) => {return v16(v4(v17), (v12 ??= value(symbol("formers"))))}, v3f = made(v3, 1)   // is_former
const v4 = (v18) => {if (v19(v20(v18), "string") !== false) {return v10(v18)} else {return v18}}, v4f = made(v4, 1)   // named
const v5 = (v21, v22, v23) => {return v24(direct(direct((v25 ??= value(symbol("say"))))(v22))(v23), v21)}, v5f = made(v5, 3)   // says
const v6 = (v26, v27, v28) => {const v29 = (v3(v28) !== false ? v11(v4(v28), (v12 ??= value(symbol("formers")))) : v30(false)); v31(v29, v10(v26), v27); return v31((v12 ??= value(symbol("formers"))), v4(v28), v29)}, v6f = made(v6, 3)   // say
const v10 = direct(primitive(symbol("string->symbol")))
const v11 = direct(primitive(symbol("eval")))
let v12
const v16 = direct(primitive(symbol("bound?")))
const v19 = direct(primitive(symbol("equal?")))
const v20 = direct(primitive(symbol("kind")))
const v24 = (v32, v33) => {if (v34(v33) !== false) {return null} else {return v35(direct(v32)(v36(v33)), v24(v32, v37(v33)))}}, v24f = made(v24, 1)   // map
let v25
const v30 = direct(primitive(symbol("extend")))
const v31 = direct(value(symbol("put")), 3)
const v34 = direct(primitive(symbol("null?")))
const v35 = direct(primitive(symbol("cons")))
const v36 = direct(primitive(symbol("car")))
const v37 = direct(primitive(symbol("cdr")))
return {"say": v6f, "says": v5f, "named": v4f, "is_former": v3f, "looked_up": v2f, "how": v1f}

