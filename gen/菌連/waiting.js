// 3b89ea1683748a9be9464a1ef8a37850a2702ee7 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v13, v14, v15) => {return list(v13, v14, v15)}, v1f = made(v1, 3)   // pause
const v2 = (v16) => {return direct((v17 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v16)}, v2f = made(v2, 1)   // on
const v3 = (v18) => {return direct((v17 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v19 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v18))}, v3f = made(v3, 1)   // goal
const v4 = (v20) => {return direct((v17 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v19 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v19 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v20)))}, v4f = made(v4, 1)   // shown
const v5 = (v21) => {if (v22((v23 ??= value(symbol("pauses"))), v21) !== false) {return v24((v23 ??= value(symbol("pauses"))), v21)} else {return list()}}, v5f = made(v5, 1)   // waiting
const v6 = (v25, v26) => {const v27 = v28(v26); v29(v27, (v23 ??= value(symbol("pauses"))), v25); return v27}, v6f = made(v6, 2)   // with_waiting
const v7 = (v30, v31, v32, v33) => {return list(v6(v34(v1(v30, v31, v32), v5(v33)), v33))}, v7f = made(v7, 4)   // wait
const v8 = (v35, v36) => {const v37 = (v39) => {return v40(made((v41) => {return v42(v41, v35)}, 1), v2(v39))}; const v38 = v43(made(v37, 1), v5(v36)); if (v44(v38) !== false) {return list(v36)} else {return v9(made((v45) => {return v3(v45)}, 1), v38, v6(v43(made((v46) => {return v47(v37(v46))}, 1), v5(v36)), v36))}}, v8f = made(v8, 2)   // wake
const v9 = (v48, v49, v50) => {if (v44(v49) !== false) {return list(v50)} else {return v51(direct(direct(v48)(v52(v49)))(v50), direct(direct((v53 ??= value(symbol("each"))))(v48))(v54(v49)))}}, v9f = made(v9, 3)   // each
const v10 = (v55, v56) => {return ((() => {const v57 = v47(v42(v52(v4(v56)), "#")); if (v57 !== false) {return v57} else {return v47(v40(made((v58) => {return (v42(v59(v58), "symbol") !== false ? v47(v22(v58, v55)) : false)}, 1), v54(v4(v56))))}})())}, v10f = made(v10, 2)   // matters
const v11 = (v60, v61) => {const v62 = direct(v60)(v61); if (v44(v62) !== false) {return false} else {if (v12(v5(v52(v62)), v5(v61)) !== false) {return true} else {return "maybe"}}}, v11f = made(v11, 2)   // surely
const v12 = (v63, v64) => {if (((() => {const v65 = v44(v63); if (v65 !== false) {return v65} else {return v44(v64)}})()) !== false) {return (v44(v63) !== false ? v44(v64) : false)} else {return v12(v54(v63), v54(v64))}}, v12f = made(v12, 2)   // same_length
let v17
let v19
const v22 = direct(primitive(symbol("bound?")))
let v23
const v24 = direct(primitive(symbol("eval")))
const v28 = direct(primitive(symbol("extend")))
const v29 = direct(value(symbol("put")), 3)
const v34 = direct(primitive(symbol("cons")))
const v40 = (v66, v67) => {if (v44(v67) !== false) {return false} else {return ((v68) => v68 !== false ? v68 : v40(v66, v54(v67)))(direct(v66)(v52(v67)))}}, v40f = made(v40, 1)   // any
const v42 = direct(primitive(symbol("equal?")))
const v43 = (v69, v70) => {if (v44(v70) !== false) {return null} else {if (direct(v69)(v52(v70)) !== false) {return v34(v52(v70), v43(v69, v54(v70)))} else {if (true !== false) {return v43(v69, v54(v70))} else {return undefined}}}}, v43f = made(v43, 1)   // filter
const v44 = direct(primitive(symbol("null?")))
const v47 = (v71) => {return v72(v71, false)}, v47f = made(v47, 1)   // not
const v51 = direct(value(symbol("then")), 2)
const v52 = direct(primitive(symbol("car")))
let v53
const v54 = direct(primitive(symbol("cdr")))
const v59 = direct(primitive(symbol("kind")))
const v72 = direct(primitive(symbol("eq?")))
return {"same_length": v12f, "surely": v11f, "matters": v10f, "each": v9f, "wake": v8f, "wait": v7f, "with_waiting": v6f, "waiting": v5f, "shown": v4f, "goal": v3f, "on": v2f, "pause": v1f}

