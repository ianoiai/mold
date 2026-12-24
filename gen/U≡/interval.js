// 28877b8ef597356b6e512d2ea81c07748ddbd179 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v17, v18) => {return v19(v20(v17, 1), v18)}, v1f = made(v1, 2)   // end
const v2 = (v21, v22, v23) => {return v24(v21, v22, "", made((v25) => {return v24(v21, v23, "", made((v26) => {return v27(((() => {const v28 = v29(v22); const v30 = v29(v23); return v31(list("path", v28, v30))})()), ((() => {const v32 = v33(v21, v22); const v34 = v33(v21, v23); return list("≡", v25, v26, v32, v34)})()))}, 1))}, 1))}, v2f = made(v2, 3)   // path
const v3 = (v35, v36) => {const v37 = (v40) => {const v41 = v44(v35); const v42 = v45(false); v46(v42, v47("codes"), list()); v48(v41, v47("%codes"), v42); v49(v41, v50(v36), direct((v52 ??= value(symbol("constant"))))(v27(v40, list("I")))); const v43 = v53(v41, v54(v54(v36))); return list(v43, v55(v47("codes"), v42))}; ((() => {const v56 = v57(v58(v36), 2); if (v56 !== false) {return v56} else {return (v59(v60(v61(v19(1, v36)), "⟩")) !== false ? v62(v35, "expected ⟨ i ⟩") : false)}})()); const v38 = v37(0); const v39 = v37(1); ((() => {const v63 = v60(v19(1, v38), v19(1, v39)); if (v63 !== false) {return v63} else {return v62(v35, v64("box can't use ", v61(v50(v36))))}})()); v65(direct((v67 ??= value(symbol("coded"))))(v35), v19(1, v38)); return list(v2(v35, v50(v19(0, v38)), v50(v19(0, v39))), v19(1, v19(0, v38)))}, v3f = made(v3, 2)   // path_lambda
const v4 = (v68, v69) => {return v2(v68, v69, v69)}, v4f = made(v4, 2)   // reflexivity
const v5 = (v70, v71) => {if (v60(v72(v73(v70, v71)), "I") !== false) {return v74(v71)} else {if (v60(v74(v71), v74(v75(v70, 0))) !== false) {return 0} else {if (v60(v74(v71), v74(v75(v70, 1))) !== false) {return 1} else {return (true !== false ? v62(v70, "expected 0, 1 or a variable from ⟨ i ⟩") : undefined)}}}}, v5f = made(v5, 2)   // corner
const v6 = (v76, v77) => {return v27(v78(1, v5(v76, v77)), list("I"))}, v6f = made(v6, 2)   // flip
const v7 = (v79, v80, v81) => {return v24(v79, v80, "≡", made((v82, v83, v84, v85) => {const v86 = v5(v79, v81); return v27(((() => {const v87 = v29(v86); const v88 = v29(v80); return list(list(v89("end"), v87), v88)})()), ((() => {const v90 = v33(v79, v86); if (v60(v90, 0) !== false) {return v82} else {return v83}})()))}, 4))}, v7f = made(v7, 3)   // end_of
const v8 = (v91, v92, v93, v94, v95) => {const v96 = v7(v91, v92, v93); const v97 = v7(v91, v92, v94); return v24(v91, v96, "U", made((v98) => {const v99 = v100(v91, ((() => {const v101 = v33(v91, v96); return v101})()), v95); return v27(((() => {const v102 = v29(v99); const v103 = v29(v97); const v104 = v29(v96); if (v60(v104, v103) !== false) {return v102} else {return list(list(list(v89("cast"), v104), v103), v102)}})()), ((() => {const v105 = v33(v91, v97); return v105})()))}, 1))}, v8f = made(v8, 5)   // coercion
const v9 = (v106, v107, v108, v109, v110) => {return v24(v106, v107, "U", made((v111) => {const v112 = v100(v106, ((() => {const v113 = v33(v106, v107); return v113})()), v109); const v114 = v100(v106, ((() => {const v115 = v33(v106, v108); return v115})()), v110); return v27(((() => {const v116 = v29(v114); const v117 = v29(v112); const v118 = v29(v107); const v119 = v29(v108); return v31(list("≡", v118, v119, v117, v116))})()), list("U", v111))}, 1))}, v9f = made(v9, 5)   // between
const v10 = (v120, v121, v122, v123) => {return v9(v120, v7(v120, v121, v75(v120, 0)), v7(v120, v121, v75(v120, 1)), v122, v123)}, v10f = made(v10, 4)   // path_type
const v11 = (v124, v125, v126) => {const v127 = v73(v124, v125); const v128 = v27(v129((v130 ??= value(symbol("type"))), v127, 0), list("U", v131(v127))); return v9(v124, v128, v128, v125, v126)}, v11f = made(v11, 3)   // equation
const v12 = (v132, v133, v134) => {if (v135((v130 ??= value(symbol("type"))), v132, v133) !== false) {return v134} else {if ((v60(v72(v132), v72(v133)) !== false ? v136(v72(v133)) : false) !== false) {return direct(direct(direct(v137(v72(v133), "cast", (v138 ??= value(symbol("stuck_cast")))))(v132))(v133))(v134)} else {if ((v60(v72(v134), "made") !== false ? v60(v72(v133), "made") : false) !== false) {return v13(v132, v133, v134, v15(v19(1, v19(3, v134)), v139(v19(0, v19(3, v134)), v19(2, v133)), v19(2, v134), list()))} else {return (true !== false ? v14(v132, v133, v134) : undefined)}}}}, v12f = made(v12, 3)   // cast
const v13 = (v140, v141, v142, v143) => {if (v135((v130 ??= value(symbol("type"))), v19(1, v143), v141) !== false) {return list("made", v19(1, v142), v19(0, v143), v19(3, v142))} else {return v14(v140, v141, v142)}}, v13f = made(v13, 4)   // recast
const v14 = (v144, v145, v146) => {return v147(v145, direct(direct((v149 ??= value(symbol("call"))))(v89("cast")))(list(list((v130 ??= value(symbol("type"))), v144), list((v130 ??= value(symbol("type"))), v145), list(v144, v146))))}, v14f = made(v14, 3)   // stuck_cast
const v15 = (v150, v151, v152, v153) => {if (v154(v152) !== false) {return list(v153, v150)} else {return (true !== false ? v16(v150, v155(1, v151), v152, v153, (v154(v151) !== false ? v12(v19(0, v50(v152)), v19(1, v150), v19(1, v50(v152))) : v19(1, v50(v151)))) : undefined)}}, v15f = made(v15, 4)   // remake
const v16 = (v156, v157, v158, v159, v160) => {return v15(direct(v19(2, v156))(v160), v157, v54(v158), v161(v159, list(list(v19(1, v156), v160))))}, v16f = made(v16, 5)   // remade
const v19 = direct(value(symbol("at")), 2)
const v20 = direct(primitive(symbol("+")))
const v24 = direct(value(symbol("infer")), 4)
const v27 = direct(value(symbol("typed")), 2)
const v29 = direct(value(symbol("as_code")), 1)
const v31 = direct(value(symbol("data")), 1)
const v33 = direct(value(symbol("as_value")), 2)
const v44 = direct(value(symbol("enter")), 1)
const v45 = direct(primitive(symbol("extend")))
const v46 = direct(value(symbol("put")), 3)
const v47 = direct(primitive(symbol("string->symbol")))
const v48 = direct(value(symbol("assign")), 3)
const v49 = direct(value(symbol("declare")), 3)
const v50 = direct(primitive(symbol("car")))
const v51 = direct(value(symbol("constant")), 3)
let v52
const v53 = direct(value(symbol("fruit")), 2)
const v54 = direct(primitive(symbol("cdr")))
const v55 = direct(primitive(symbol("eval")))
const v57 = direct(primitive(symbol("<")))
const v58 = direct(value(symbol("length")), 1)
const v59 = (v162) => {return v163(v162, false)}, v59f = made(v59, 1)   // not
const v60 = direct(primitive(symbol("equal?")))
const v61 = direct(value(symbol("name")), 1)
const v62 = direct(value(symbol("complain")), 2)
const v64 = direct(primitive(symbol("string-append")))
const v65 = (v164, v165) => {if (v154(v165) !== false) {return null} else {return v166(direct(v164)(v50(v165)), v65(v164, v54(v165)))}}, v65f = made(v65, 1)   // map
const v66 = direct(value(symbol("coded")), 2)
let v67
const v72 = direct(value(symbol("tag")), 1)
const v73 = direct(value(symbol("type_of")), 2)
const v74 = direct(value(symbol("code")), 1)
const v75 = direct(value(symbol("number")), 2)
const v78 = direct(primitive(symbol("-")))
const v89 = direct(value(symbol("reference")), 1)
const v100 = direct(value(symbol("expect")), 3)
const v129 = direct(value(symbol("quote")), 3)
let v130
const v131 = direct(value(symbol("level_of")), 1)
const v135 = direct(value(symbol("equal")), 3)
const v136 = direct(value(symbol("is_former")), 1)
const v137 = direct(value(symbol("how")), 3)
let v138
const v139 = direct(value(symbol("take")), 2)
const v147 = direct(value(symbol("unquote")), 2)
const v148 = direct(value(symbol("call")), 3)
let v149
const v154 = direct(primitive(symbol("null?")))
const v155 = direct(value(symbol("drop")), 2)
const v161 = (v167, v168) => {if (v154(v167) !== false) {return v168} else {return v166(v50(v167), v161(v54(v167), v168))}}, v161f = made(v161, 1)   // append
const v163 = direct(primitive(symbol("eq?")))
const v166 = direct(primitive(symbol("cons")))
return {"remade": v16f, "remake": v15f, "stuck_cast": v14f, "recast": v13f, "cast": v12f, "equation": v11f, "path_type": v10f, "between": v9f, "coercion": v8f, "end_of": v7f, "flip": v6f, "corner": v5f, "reflexivity": v4f, "path_lambda": v3f, "path": v2f, "end": v1f}

