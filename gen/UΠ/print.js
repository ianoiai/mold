// b6d20060b27a9045b829e4c203ee1dcebfa09b49 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v10) => {return v2(v11((v12 ??= value(symbol("type"))), v10, 0))}, v1f = made(v1, 1)   // type_text
const v2 = (v13) => {if (v14(0, v7(v13, 1)) !== false) {return v15(v16(v7(v13, 1), 1))} else {if (v17(v18(v13), "symbol") !== false) {return v19(v20(v13))} else {if (v21(v17(v18(v13), "list")) !== false) {return v15(v13)} else {if (v17(v20(v22(v13)), "%λ") !== false) {return v23("λ ", v23(v2(v22(v24(1, v13))), v23(" → ", v2(v24(2, v13)))))} else {if (v17(v20(v22(v13)), "%from") !== false) {return v2(v24(2, v13))} else {if (v17(v20(v22(v13)), "%list") !== false) {return v4(v25(v13))} else {if (v3(v13) !== false) {return v23(v8(1, v24(1, v22(v13))), v23(" ", v23(v2(v22(v22(v13))), v23(" ", v8(1, v24(1, v13))))))} else {return (true !== false ? v23(v8(1, v22(v13)), v23(" ", v8(0, v24(1, v13)))) : undefined)}}}}}}}}, v2f = made(v2, 1)   // text
const v3 = (v26) => {return (v17(v18(v22(v26)), "list") !== false ? (v17(v18(v22(v22(v26))), "symbol") !== false ? v27(v19(v20(v22(v22(v26))))) : false) : false)}, v3f = made(v3, 1)   // is_infix
const v4 = (v28) => {return direct(v29(v22(v28), "text", made((v30) => {return v23(v22(v30), (v31(v25(v30)) !== false ? "" : v23(" ", v15(v24(1, v30)))))}, 1)))(v28)}, v4f = made(v4, 1)   // data_text
const v5 = (v32, v33, v34) => {return v23((v6(v33, v34) !== false ? v23("(", v23(v2(v33), v23(" : ", v23(v2(v32), ")")))) : v8(1, v32)), v23(" → ", v2(v34)))}, v5f = made(v5, 3)   // product_text
const v6 = (v35, v36) => {return ((() => {const v37 = v17(v36, v35); if (v37 !== false) {return v37} else {return (v17(v18(v36), "list") !== false ? v38(direct((v39 ??= value(symbol("mentions"))))(v35), v36) : false)}})())}, v6f = made(v6, 2)   // mentions
const v7 = (v40, v41) => {if (v17(v18(v40), "list") !== false) {if (v17(v19(v20(v22(v40))), "suc") !== false) {return v7(v24(1, v40), v42(v41, 1))} else {return 0}} else {if ((v17(v18(v40), "symbol") !== false ? v17(v19(v20(v40)), "zero") : false) !== false) {return v41} else {return (true !== false ? 0 : undefined)}}}, v7f = made(v7, 2)   // numeral
const v8 = (v43, v44) => {if (v14(v43, v9(v44)) !== false) {return v23("(", v23(v2(v44), ")"))} else {return v2(v44)}}, v8f = made(v8, 2)   // inside
const v9 = (v45) => {if (((() => {const v46 = v14(0, v7(v45, 1)); if (v46 !== false) {return v46} else {return ((() => {const v47 = v21(v17(v18(v45), "list")); if (v47 !== false) {return v47} else {return v17(v20(v22(v45)), "%from")}})())}})()) !== false) {return 0} else {if (v17(v20(v22(v45)), "%list") !== false) {if (v31(v25(v25(v45))) !== false) {return 0} else {return v29(v24(1, v45), "grade", 1)}} else {if (((() => {const v48 = v17(v20(v22(v45)), "%λ"); if (v48 !== false) {return v48} else {return v3(v45)}})()) !== false) {return 2} else {return (true !== false ? 1 : undefined)}}}}, v9f = made(v9, 1)   // grade
const v11 = direct(value(symbol("quote")), 3)
let v12
const v14 = direct(primitive(symbol("<")))
const v15 = direct(primitive(symbol("show")))
const v16 = direct(primitive(symbol("-")))
const v17 = direct(primitive(symbol("equal?")))
const v18 = direct(primitive(symbol("kind")))
const v19 = direct(value(symbol("stem")), 1)
const v20 = direct(value(symbol("name")), 1)
const v21 = (v49) => {return v50(v49, false)}, v21f = made(v21, 1)   // not
const v22 = direct(primitive(symbol("car")))
const v23 = direct(primitive(symbol("string-append")))
const v24 = direct(value(symbol("at")), 2)
const v25 = direct(primitive(symbol("cdr")))
const v27 = direct(value(symbol("symbolic")), 1)
const v29 = direct(value(symbol("how")), 3)
const v31 = direct(primitive(symbol("null?")))
const v38 = (v51, v52) => {if (v31(v52) !== false) {return false} else {return ((v53) => v53 !== false ? v53 : v38(v51, v25(v52)))(direct(v51)(v22(v52)))}}, v38f = made(v38, 1)   // any
let v39
const v42 = direct(primitive(symbol("+")))
const v50 = direct(primitive(symbol("eq?")))
return {"grade": v9f, "inside": v8f, "numeral": v7f, "mentions": v6f, "product_text": v5f, "data_text": v4f, "is_infix": v3f, "text": v2f, "type_text": v1f}

