// 3d06eac5f5e08c85314bcdb285e48022fde771f5 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v38, v39) => {if (v40(v38, 0) !== false) {return v41(v39)} else {return v1(v42(v38, 1), v43(v39))}}, v1f = made(v1, 2)   // at
const v2 = (v44) => {if ((v40(v45(v44), "list") !== false ? v46(v47(v44)) : false) !== false) {return v41(v44)} else {return v45(v44)}}, v2f = made(v2, 1)   // tag
const v3 = (v48) => {if (v47(v48) !== false) {return 0} else {return v49(1, v3(v43(v48)))}}, v3f = made(v3, 1)   // length
const v4 = (v50, v51) => {if (((() => {const v52 = v40(v50, 0); if (v52 !== false) {return v52} else {return v47(v51)}})()) !== false) {return list()} else {return v53(v41(v51), v4(v42(v50, 1), v43(v51)))}}, v4f = made(v4, 2)   // take
const v5 = (v54, v55) => {if (((() => {const v56 = v40(v54, 0); if (v56 !== false) {return v56} else {return v47(v55)}})()) !== false) {return v55} else {return v5(v42(v54, 1), v43(v55))}}, v5f = made(v5, 2)   // drop
const v6 = (v57) => {if (v47(v57) !== false) {return list()} else {return v58(v41(v57), v6(v43(v57)))}}, v6f = made(v6, 1)   // concat
const v7 = (v59) => {if (v47(v59) !== false) {return 0} else {return v8(v41(v59), v7(v43(v59)))}}, v7f = made(v7, 1)   // largest
const v8 = (v60, v61) => {if (v62(v60, v61) !== false) {return v61} else {return v60}}, v8f = made(v8, 2)   // larger
const v9 = (v63) => {return v64(v63)}, v9f = made(v9, 1)   // builtin
const v10 = (v65, v66) => {const v67 = (v68(v69(v65), (v70 ??= value(symbol("formers")))) !== false ? v71(v69(v65), (v70 ??= value(symbol("formers")))) : v72(false)); v73(made((v74) => {return v75(v67, v69(v1(0, v74)), v1(1, v74))}, 1), v66); return v75((v70 ??= value(symbol("formers"))), v69(v65), v67)}, v10f = made(v10, 2)   // former
const v11 = (v76, v77, v78) => {if (v13(v76) !== false) {return v12(v69(v77), v71(v69(v76), (v70 ??= value(symbol("formers")))), v78)} else {return v78}}, v11f = made(v11, 3)   // how
const v12 = (v79, v80, v81) => {if (v68(v79, v80) !== false) {return v71(v79, v80)} else {return v81}}, v12f = made(v12, 3)   // looked_up
const v13 = (v82) => {return v68(v69(v82), (v70 ??= value(symbol("formers"))))}, v13f = made(v13, 1)   // is_former
const v14 = (v83, v84, v85) => {return direct(direct(direct(v11(v2(v83), "element", made((v86, v87, v88) => {return direct(direct(v88)(v86))(v87)}, 3)))(v83))(v84))(v85)}, v14f = made(v14, 3)   // element
const v15 = (v89, v90) => {return v14(v89, list(), made((v91, v92) => {return list("stuck", made((v93) => {return v21(direct(v90)(v93), v92, v93)}, 1), v91)}, 2))}, v15f = made(v15, 2)   // unquote
const v16 = (v94, v95, v96) => {return direct(direct(direct(v11(v2(v94), "read", (v97 ??= value(symbol("read_data")))))(v94))(v95))(v96)}, v16f = made(v16, 3)   // quote
const v17 = (v98, v99, v100) => {if (v40(v2(v99), "stuck") !== false) {return direct(v1(1, v99))(v100)} else {if (v40(v2(v99), "made") !== false) {return v21(v1(1, v99), v1(2, v99), v100)} else {if (v13(v2(v99)) !== false) {return v20(v53(v41(v99), v19(v18(v99), v100)))} else {return (true !== false ? v20(v99) : undefined)}}}}, v17f = made(v17, 3)   // read_data
const v18 = (v101) => {if (v40(v2(v101), "made") !== false) {return v1(2, v101)} else {return direct(v11(v2(v101), "arguments", made((v102) => {return list()}, 1)))(v101)}}, v18f = made(v18, 1)   // arguments
const v19 = (v103, v104) => {return v73(made((v105) => {return v16(v1(0, v105), v1(1, v105), v104)}, 1), v103)}, v19f = made(v19, 2)   // codes
const v20 = (v106) => {return v53(v69("%list"), v106)}, v20f = made(v20, 1)   // data
const v21 = (v107, v108, v109) => {if (v47(v108) !== false) {return v107} else {return v21(list(v107, v16(v1(0, v41(v108)), v1(1, v41(v108)), v109)), v43(v108), v109)}}, v21f = made(v21, 3)   // call
const v22 = (v110, v111, v112) => {const v113 = v69(v114("x", v115(v111))); return v23(v113, direct(direct(v112)(v26(v110, v113)))(v49(v111, 1)))}, v22f = made(v22, 3)   // under
const v23 = (v116, v117) => {return list(v69("%λ"), list(v116), v117)}, v23f = made(v23, 2)   // lambda
const v24 = (v118, v119) => {if (v47(v118) !== false) {return v119} else {return v23(v41(v118), v24(v43(v118), v119))}}, v24f = made(v24, 2)   // abstracted
const v25 = (v120) => {return list(v69("%constant"), v120)}, v25f = made(v25, 1)   // as_constant
const v26 = (v121, v122) => {return v15(v121, made((v123) => {return v122}, 1))}, v26f = made(v26, 2)   // variable_of
const v27 = (v124, v125, v126) => {return v28(v124, v125, v126, v127(v128(0), 1000))}, v27f = made(v27, 3)   // equal
const v28 = (v129, v130, v131, v132) => {return ((() => {const v133 = v40(v130, v131); if (v133 !== false) {return v133} else {return direct(direct(direct(direct(v11(v2(v129), "same", (v134 ??= value(symbol("same_data")))))(v129))(v130))(v131))(v132)}})())}, v28f = made(v28, 4)   // same
const v29 = (v135, v136, v137, v138) => {if (v46(v40(v2(v136), v2(v137))) !== false) {return false} else {if (v40(v2(v136), "stuck") !== false) {return v40(direct(v1(1, v136))(v138), direct(v1(1, v137))(v138))} else {if (v40(v2(v136), "made") !== false) {return (v40(v1(1, v136), v1(1, v137)) !== false ? v30(v1(2, v136), v1(2, v137), v138) : false)} else {return (true !== false ? (v13(v2(v136)) !== false ? v30(v18(v136), v18(v137), v138) : false) : undefined)}}}}, v29f = made(v29, 4)   // same_data
const v30 = (v139, v140, v141) => {if (((() => {const v142 = v47(v139); if (v142 !== false) {return v142} else {return v47(v140)}})()) !== false) {return (v47(v139) !== false ? v47(v140) : false)} else {return (true !== false ? (v28(v1(0, v41(v139)), v1(1, v41(v139)), v1(1, v41(v140)), v141) !== false ? v30(v43(v139), v43(v140), v141) : false) : undefined)}}, v30f = made(v30, 3)   // same_each
const v31 = (v143, v144, v145) => {return v14(v143, list(), made((v146, v147) => {return list("made", v144, v147, v145)}, 2))}, v31f = made(v31, 3)   // rigid
const v32 = (v148, v149, v150, v151, v152) => {if (v40(v149, 0) !== false) {return v33(direct(direct((v153 ??= value(symbol("call"))))(v148))(v151), v150, v73(direct((v154 ??= value(symbol("at"))))(1), v151), v152)} else {return made((v155) => {return v32(v148, v42(v149, 1), v150, v58(v151, list(list(v1(1, v152), v155))), direct(v1(2, v152))(v155))}, 1)}}, v32f = made(v32, 5)   // clauses
const v33 = (v156, v157, v158, v159) => {const v160 = v35(v1(0, v41(v157)), v158); if (v40(v160, "no") !== false) {return v33(v156, v43(v157), v158, v159)} else {if (v40(v160, "stuck") !== false) {return v15(v159, v156)} else {return v34(v1(1, v41(v157)), v160)}}}, v33f = made(v33, 4)   // choose
const v34 = (v161, v162) => {if (v47(v162) !== false) {return v161} else {return v34(direct(v161)(v41(v162)), v43(v162))}}, v34f = made(v34, 2)   // give
const v35 = (v163, v164) => {if (v47(v163) !== false) {return list()} else {return v36(v37(v41(v163), v41(v164)), v35(v43(v163), v43(v164)))}}, v35f = made(v35, 2)   // match_all
const v36 = (v165, v166) => {if (v40(v45(v165), "string") !== false) {return v165} else {if (v40(v45(v166), "string") !== false) {return v166} else {return v58(v165, v166)}}}, v36f = made(v36, 2)   // both
const v37 = (v167, v168) => {if (v40(v167, "x") !== false) {return list(v168)} else {if (v40(v45(v167), "function") !== false) {return direct(v167)(v168)} else {if (v40(v2(v168), "stuck") !== false) {return "stuck"} else {return (true !== false ? ((() => {const v169 = direct(v1(3, v167))(v168); if (v40(v1(0, v167), v1(1, v169)) !== false) {return v35(v1(2, v167), v73(direct((v154 ??= value(symbol("at"))))(1), v5(v1(1, v167), v1(2, v169))))} else {return "no"}})()) : undefined)}}}}, v37f = made(v37, 2)   // match
const v40 = direct(primitive(symbol("equal?")))
const v41 = direct(primitive(symbol("car")))
const v42 = direct(primitive(symbol("-")))
const v43 = direct(primitive(symbol("cdr")))
const v45 = direct(primitive(symbol("kind")))
const v46 = (v170) => {return v171(v170, false)}, v46f = made(v46, 1)   // not
const v47 = direct(primitive(symbol("null?")))
const v49 = direct(primitive(symbol("+")))
const v53 = direct(primitive(symbol("cons")))
const v58 = (v172, v173) => {if (v47(v172) !== false) {return v173} else {return v53(v41(v172), v58(v43(v172), v173))}}, v58f = made(v58, 1)   // append
const v62 = direct(primitive(symbol("<")))
const v64 = direct(value(symbol("reference")), 1)
const v68 = direct(primitive(symbol("bound?")))
const v69 = direct(primitive(symbol("string->symbol")))
let v70
const v71 = direct(primitive(symbol("eval")))
const v72 = direct(primitive(symbol("extend")))
const v73 = (v174, v175) => {if (v47(v175) !== false) {return null} else {return v53(direct(v174)(v41(v175)), v73(v174, v43(v175)))}}, v73f = made(v73, 1)   // map
const v75 = direct(value(symbol("put")), 3)
let v97
const v114 = direct(primitive(symbol("string-append")))
const v115 = direct(primitive(symbol("show")))
const v127 = direct(primitive(symbol("*")))
const v128 = direct(value(symbol("fresh")), 1)
let v134
let v153
let v154
const v171 = direct(primitive(symbol("eq?")))
return {"match": v37f, "both": v36f, "match_all": v35f, "give": v34f, "choose": v33f, "clauses": v32f, "rigid": v31f, "same_each": v30f, "same_data": v29f, "same": v28f, "equal": v27f, "variable_of": v26f, "as_constant": v25f, "abstracted": v24f, "lambda": v23f, "under": v22f, "call": v21f, "data": v20f, "codes": v19f, "arguments": v18f, "read_data": v17f, "quote": v16f, "unquote": v15f, "element": v14f, "is_former": v13f, "looked_up": v12f, "how": v11f, "former": v10f, "builtin": v9f, "larger": v8f, "largest": v7f, "concat": v6f, "drop": v5f, "take": v4f, "length": v3f, "tag": v2f, "at": v1f}

