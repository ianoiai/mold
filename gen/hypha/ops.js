// 2d87b908a2100ec70f78f4c69b2ab53e804960de digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v14) => {return v15(v16(v14))}, v1f = made(v1, 1)   // op
const v2 = (v17, v18) => {return v19(made((v20) => {return v21(v1(v20), v18)}, 1), v17)}, v2f = made(v2, 2)   // about
const v3 = (v22, v23, v24) => {if (v25(v24) !== false) {return list()} else {if (v26(v27(v15(v24)), "~") !== false) {return v3(v22, v27(v15(v16(v24))), v16(v16(v24)))} else {if (v26(v22, v23) !== false) {return v28(v15(v24), v3(v22, v23, v16(v24)))} else {return (true !== false ? v3(v22, v23, v16(v24)) : undefined)}}}}, v3f = made(v3, 3)   // pick
const v4 = (v29, v30) => {return v3(v29, "", v16(v16(v30)))}, v4f = made(v4, 2)   // targets
const v5 = (v31) => {if (v25(v31) !== false) {return list()} else {return (true !== false ? v32(v15(v31), v5(v16(v31))) : undefined)}}, v5f = made(v5, 1)   // concat
const v6 = (v33) => {return v5(v34((v35 ??= value(symbol("edge"))), v33))}, v6f = made(v6, 1)   // edges
const v7 = (v36) => {const v37 = v34(made((v39) => {return list(v1(v36), v39)}, 1), v4("over", v36)); const v38 = v34(made((v40) => {return list(v40, v1(v36))}, 1), v4("under", v36)); return v32(v37, v38)}, v7f = made(v7, 1)   // edge
const v8 = (v41, v42) => {const v43 = v5(v34(direct((v45 ??= value(symbol("targets"))))("like"), v2(v41, v42))); const v44 = v19(made((v46) => {return v47(v21(v1(v46), v42))}, 1), v41); if (v25(v43) !== false) {return v42} else {return v8(v44, v15(v43))}}, v8f = made(v8, 2)   // rep
const v9 = (v48, v49, v50) => {const v51 = v19(made((v54) => {return v21(v15(v54), v49)}, 1), v48); const v52 = v19(made((v55) => {return v47(v21(v15(v55), v49))}, 1), v48); const v53 = (v56) => {if (v21(v56, v50) !== false) {return true} else {return v9(v52, v56, v50)}}; return v57(made((v58) => {return v53(v15(v16(v58)))}, 1), v51)}, v9f = made(v9, 3)   // over
const v10 = (v59, v60) => {const v61 = v2(v59, v60); if (v25(v61) !== false) {return "infixl"} else {return v15(v15(v61))}}, v10f = made(v10, 2)   // assoc
const v11 = (v62, v63, v64) => {const v65 = direct((v71 ??= value(symbol("rep"))))(v62); const v66 = v34(direct((v72 ??= value(symbol("map"))))(v65), v6(v62)); const v67 = v9(v66, direct(v65)(v64), direct(v65)(v63)); const v68 = v9(v66, direct(v65)(v63), direct(v65)(v64)); const v69 = v47(v26(v10(v62, v63), v10(v62, v64))); const v70 = ((v67 !== false ? v68 : false) !== false ? "precedence cycle between" : (v67 !== false ? "take" : (v68 !== false ? "stop" : (v47(v21(direct(v65)(v63), direct(v65)(v64))) !== false ? "no precedence between" : ((v69 !== false ? true : v26(v10(v62, v63), "infix")) !== false ? "no common associativity for" : (v26(v10(v62, v63), "infixr") !== false ? "take" : (true !== false ? "stop" : undefined))))))); return v70}, v11f = made(v11, 3)   // decide
const v12 = (v73, v74) => {if (v25(v2(v73, v74)) !== false) {return v75(v27(v74))} else {return true}}, v12f = made(v12, 2)   // infixed
const v13 = (v76, v77, v78) => {if (v47(v12(v76, v78)) !== false) {return "operand"} else {if (v47(v77) !== false) {return "take"} else {return (true !== false ? v11(v76, v77, v78) : undefined)}}}, v13f = made(v13, 3)   // rule
const v15 = direct(primitive(symbol("car")))
const v16 = direct(primitive(symbol("cdr")))
const v19 = (v79, v80) => {if (v25(v80) !== false) {return null} else {if (direct(v79)(v15(v80)) !== false) {return v28(v15(v80), v19(v79, v16(v80)))} else {if (true !== false) {return v19(v79, v16(v80))} else {return undefined}}}}, v19f = made(v19, 1)   // filter
const v21 = direct(value(symbol("same")), 2)
const v25 = direct(primitive(symbol("null?")))
const v26 = direct(primitive(symbol("equal?")))
const v27 = direct(value(symbol("name")), 1)
const v28 = direct(primitive(symbol("cons")))
const v32 = (v81, v82) => {if (v25(v81) !== false) {return v82} else {return v28(v15(v81), v32(v16(v81), v82))}}, v32f = made(v32, 1)   // append
const v34 = (v83, v84) => {if (v25(v84) !== false) {return null} else {return v28(direct(v83)(v15(v84)), v34(v83, v16(v84)))}}, v34f = made(v34, 1)   // map
let v35
let v45
const v47 = (v85) => {return v86(v85, false)}, v47f = made(v47, 1)   // not
const v57 = (v87, v88) => {if (v25(v88) !== false) {return false} else {return ((v89) => v89 !== false ? v89 : v57(v87, v16(v88)))(direct(v87)(v15(v88)))}}, v57f = made(v57, 1)   // any
let v71
let v72
const v75 = direct(value(symbol("symbolic")), 1)
const v86 = direct(primitive(symbol("eq?")))
return {"rule": v13f, "infixed": v12f, "decide": v11f, "assoc": v10f, "over": v9f, "rep": v8f, "edge": v7f, "edges": v6f, "concat": v5f, "targets": v4f, "pick": v3f, "about": v2f, "op": v1f}

