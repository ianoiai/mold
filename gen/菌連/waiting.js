// 5dfd19230ab306260bd2b1e06b87c38e27fc4ef0 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v14, v15, v16) => {return list(v14, v15, v16)}, v1f = made(v1, 3)   // pause
const v2 = (v17) => {return direct((v18 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v17)}, v2f = made(v2, 1)   // on
const v3 = (v19) => {return direct((v18 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v20 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v19))}, v3f = made(v3, 1)   // goal
const v4 = (v21) => {return direct((v18 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v20 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v20 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v21)))}, v4f = made(v4, 1)   // shown
const v5 = (v22) => {if (v23((v24 ??= value(symbol("pauses"))), v22) !== false) {return v25((v24 ??= value(symbol("pauses"))), v22)} else {return list()}}, v5f = made(v5, 1)   // waiting
const v6 = (v26) => {return v27(made((v28) => {return v29(v30(v4(v28)), "≐")}, 1), v5(v26))}, v6f = made(v6, 1)   // is_unsolved
const v7 = (v31, v32) => {const v33 = v34(v32); v35(v33, (v24 ??= value(symbol("pauses"))), v31); return v33}, v7f = made(v7, 2)   // with_waiting
const v8 = (v36, v37, v38, v39) => {return list(v7(v40(v1(v36, v37, v38), v5(v39)), v39))}, v8f = made(v8, 4)   // wait
const v9 = (v41, v42) => {const v43 = (v45) => {return v27(made((v46) => {return v29(v46, v41)}, 1), v2(v45))}; const v44 = v47(made(v43, 1), v5(v42)); if (v48(v44) !== false) {return list(v42)} else {return v10(made((v49) => {return v3(v49)}, 1), v44, v7(v47(made((v50) => {return v51(v43(v50))}, 1), v5(v42)), v42))}}, v9f = made(v9, 2)   // wake
const v10 = (v52, v53, v54) => {if (v48(v53) !== false) {return list(v54)} else {return v55(direct(direct(v52)(v30(v53)))(v54), direct(direct((v56 ??= value(symbol("each"))))(v52))(v57(v53)))}}, v10f = made(v10, 3)   // each
const v11 = (v58, v59) => {return ((() => {const v60 = v51(v29(v30(v4(v59)), "#")); if (v60 !== false) {return v60} else {return v51(v27(made((v61) => {return (v29(v62(v61), "symbol") !== false ? v51(v23(v61, v58)) : false)}, 1), v57(v4(v59))))}})())}, v11f = made(v11, 2)   // matters
const v12 = (v63, v64) => {const v65 = direct(v63)(v64); if (v48(v65) !== false) {return false} else {if (v13(v5(v30(v65)), v5(v64)) !== false) {return true} else {return "maybe"}}}, v12f = made(v12, 2)   // surely
const v13 = (v66, v67) => {if (((() => {const v68 = v48(v66); if (v68 !== false) {return v68} else {return v48(v67)}})()) !== false) {return (v48(v66) !== false ? v48(v67) : false)} else {return v13(v57(v66), v57(v67))}}, v13f = made(v13, 2)   // same_length
let v18
let v20
const v23 = direct(primitive(symbol("bound?")))
let v24
const v25 = direct(primitive(symbol("eval")))
const v27 = (v69, v70) => {if (v48(v70) !== false) {return false} else {return ((v71) => v71 !== false ? v71 : v27(v69, v57(v70)))(direct(v69)(v30(v70)))}}, v27f = made(v27, 1)   // any
const v29 = direct(primitive(symbol("equal?")))
const v30 = direct(primitive(symbol("car")))
const v34 = direct(primitive(symbol("extend")))
const v35 = direct(value(symbol("put")), 3)
const v40 = direct(primitive(symbol("cons")))
const v47 = (v72, v73) => {if (v48(v73) !== false) {return null} else {if (direct(v72)(v30(v73)) !== false) {return v40(v30(v73), v47(v72, v57(v73)))} else {if (true !== false) {return v47(v72, v57(v73))} else {return undefined}}}}, v47f = made(v47, 1)   // filter
const v48 = direct(primitive(symbol("null?")))
const v51 = (v74) => {return v75(v74, false)}, v51f = made(v51, 1)   // not
const v55 = direct(value(symbol("then")), 2)
let v56
const v57 = direct(primitive(symbol("cdr")))
const v62 = direct(primitive(symbol("kind")))
const v75 = direct(primitive(symbol("eq?")))
return {"same_length": v13f, "surely": v12f, "matters": v11f, "each": v10f, "wake": v9f, "wait": v8f, "with_waiting": v7f, "is_unsolved": v6f, "waiting": v5f, "shown": v4f, "goal": v3f, "on": v2f, "pause": v1f}

