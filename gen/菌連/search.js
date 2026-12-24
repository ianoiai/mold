// 518829fb6d898240632fcb184d5c59672bd380c5 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v25) => {return (v26(v27(v25), "list") !== false ? v28(v29(v25)) : false)}, v1f = made(v1, 1)   // is_pair
const v2 = (v30) => {return (v1(v30) !== false ? (v26(v27(v31(v30)), "symbol") !== false ? v32(v31(v30)) : false) : false)}, v2f = made(v2, 1)   // is_form
const v3 = (v33) => {const v34 = v35(v36("?%", v37(v38(0)))); v39((v40 ??= value(symbol("all_unknown"))), v34, true); return v34}, v3f = made(v3, 1)   // unknown_
const v4 = (v41) => {return (v26(v27(v41), "symbol") !== false ? v42(v41, (v40 ??= value(symbol("all_unknown")))) : false)}, v4f = made(v4, 1)   // is_unknown
const v5 = (v43, v44) => {if (v4(v44) !== false) {if (v42(v44, v43) !== false) {return v5(v43, v45(v44, v43))} else {return v44}} else {if (v2(v44) !== false) {return direct(direct(v46(v31(v44), "walk", made((v47, v48) => {return v48}, 2)))(v43))(v44)} else {return (true !== false ? v44 : undefined)}}}, v5f = made(v5, 2)   // walk
const v6 = (v49, v50, v51) => {const v52 = v53(v51); v39(v52, v49, v50); return direct(direct(v46((v54 ??= value(symbol("unknowns"))), "known", made((v55, v56) => {return list(v56)}, 2)))(v49))(v52)}, v6f = made(v6, 3)   // bind
const v7 = (v57, v58, v59) => {return v8(v5(v59, v57), v5(v59, v58), v59)}, v7f = made(v7, 3)   // ≐
const v8 = (v60, v61, v62) => {if (v26(v60, v61) !== false) {return list(v62)} else {if (v4(v60) !== false) {return direct(v9(v60, v61, v10(v62, v60, v61)))(v62)} else {if (v4(v61) !== false) {return v8(v61, v60, v62)} else {if ((v2(v60) !== false ? v46(v31(v60), "solve", false) : false) !== false) {return direct(direct(direct(v46(v31(v60), "solve", false))(v60))(v61))(v62)} else {if ((v2(v61) !== false ? v46(v31(v61), "solve", false) : false) !== false) {return v8(v61, v60, v62)} else {if (v2(v60) !== false) {return direct(direct(direct(v46(v31(v60), "meet", made((v63, v64) => {return (v65 ??= value(symbol("no")))}, 2)))(v60))(v61))(v62)} else {if (v2(v61) !== false) {return v8(v61, v60, v62)} else {if ((v1(v60) !== false ? v1(v61) : false) !== false) {return v14(v7(v31(v60), v31(v61), v62), direct(direct((v66 ??= value(symbol("≐"))))(v67(v60)))(v67(v61)))} else {return (true !== false ? list() : undefined)}}}}}}}}}, v8f = made(v8, 3)   // meet
const v9 = (v68, v69, v70) => {if (v26(v70, true) !== false) {return (v65 ??= value(symbol("no")))} else {if (v26(v70, false) !== false) {return direct(direct((v71 ??= value(symbol("bind"))))(v68))(v69)} else {return (true !== false ? direct(direct(v46((v54 ??= value(symbol("unknowns"))), "cycle", made((v72, v73) => {return (v65 ??= value(symbol("no")))}, 2)))(v68))(v69) : undefined)}}}, v9f = made(v9, 3)   // become
const v10 = (v74, v75, v76) => {return v11(v74, v75, v5(v74, v76))}, v10f = made(v10, 3)   // occurs
const v11 = (v77, v78, v79) => {if (v2(v79) !== false) {return direct(direct(direct(v46(v31(v79), "occurs", made((v80, v81, v82) => {return v10(v80, v81, v67(v82))}, 3)))(v77))(v78))(v79)} else {if (v1(v79) !== false) {return v12(v10(v77, v78, v31(v79)), v10(v77, v78, v67(v79)))} else {return (true !== false ? v26(v79, v78) : undefined)}}}, v11f = made(v11, 3)   // occurs_in
const v12 = (v83, v84) => {if (v26(v84, true) !== false) {return v84} else {return ((() => {const v85 = v83; if (v85 !== false) {return v85} else {return v84}})())}}, v12f = made(v12, 2)   // worse
const v13 = (v86, v87) => {if (v29(v86) !== false) {return v87} else {if (v26(v27(v86), "function") !== false) {return made((v88) => {return v13(v87, direct(v86)(0))}, 1)} else {return (true !== false ? v89(v31(v86), v13(v67(v86), v87)) : undefined)}}}, v13f = made(v13, 2)   // or_else
const v14 = (v90, v91) => {if (v29(v90) !== false) {return list()} else {if (v26(v27(v90), "function") !== false) {return made((v92) => {return v14(direct(v90)(0), v91)}, 1)} else {return (true !== false ? v13(direct(v91)(v31(v90)), v14(v67(v90), v91)) : undefined)}}}, v14f = made(v14, 2)   // then
const v15 = (v93, v94, v95) => {return v14(direct(v93)(v95), v94)}, v15f = made(v15, 3)   // both
const v16 = (v96, v97, v98) => {return v13(direct(v96)(v98), direct(v97)(v98))}, v16f = made(v16, 3)   // one_of
const v17 = (v99) => {return list(v99)}, v17f = made(v17, 1)   // yes
const v18 = (v100) => {return list()}, v18f = made(v18, 1)   // no
const v19 = (v101, v102) => {if (((() => {const v103 = v26(v101, 0); if (v103 !== false) {return v103} else {return v29(v102)}})()) !== false) {return list()} else {if (v26(v27(v102), "function") !== false) {return v19(v101, direct(v102)(0))} else {return (true !== false ? v89(v31(v102), v19(v104(v101, 1), v67(v102))) : undefined)}}}, v19f = made(v19, 2)   // take
const v20 = (v105, v106) => {const v107 = v3(0); return v108(direct((v109 ??= value(symbol("answer"))))(v107), v19(v105, direct(direct(v106)(v107))(v53(false))))}, v20f = made(v20, 2)   // solve
const v21 = (v110, v111) => {const v112 = v53(false); v39(v112, v35("count"), 0); const v113 = v22(v112, v111, v110); const v114 = direct(direct(v46((v54 ??= value(symbol("unknowns"))), "conditions", made((v115, v116) => {return list()}, 2)))(v112))(v111); if (v29(v114) !== false) {return v113} else {return v117(list(v113, "if"), v114)}}, v21f = made(v21, 2)   // answer
const v22 = (v118, v119, v120) => {return v23(v118, v119, v5(v119, v120))}, v22f = made(v22, 3)   // filled
const v23 = (v121, v122, v123) => {if (v2(v123) !== false) {return direct(direct(v46(v31(v123), "filled", made((v124, v125) => {return v108(v124, v67(v125))}, 2)))(direct(direct((v126 ??= value(symbol("filled"))))(v121))(v122)))(v123)} else {if (v1(v123) !== false) {return v89(v22(v121, v122, v31(v123)), v22(v121, v122, v67(v123)))} else {if ((v26(v27(v123), "symbol") !== false ? (v42(v35("count"), v121) !== false ? v28(((() => {const v127 = v26(v128(v129(v123)), v129(v123)); if (v127 !== false) {return v127} else {return v26(v128(v129(v123)), "")}})())) : false) : false) !== false) {return v24(v121, v123)} else {return (true !== false ? v123 : undefined)}}}}, v23f = made(v23, 3)   // filled_in
const v24 = (v130, v131) => {(v42(v131, v130) !== false ? false : ((() => {const v132 = v45(v35("count"), v130); v39(v130, v35("count"), v134(v132, 1)); return v39(v130, v131, v35(v36((v4(v131) !== false ? "_" : v128(v129(v131))), v37(v132))))})())); return v45(v131, v130)}, v24f = made(v24, 2)   // label
const v26 = direct(primitive(symbol("equal?")))
const v27 = direct(primitive(symbol("kind")))
const v28 = (v135) => {return v136(v135, false)}, v28f = made(v28, 1)   // not
const v29 = direct(primitive(symbol("null?")))
const v31 = direct(primitive(symbol("car")))
const v32 = direct(value(symbol("is_former")), 1)
const v35 = direct(primitive(symbol("string->symbol")))
const v36 = direct(primitive(symbol("string-append")))
const v37 = direct(primitive(symbol("show")))
const v38 = direct(value(symbol("fresh")), 1)
const v39 = direct(value(symbol("put")), 3)
let v40
const v42 = direct(primitive(symbol("bound?")))
const v45 = direct(primitive(symbol("eval")))
const v46 = direct(value(symbol("how")), 3)
const v53 = direct(primitive(symbol("extend")))
let v54
let v65
let v66
const v67 = direct(primitive(symbol("cdr")))
let v71
const v89 = direct(primitive(symbol("cons")))
const v104 = direct(primitive(symbol("-")))
const v108 = (v137, v138) => {if (v29(v138) !== false) {return null} else {return v89(direct(v137)(v31(v138)), v108(v137, v67(v138)))}}, v108f = made(v108, 1)   // map
let v109
const v117 = (v139, v140) => {if (v29(v139) !== false) {return v140} else {return v89(v31(v139), v117(v67(v139), v140))}}, v117f = made(v117, 1)   // append
let v126
const v128 = direct(value(symbol("stem")), 1)
const v129 = direct(value(symbol("name")), 1)
const v134 = direct(primitive(symbol("+")))
const v136 = direct(primitive(symbol("eq?")))
return {"label": v24f, "filled_in": v23f, "filled": v22f, "answer": v21f, "solve": v20f, "take": v19f, "no": v18f, "yes": v17f, "one_of": v16f, "both": v15f, "then": v14f, "or_else": v13f, "worse": v12f, "occurs_in": v11f, "occurs": v10f, "become": v9f, "meet": v8f, "≐": v7f, "bind": v6f, "walk": v5f, "is_unknown": v4f, "unknown_": v3f, "is_form": v2f, "is_pair": v1f}

