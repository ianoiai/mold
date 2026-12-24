// a1e1ef9f70530aba1ff9a1afa69b40370ad1ecc7 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v3, v4) => {const v5 = v7(v3, v8(v8(v4))); const v6 = v9(v3); v10(v6, v11(v4)); return list(list(list(v12("%λ"), list(v11(v4)), v13(v6, v11(v2(v5)))), v11(v5)), v8(v2(v5)))}, v1f = made(v1, 2)   // let
const v2 = (v14) => {return v11(v8(v14))}, v2f = made(v2, 1)   // at1
const v7 = direct(value(symbol("fruit")), 2)
const v8 = direct(primitive(symbol("cdr")))
const v9 = direct(value(symbol("enter")), 1)
const v10 = direct(value(symbol("variable")), 2)
const v11 = direct(primitive(symbol("car")))
const v12 = direct(primitive(symbol("string->symbol")))
const v13 = direct(value(symbol("block")), 2)
return {"at1": v2f, "let": v1f}

