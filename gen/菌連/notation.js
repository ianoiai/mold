// 7c1f1d51981f3bbf283492b188df95a99ac13f6c digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v10) => {return list(v11("%λ"), list(v11("%s")), list(v11("%λ"), list(v11("_")), list(v10, v11("%s"))))}, v1f = made(v1, 1)   // waiting
const v2 = (v12, v13) => {if (v14(v13) !== false) {return v15("yes")} else {return list(list(v15("both"), v16(v12, v17(v13))), v2(v12, v18(v13)))}}, v2f = made(v2, 2)   // all_of
const v3 = (v19) => {if (v14(v18(v19)) !== false) {return v17(v19)} else {return v3(v18(v19))}}, v3f = made(v3, 1)   // last
const v4 = (v20) => {if (v14(v18(v20)) !== false) {return list()} else {return v21(v17(v20), v4(v18(v20)))}}, v4f = made(v4, 1)   // but_last
const v5 = (v22, v23) => {return v7(made((v24) => {return list(v15("unknown_"), 0)}, 1), v22, v23)}, v5f = made(v5, 2)   // fresh_rule
const v6 = (v25, v26) => {return v7(made((v27) => {return list(v15("name_"), v28(v27))}, 1), v25, v26)}, v6f = made(v6, 2)   // new_rule
const v7 = (v29, v30, v31) => {const v32 = v36(v30); const v33 = v4(v31); v37(direct((v39 ??= value(symbol("variable"))))(v32), v33); const v34 = (v40, v41) => {return list(list(v11("%λ"), list(v40), v41), direct(v29)(v40))}; const v35 = (v42, v43) => {if (v14(v42) !== false) {return v43} else {return v34(v17(v42), v35(v18(v42), v43))}}; return list(v1(v35(v33, v2(v32, v18(v3(v31))))), list())}, v7f = made(v7, 3)   // making
const v8 = (v44, v45) => {return list(v1(v9(v44, v18(v17(v45)))), v18(v45))}, v8f = made(v8, 2)   // either_rule
const v9 = (v46, v47) => {if (v14(v47) !== false) {return v15("no")} else {return list(list(v15("one_of"), v2(v36(v46), v18(v17(v47)))), v9(v46, v18(v47)))}}, v9f = made(v9, 2)   // alternatives
const v11 = direct(primitive(symbol("string->symbol")))
const v14 = direct(primitive(symbol("null?")))
const v15 = direct(value(symbol("reference")), 1)
const v16 = direct(value(symbol("group")), 2)
const v17 = direct(primitive(symbol("car")))
const v18 = direct(primitive(symbol("cdr")))
const v21 = direct(primitive(symbol("cons")))
const v28 = direct(value(symbol("name")), 1)
const v36 = direct(value(symbol("enter")), 1)
const v37 = (v48, v49) => {if (v14(v49) !== false) {return null} else {return v21(direct(v48)(v17(v49)), v37(v48, v18(v49)))}}, v37f = made(v37, 1)   // map
const v38 = direct(value(symbol("variable")), 2)
let v39
return {"alternatives": v9f, "either_rule": v8f, "making": v7f, "new_rule": v6f, "fresh_rule": v5f, "but_last": v4f, "last": v3f, "all_of": v2f, "waiting": v1f}

