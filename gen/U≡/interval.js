// fd5b923d4aaa408091c4d5ffcd4e4a482b580aa8 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v17, v18) => {return v19(v20(v17, 1), v18)}, v1f = made(v1, 2)   // end
let v27; const v2 = (...a) => (v27 ??= direct(value(symbol("path")), 3))(...a)   // path
const v3 = (v28, v29) => {const v30 = (v33) => {const v34 = v37(v28); const v35 = v38(false); v39(v35, v40("codes"), list()); v41(v34, v40("%codes"), v35); v42(v34, v43(v29), direct((v45 ??= value(symbol("constant"))))(v46(v33, list("I")))); const v36 = v47(v34, v48(v48(v29))); return list(v36, v49(v40("codes"), v35))}; ((() => {const v50 = v51(v52(v29), 2); if (v50 !== false) {return v50} else {return (v53(v54(v55(v19(1, v29)), "⟩")) !== false ? v56(v28, "expected ⟨ i ⟩") : false)}})()); const v31 = v30(0); const v32 = v30(1); ((() => {const v57 = v54(v19(1, v31), v19(1, v32)); if (v57 !== false) {return v57} else {return v56(v28, v58("box can't use ", v55(v43(v29))))}})()); v59(direct((v61 ??= value(symbol("coded"))))(v28), v19(1, v31)); return list(v2(v28, v43(v19(0, v31)), v43(v19(0, v32))), v19(1, v19(0, v31)))}, v3f = made(v3, 2)   // path_lambda
const v4 = (v62, v63) => {return v2(v62, v63, v63)}, v4f = made(v4, 2)   // reflexivity
const v5 = (v64, v65) => {if (v54(v66(v67(v64, v65)), "I") !== false) {return v68(v65)} else {if (v54(v68(v65), v68(v69(v64, 0))) !== false) {return 0} else {if (v54(v68(v65), v68(v69(v64, 1))) !== false) {return 1} else {return (true !== false ? v56(v64, "expected 0, 1 or a variable from ⟨ i ⟩") : undefined)}}}}, v5f = made(v5, 2)   // corner
const v6 = (v70, v71) => {return v46(v72(1, v5(v70, v71)), list("I"))}, v6f = made(v6, 2)   // flip
let v81; const v7 = (...a) => (v81 ??= direct(value(symbol("end_of")), 3))(...a)   // end_of
let v91; const v8 = (...a) => (v91 ??= direct(value(symbol("coercion")), 5))(...a)   // coercion
let v99; const v9 = (...a) => (v99 ??= direct(value(symbol("between")), 5))(...a)   // between
const v10 = (v100, v101, v102, v103) => {return v9(v100, v7(v100, v101, v69(v100, 0)), v7(v100, v101, v69(v100, 1)), v102, v103)}, v10f = made(v10, 4)   // path_type
const v11 = (v104, v105, v106) => {const v107 = v67(v104, v105); const v108 = v46(v109((v110 ??= value(symbol("type"))), v107, 0), list("U", v111(v107))); return v9(v104, v108, v108, v105, v106)}, v11f = made(v11, 3)   // equation
const v12 = (v112, v113, v114) => {if (v115((v110 ??= value(symbol("type"))), v112, v113) !== false) {return v114} else {if ((v54(v66(v112), v66(v113)) !== false ? v116(v66(v113)) : false) !== false) {return direct(direct(direct(v117(v66(v113), "cast", (v118 ??= value(symbol("stuck_cast")))))(v112))(v113))(v114)} else {if ((v54(v66(v114), "made") !== false ? v54(v66(v113), "made") : false) !== false) {return v13(v112, v113, v114, v15(v19(1, v19(3, v114)), v119(v19(0, v19(3, v114)), v19(2, v113)), v19(2, v114), list()))} else {return (true !== false ? v14(v112, v113, v114) : undefined)}}}}, v12f = made(v12, 3)   // cast
const v13 = (v120, v121, v122, v123) => {if (v115((v110 ??= value(symbol("type"))), v19(1, v123), v121) !== false) {return list("made", v19(1, v122), v19(0, v123), v19(3, v122))} else {return v14(v120, v121, v122)}}, v13f = made(v13, 4)   // recast
const v14 = (v124, v125, v126) => {return v127(v125, direct(direct((v129 ??= value(symbol("call"))))(v130("cast")))(list(list((v110 ??= value(symbol("type"))), v124), list((v110 ??= value(symbol("type"))), v125), list(v124, v126))))}, v14f = made(v14, 3)   // stuck_cast
const v15 = (v131, v132, v133, v134) => {if (v135(v133) !== false) {return list(v134, v131)} else {return (true !== false ? v16(v131, v136(1, v132), v133, v134, (v135(v132) !== false ? v12(v19(0, v43(v133)), v19(1, v131), v19(1, v43(v133))) : v19(1, v43(v132)))) : undefined)}}, v15f = made(v15, 4)   // remake
const v16 = (v137, v138, v139, v140, v141) => {return v15(direct(v19(2, v137))(v141), v138, v48(v139), v142(v140, list(list(v19(1, v137), v141))))}, v16f = made(v16, 5)   // remade
const v19 = direct(value(symbol("at")), 2)
const v20 = direct(primitive(symbol("+")))
const v24 = direct(value(symbol("infer")), 4)
const v37 = direct(value(symbol("enter")), 1)
const v38 = direct(primitive(symbol("extend")))
const v39 = direct(value(symbol("put")), 3)
const v40 = direct(primitive(symbol("string->symbol")))
const v41 = direct(value(symbol("assign")), 3)
const v42 = direct(value(symbol("declare")), 3)
const v43 = direct(primitive(symbol("car")))
const v44 = direct(value(symbol("constant")), 3)
let v45
const v46 = direct(value(symbol("typed")), 2)
const v47 = direct(value(symbol("fruit")), 2)
const v48 = direct(primitive(symbol("cdr")))
const v49 = direct(primitive(symbol("eval")))
const v51 = direct(primitive(symbol("<")))
const v52 = direct(value(symbol("length")), 1)
const v53 = (v143) => {return v144(v143, false)}, v53f = made(v53, 1)   // not
const v54 = direct(primitive(symbol("equal?")))
const v55 = direct(value(symbol("name")), 1)
const v56 = direct(value(symbol("complain")), 2)
const v58 = direct(primitive(symbol("string-append")))
const v59 = (v145, v146) => {if (v135(v146) !== false) {return null} else {return v147(direct(v145)(v43(v146)), v59(v145, v48(v146)))}}, v59f = made(v59, 1)   // map
const v60 = direct(value(symbol("coded")), 2)
let v61
const v66 = direct(value(symbol("tag")), 1)
const v67 = direct(value(symbol("type_of")), 2)
const v68 = direct(value(symbol("code")), 1)
const v69 = direct(value(symbol("number")), 2)
const v72 = direct(primitive(symbol("-")))
const v109 = direct(value(symbol("quote")), 3)
let v110
const v111 = direct(value(symbol("level_of")), 1)
const v115 = direct(value(symbol("equal")), 3)
const v116 = direct(value(symbol("is_former")), 1)
const v117 = direct(value(symbol("how")), 3)
let v118
const v119 = direct(value(symbol("take")), 2)
const v127 = direct(value(symbol("unquote")), 2)
const v128 = direct(value(symbol("call")), 3)
let v129
const v130 = direct(value(symbol("reference")), 1)
const v135 = direct(primitive(symbol("null?")))
const v136 = direct(value(symbol("drop")), 2)
const v142 = (v148, v149) => {if (v135(v148) !== false) {return v149} else {return v147(v43(v148), v142(v48(v148), v149))}}, v142f = made(v142, 1)   // append
const v144 = direct(primitive(symbol("eq?")))
const v147 = direct(primitive(symbol("cons")))
return {"remade": v16f, "remake": v15f, "stuck_cast": v14f, "recast": v13f, "cast": v12f, "equation": v11f, "path_type": v10f, "flip": v6f, "corner": v5f, "reflexivity": v4f, "path_lambda": v3f, "end": v1f}

