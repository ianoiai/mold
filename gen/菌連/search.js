// 5d7b3e19f3b38c8b139f0d13a85090455b5930dc digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v27, v28) => {const v29 = (v30(v31(v27), (v32 ??= value(symbol("forms")))) !== false ? v33(v31(v27), (v32 ??= value(symbol("forms")))) : v34(false)); v35(made((v36) => {return v37(v29, v31(v38(v36)), v38(v39(v36)))}, 1), v28); return v37((v32 ??= value(symbol("forms"))), v31(v27), v29)}, v1f = made(v1, 2)   // form
const v2 = (v40, v41, v42) => {const v43 = v33(v40, (v32 ??= value(symbol("forms")))); if (v30(v31(v41), v43) !== false) {return v33(v31(v41), v43)} else {return v42}}, v2f = made(v2, 3)   // ask
const v3 = (v44) => {return (v45(v46(v44), "list") !== false ? v47(v48(v44)) : false)}, v3f = made(v3, 1)   // is_pair
const v4 = (v49) => {return (v3(v49) !== false ? (v45(v46(v38(v49)), "symbol") !== false ? v30(v38(v49), (v32 ??= value(symbol("forms")))) : false) : false)}, v4f = made(v4, 1)   // is_form
const v5 = (v50) => {const v51 = v31(v52("?%", v53(v54(0)))); v37((v55 ??= value(symbol("all_unknown"))), v51, true); return v51}, v5f = made(v5, 1)   // unknown_
const v6 = (v56) => {return (v45(v46(v56), "symbol") !== false ? v30(v56, (v55 ??= value(symbol("all_unknown")))) : false)}, v6f = made(v6, 1)   // is_unknown
const v7 = (v57, v58) => {if (v6(v58) !== false) {if (v30(v58, v57) !== false) {return v7(v57, v33(v58, v57))} else {return v58}} else {if (v4(v58) !== false) {return direct(direct(v2(v38(v58), "walk", made((v59, v60) => {return v60}, 2)))(v57))(v58)} else {return (true !== false ? v58 : undefined)}}}, v7f = made(v7, 2)   // walk
const v8 = (v61, v62, v63) => {const v64 = v34(v63); v37(v64, v61, v62); return direct(direct(v2((v65 ??= value(symbol("unknowns"))), "known", made((v66, v67) => {return list(v67)}, 2)))(v61))(v64)}, v8f = made(v8, 3)   // bind
const v9 = (v68, v69, v70) => {return v10(v7(v70, v68), v7(v70, v69), v70)}, v9f = made(v9, 3)   // ≐
const v10 = (v71, v72, v73) => {if (v45(v71, v72) !== false) {return list(v73)} else {if (v6(v71) !== false) {return direct(v11(v71, v72, v12(v73, v71, v72)))(v73)} else {if (v6(v72) !== false) {return v10(v72, v71, v73)} else {if ((v4(v71) !== false ? v2(v38(v71), "solve", false) : false) !== false) {return direct(direct(direct(v2(v38(v71), "solve", false))(v71))(v72))(v73)} else {if ((v4(v72) !== false ? v2(v38(v72), "solve", false) : false) !== false) {return v10(v72, v71, v73)} else {if (v4(v71) !== false) {return direct(direct(direct(v2(v38(v71), "meet", made((v74, v75) => {return (v76 ??= value(symbol("no")))}, 2)))(v71))(v72))(v73)} else {if (v4(v72) !== false) {return v10(v72, v71, v73)} else {if ((v3(v71) !== false ? v3(v72) : false) !== false) {return v16(v9(v38(v71), v38(v72), v73), direct(direct((v77 ??= value(symbol("≐"))))(v39(v71)))(v39(v72)))} else {return (true !== false ? list() : undefined)}}}}}}}}}, v10f = made(v10, 3)   // meet
const v11 = (v78, v79, v80) => {if (v45(v80, true) !== false) {return (v76 ??= value(symbol("no")))} else {if (v45(v80, false) !== false) {return direct(direct((v81 ??= value(symbol("bind"))))(v78))(v79)} else {return (true !== false ? direct(direct(v2((v65 ??= value(symbol("unknowns"))), "cycle", made((v82, v83) => {return (v76 ??= value(symbol("no")))}, 2)))(v78))(v79) : undefined)}}}, v11f = made(v11, 3)   // become
const v12 = (v84, v85, v86) => {return v13(v84, v85, v7(v84, v86))}, v12f = made(v12, 3)   // occurs
const v13 = (v87, v88, v89) => {if (v4(v89) !== false) {return direct(direct(direct(v2(v38(v89), "occurs", made((v90, v91, v92) => {return v12(v90, v91, v39(v92))}, 3)))(v87))(v88))(v89)} else {if (v3(v89) !== false) {return v14(v12(v87, v88, v38(v89)), v12(v87, v88, v39(v89)))} else {return (true !== false ? v45(v89, v88) : undefined)}}}, v13f = made(v13, 3)   // occurs_in
const v14 = (v93, v94) => {if (v45(v94, true) !== false) {return v94} else {return ((() => {const v95 = v93; if (v95 !== false) {return v95} else {return v94}})())}}, v14f = made(v14, 2)   // worse
const v15 = (v96, v97) => {if (v48(v96) !== false) {return v97} else {if (v45(v46(v96), "function") !== false) {return made((v98) => {return v15(v97, direct(v96)(0))}, 1)} else {return (true !== false ? v99(v38(v96), v15(v39(v96), v97)) : undefined)}}}, v15f = made(v15, 2)   // or_else
const v16 = (v100, v101) => {if (v48(v100) !== false) {return list()} else {if (v45(v46(v100), "function") !== false) {return made((v102) => {return v16(direct(v100)(0), v101)}, 1)} else {return (true !== false ? v15(direct(v101)(v38(v100)), v16(v39(v100), v101)) : undefined)}}}, v16f = made(v16, 2)   // then
const v17 = (v103, v104, v105) => {return v16(direct(v103)(v105), v104)}, v17f = made(v17, 3)   // both
const v18 = (v106, v107, v108) => {return v15(direct(v106)(v108), direct(v107)(v108))}, v18f = made(v18, 3)   // one_of
const v19 = (v109) => {return list(v109)}, v19f = made(v19, 1)   // yes
const v20 = (v110) => {return list()}, v20f = made(v20, 1)   // no
const v21 = (v111, v112) => {if (((() => {const v113 = v45(v111, 0); if (v113 !== false) {return v113} else {return v48(v112)}})()) !== false) {return list()} else {if (v45(v46(v112), "function") !== false) {return v21(v111, direct(v112)(0))} else {return (true !== false ? v99(v38(v112), v21(v114(v111, 1), v39(v112))) : undefined)}}}, v21f = made(v21, 2)   // take
const v22 = (v115, v116) => {const v117 = v5(0); return v35(direct((v118 ??= value(symbol("answer"))))(v117), v21(v115, direct(direct(v116)(v117))(v34(false))))}, v22f = made(v22, 2)   // solve
const v23 = (v119, v120) => {const v121 = v34(false); v37(v121, v31("count"), 0); const v122 = v24(v121, v120, v119); const v123 = direct(direct(v2((v65 ??= value(symbol("unknowns"))), "conditions", made((v124, v125) => {return list()}, 2)))(v121))(v120); if (v48(v123) !== false) {return v122} else {return v126(list(v122, "if"), v123)}}, v23f = made(v23, 2)   // answer
const v24 = (v127, v128, v129) => {return v25(v127, v128, v7(v128, v129))}, v24f = made(v24, 3)   // filled
const v25 = (v130, v131, v132) => {if (v4(v132) !== false) {return direct(direct(v2(v38(v132), "filled", made((v133, v134) => {return v35(v133, v39(v134))}, 2)))(direct(direct((v135 ??= value(symbol("filled"))))(v130))(v131)))(v132)} else {if (v3(v132) !== false) {return v99(v24(v130, v131, v38(v132)), v24(v130, v131, v39(v132)))} else {if ((v45(v46(v132), "symbol") !== false ? v47(((() => {const v136 = v45(v137(v138(v132)), v138(v132)); if (v136 !== false) {return v136} else {return v45(v137(v138(v132)), "")}})())) : false) !== false) {return v26(v130, v132)} else {return (true !== false ? v132 : undefined)}}}}, v25f = made(v25, 3)   // filled_in
const v26 = (v139, v140) => {(v30(v140, v139) !== false ? false : ((() => {const v141 = v33(v31("count"), v139); v37(v139, v31("count"), v143(v141, 1)); return v37(v139, v140, v31(v52((v6(v140) !== false ? "_" : v137(v138(v140))), v53(v141))))})())); return v33(v140, v139)}, v26f = made(v26, 2)   // label
const v30 = direct(primitive(symbol("bound?")))
const v31 = direct(primitive(symbol("string->symbol")))
let v32
const v33 = direct(primitive(symbol("eval")))
const v34 = direct(primitive(symbol("extend")))
const v35 = (v144, v145) => {if (v48(v145) !== false) {return null} else {return v99(direct(v144)(v38(v145)), v35(v144, v39(v145)))}}, v35f = made(v35, 1)   // map
const v37 = direct(value(symbol("put")), 3)
const v38 = direct(primitive(symbol("car")))
const v39 = direct(primitive(symbol("cdr")))
const v45 = direct(primitive(symbol("equal?")))
const v46 = direct(primitive(symbol("kind")))
const v47 = (v146) => {return v147(v146, false)}, v47f = made(v47, 1)   // not
const v48 = direct(primitive(symbol("null?")))
const v52 = direct(primitive(symbol("string-append")))
const v53 = direct(primitive(symbol("show")))
const v54 = direct(value(symbol("fresh")), 1)
let v55
let v65
let v76
let v77
let v81
const v99 = direct(primitive(symbol("cons")))
const v114 = direct(primitive(symbol("-")))
let v118
const v126 = (v148, v149) => {if (v48(v148) !== false) {return v149} else {return v99(v38(v148), v126(v39(v148), v149))}}, v126f = made(v126, 1)   // append
let v135
const v137 = direct(value(symbol("stem")), 1)
const v138 = direct(value(symbol("name")), 1)
const v143 = direct(primitive(symbol("+")))
const v147 = direct(primitive(symbol("eq?")))
return {"label": v26f, "filled_in": v25f, "filled": v24f, "answer": v23f, "solve": v22f, "take": v21f, "no": v20f, "yes": v19f, "one_of": v18f, "both": v17f, "then": v16f, "or_else": v15f, "worse": v14f, "occurs_in": v13f, "occurs": v12f, "become": v11f, "meet": v10f, "≐": v9f, "bind": v8f, "walk": v7f, "is_unknown": v6f, "unknown_": v5f, "is_form": v4f, "is_pair": v3f, "ask": v2f, "form": v1f}

