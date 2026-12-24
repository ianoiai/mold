// fd42f61613d929cf093f1375578330a5fc80e818 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v21) => {return v22(false)}, v1f = made(v1, 1)   // variable_
const v2 = (v23) => {return v24(v25(v23), "environment")}, v2f = made(v2, 1)   // is_variable
const v3 = (v26) => {return (v24(v25(v26), "list") !== false ? v27(v28(v26)) : false)}, v3f = made(v3, 1)   // is_pair
const v4 = (v29) => {return v30(v31(v29))}, v4f = made(v4, 1)   // at1
const v5 = (v32, v33) => {const v34 = (v2(v33) !== false ? v6(v35(made((v36) => {return v24(v30(v36), v33)}, 1), v32)) : false); if (v34 !== false) {return v5(v32, v4(v34))} else {return v33}}, v5f = made(v5, 2)   // walk
const v6 = (v37) => {if (v28(v37) !== false) {return false} else {return v30(v37)}}, v6f = made(v6, 1)   // found
const v7 = (v38, v39, v40) => {const v41 = v5(v38, v40); return ((() => {const v42 = v24(v41, v39); if (v42 !== false) {return v42} else {return (v3(v41) !== false ? ((() => {const v43 = v7(v38, v39, v30(v41)); if (v43 !== false) {return v43} else {return v7(v38, v39, v31(v41))}})()) : false)}})())}, v7f = made(v7, 3)   // occurs
const v8 = (v44, v45, v46) => {return v9(v5(v46, v44), v5(v46, v45), v46)}, v8f = made(v8, 3)   // unify
const v9 = (v47, v48, v49) => {if (v24(v47, v48) !== false) {return list(v49)} else {if (v2(v47) !== false) {if (v7(v49, v47, v48) !== false) {return list()} else {return list(v50(list(v47, v48), v49))}} else {if (v2(v48) !== false) {return v9(v48, v47, v49)} else {if ((v3(v47) !== false ? v3(v48) : false) !== false) {return v12(v8(v30(v47), v30(v48), v49), direct(direct((v51 ??= value(symbol("unify"))))(v31(v47)))(v31(v48)))} else {return (true !== false ? list() : undefined)}}}}}, v9f = made(v9, 3)   // unified
const v10 = (v52, v53) => {return direct(direct((v51 ??= value(symbol("unify"))))(v52))(v53)}, v10f = made(v10, 2)   // ≐
const v11 = (v54, v55) => {if (v28(v54) !== false) {return v55} else {if (v24(v25(v54), "function") !== false) {return made((v56) => {return v11(v55, direct(v54)(0))}, 1)} else {return (true !== false ? v50(v30(v54), v11(v31(v54), v55)) : undefined)}}}, v11f = made(v11, 2)   // or_else
const v12 = (v57, v58) => {if (v28(v57) !== false) {return list()} else {if (v24(v25(v57), "function") !== false) {return made((v59) => {return v12(direct(v57)(0), v58)}, 1)} else {return (true !== false ? v11(direct(v58)(v30(v57)), v12(v31(v57), v58)) : undefined)}}}, v12f = made(v12, 2)   // then
const v13 = (v60, v61, v62) => {return v12(direct(v60)(v62), v61)}, v13f = made(v13, 3)   // both
const v14 = (v63, v64, v65) => {return v11(direct(v63)(v65), direct(v64)(v65))}, v14f = made(v14, 3)   // one_of
const v15 = (v66) => {return list(v66)}, v15f = made(v15, 1)   // yes
const v16 = (v67) => {return list()}, v16f = made(v16, 1)   // no
const v17 = (v68, v69) => {if (((() => {const v70 = v24(v68, 0); if (v70 !== false) {return v70} else {return v28(v69)}})()) !== false) {return list()} else {if (v24(v25(v69), "function") !== false) {return v17(v68, direct(v69)(0))} else {return (true !== false ? v50(v30(v69), v17(v71(v68, 1), v31(v69))) : undefined)}}}, v17f = made(v17, 2)   // take
const v18 = (v72, v73) => {return v19(v72, v5(v72, v73))}, v18f = made(v18, 2)   // filled
const v19 = (v74, v75) => {if (v3(v75) !== false) {return v50(v18(v74, v30(v75)), v18(v74, v31(v75)))} else {if (v2(v75) !== false) {return "_"} else {return (true !== false ? v75 : undefined)}}}, v19f = made(v19, 2)   // known
const v20 = (v76, v77) => {const v78 = v1(0); return v79(made((v80) => {return v18(v80, v78)}, 1), v17(v76, direct(direct(v77)(v78))(list())))}, v20f = made(v20, 2)   // solve
const v22 = direct(primitive(symbol("extend")))
const v24 = direct(primitive(symbol("equal?")))
const v25 = direct(primitive(symbol("kind")))
const v27 = (v81) => {return v82(v81, false)}, v27f = made(v27, 1)   // not
const v28 = direct(primitive(symbol("null?")))
const v30 = direct(primitive(symbol("car")))
const v31 = direct(primitive(symbol("cdr")))
const v35 = (v83, v84) => {if (v28(v84) !== false) {return null} else {if (direct(v83)(v30(v84)) !== false) {return v50(v30(v84), v35(v83, v31(v84)))} else {if (true !== false) {return v35(v83, v31(v84))} else {return undefined}}}}, v35f = made(v35, 1)   // filter
const v50 = direct(primitive(symbol("cons")))
let v51
const v71 = direct(primitive(symbol("-")))
const v79 = (v85, v86) => {if (v28(v86) !== false) {return null} else {return v50(direct(v85)(v30(v86)), v79(v85, v31(v86)))}}, v79f = made(v79, 1)   // map
const v82 = direct(primitive(symbol("eq?")))
return {"solve": v20f, "known": v19f, "filled": v18f, "take": v17f, "no": v16f, "yes": v15f, "one_of": v14f, "both": v13f, "then": v12f, "or_else": v11f, "≐": v10f, "unified": v9f, "unify": v8f, "occurs": v7f, "found": v6f, "walk": v5f, "at1": v4f, "is_pair": v3f, "is_variable": v2f, "variable_": v1f}

