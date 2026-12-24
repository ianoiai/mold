// 4354d595f10e8fc2f651170d07bd6f6750df715e digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v18, v19) => {return v20(v21(v18, 1), v19)}, v1f = made(v1, 2)   // end
let v28; const v2 = (...a) => (v28 ??= direct(value(symbol("path")), 3))(...a)   // path
const v3 = (v29, v30) => {const v31 = (v32) => {const v33 = v34(v29); v35(v33, v36(v30), made((v37, v38) => {if (v39(v4(v29), v4(v37)) !== false) {return v40(v37, v41("box can't use ", v42(v36(v30))))} else {return list(v43(v32, list("I")), v38)}}, 2)); return v44(v33, v45(v45(v30)))}; ((() => {const v46 = v39(v47(v30), 2); if (v46 !== false) {return v46} else {return (v48(v49(v42(v20(1, v30)), "⟩")) !== false ? v40(v29, "expected ⟨ i ⟩") : false)}})()); const v50 = v31(0); return list(v2(v29, v36(v50), v36(v31(1))), v20(1, v50))}, v3f = made(v3, 2)   // path_lambda
const v4 = (v51) => {if (v52(v51, v53("%depth")) !== false) {return v54(v51, v53("%depth"))} else {return 0}}, v4f = made(v4, 1)   // depth
const v5 = (v55, v56) => {return v2(v55, v56, v56)}, v5f = made(v5, 2)   // reflexivity
const v6 = (v57, v58) => {if (v49(v59(v60(v57, v58)), "I") !== false) {return v61(v58)} else {if (v49(v61(v58), v61(v62(v57, 0))) !== false) {return 0} else {if (v49(v61(v58), v61(v62(v57, 1))) !== false) {return 1} else {return (true !== false ? v40(v57, "expected 0, 1 or a variable from ⟨ i ⟩") : undefined)}}}}, v6f = made(v6, 2)   // corner
const v7 = (v63, v64) => {return v43(v65(1, v6(v63, v64)), list("I"))}, v7f = made(v7, 2)   // flip
let v74; const v8 = (...a) => (v74 ??= direct(value(symbol("end_of")), 3))(...a)   // end_of
let v84; const v9 = (...a) => (v84 ??= direct(value(symbol("coercion")), 5))(...a)   // coercion
let v92; const v10 = (...a) => (v92 ??= direct(value(symbol("between")), 5))(...a)   // between
const v11 = (v93, v94, v95, v96) => {return v10(v93, v8(v93, v94, v62(v93, 0)), v8(v93, v94, v62(v93, 1)), v95, v96)}, v11f = made(v11, 4)   // path_type
const v12 = (v97, v98, v99) => {const v100 = v60(v97, v98); const v101 = v43(v102((v103 ??= value(symbol("type"))), v100, 0), list("U", v104(v100))); return v10(v97, v101, v101, v98, v99)}, v12f = made(v12, 3)   // equation
const v13 = (v105, v106, v107) => {if (v108((v103 ??= value(symbol("type"))), v105, v106) !== false) {return v107} else {if ((v49(v59(v105), v59(v106)) !== false ? v109(v59(v106)) : false) !== false) {return direct(direct(direct(v110(v59(v106), "cast", (v111 ??= value(symbol("stuck_cast")))))(v105))(v106))(v107)} else {if ((v49(v59(v107), "made") !== false ? v49(v59(v106), "made") : false) !== false) {return v14(v105, v106, v107, v16(v20(1, v20(3, v107)), v112(v20(0, v20(3, v107)), v20(2, v106)), v20(2, v107), list()))} else {return (true !== false ? v15(v105, v106, v107) : undefined)}}}}, v13f = made(v13, 3)   // cast
const v14 = (v113, v114, v115, v116) => {if (v108((v103 ??= value(symbol("type"))), v20(1, v116), v114) !== false) {return list("made", v20(1, v115), v20(0, v116), v20(3, v115))} else {return v15(v113, v114, v115)}}, v14f = made(v14, 4)   // recast
const v15 = (v117, v118, v119) => {return v120(v118, direct(direct((v122 ??= value(symbol("call"))))(v123("cast")))(list(list((v103 ??= value(symbol("type"))), v117), list((v103 ??= value(symbol("type"))), v118), list(v117, v119))))}, v15f = made(v15, 3)   // stuck_cast
const v16 = (v124, v125, v126, v127) => {if (v128(v126) !== false) {return list(v127, v124)} else {return (true !== false ? v17(v124, v129(1, v125), v126, v127, (v128(v125) !== false ? v13(v20(0, v36(v126)), v20(1, v124), v20(1, v36(v126))) : v20(1, v36(v125)))) : undefined)}}, v16f = made(v16, 4)   // remake
const v17 = (v130, v131, v132, v133, v134) => {return v16(direct(v20(2, v130))(v134), v131, v45(v132), v135(v133, list(list(v20(1, v130), v134))))}, v17f = made(v17, 5)   // remade
const v20 = direct(value(symbol("at")), 2)
const v21 = direct(primitive(symbol("+")))
const v25 = direct(value(symbol("infer")), 4)
const v34 = direct(value(symbol("enter")), 1)
const v35 = direct(value(symbol("declare")), 3)
const v36 = direct(primitive(symbol("car")))
const v39 = direct(primitive(symbol("<")))
const v40 = direct(value(symbol("complain")), 2)
const v41 = direct(primitive(symbol("string-append")))
const v42 = direct(value(symbol("name")), 1)
const v43 = direct(value(symbol("typed")), 2)
const v44 = direct(value(symbol("fruit")), 2)
const v45 = direct(primitive(symbol("cdr")))
const v47 = direct(value(symbol("length")), 1)
const v48 = (v136) => {return v137(v136, false)}, v48f = made(v48, 1)   // not
const v49 = direct(primitive(symbol("equal?")))
const v52 = direct(value(symbol("known")), 2)
const v53 = direct(primitive(symbol("string->symbol")))
const v54 = direct(value(symbol("evaluate")), 2)
const v59 = direct(value(symbol("tag")), 1)
const v60 = direct(value(symbol("type_of")), 2)
const v61 = direct(value(symbol("code")), 1)
const v62 = direct(value(symbol("number")), 2)
const v65 = direct(primitive(symbol("-")))
const v102 = direct(value(symbol("quote")), 3)
let v103
const v104 = direct(value(symbol("level_of")), 1)
const v108 = direct(value(symbol("equal")), 3)
const v109 = direct(value(symbol("is_former")), 1)
const v110 = direct(value(symbol("how")), 3)
let v111
const v112 = direct(value(symbol("take")), 2)
const v120 = direct(value(symbol("unquote")), 2)
const v121 = direct(value(symbol("call")), 3)
let v122
const v123 = direct(value(symbol("reference")), 1)
const v128 = direct(primitive(symbol("null?")))
const v129 = direct(value(symbol("drop")), 2)
const v135 = (v138, v139) => {if (v128(v138) !== false) {return v139} else {return v140(v36(v138), v135(v45(v138), v139))}}, v135f = made(v135, 1)   // append
const v137 = direct(primitive(symbol("eq?")))
const v140 = direct(primitive(symbol("cons")))
return {"remade": v17f, "remake": v16f, "stuck_cast": v15f, "recast": v14f, "cast": v13f, "equation": v12f, "path_type": v11f, "flip": v7f, "corner": v6f, "reflexivity": v5f, "depth": v4f, "path_lambda": v3f, "end": v1f}

