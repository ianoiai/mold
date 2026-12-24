// c4710f849654829d46b78b0d597c1e2e9b77a112 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v29, v30, v31, v32, v33) => {return list(v29, v30, v31, v32, v33)}, v1f = made(v1, 5)   // paths
const v2 = (v34) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v34)}, v2f = made(v2, 1)   // form
const v3 = (v36) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v36))}, v3f = made(v3, 1)   // from_type
const v4 = (v38) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v38)))}, v4f = made(v4, 1)   // to_type
const v5 = (v39) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v39))))}, v5f = made(v5, 1)   // origin
const v6 = (v40) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v40)))))}, v6f = made(v6, 1)   // target
const v7 = (v41, v42) => {return v43(v44(v41, 1), v42)}, v7f = made(v7, 2)   // end
let v51; const v8 = (...a) => (v51 ??= direct(value(symbol("path")), 3))(...a)   // path
const v9 = (v52, v53) => {return list(v52, v53)}, v9f = made(v9, 2)   // one_side
const v10 = (v54) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v54)}, v10f = made(v10, 1)   // body_read
const v11 = (v55) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v55))}, v11f = made(v11, 1)   // codes_found
const v12 = (v56, v57) => {const v58 = (v61) => {const v62 = v65(v56); const v63 = v66(false); v67(v63, v68("codes"), list()); v69(v62, v68("%codes"), v63); v70(v62, v71(v57), direct((v73 ??= value(symbol("constant"))))(v74(v61, list("I")))); const v64 = v75(v62, v76(v76(v57))); return v9(v64, v77(v68("codes"), v63))}; ((() => {const v78 = v79(v80(v57), 2); if (v78 !== false) {return v78} else {return (v81(v82(v83(v43(1, v57)), "⟩")) !== false ? v84(v56, "expected ⟨ i ⟩") : false)}})()); const v59 = v58(0); const v60 = v58(1); ((() => {const v85 = v82(v11(v59), v11(v60)); if (v85 !== false) {return v85} else {return v84(v56, v86("box can't use ", v83(v71(v57))))}})()); v87(direct((v89 ??= value(symbol("coded"))))(v56), v11(v59)); return v90(v8(v56, v91(v10(v59)), v91(v10(v60))), v92(v10(v59)))}, v12f = made(v12, 2)   // path_lambda
const v13 = (v93, v94) => {return v8(v93, v94, v94)}, v13f = made(v13, 2)   // reflexivity
const v14 = (v95, v96) => {if (v82(v97(v98(v95, v96)), "I") !== false) {return v99(v96)} else {if (v82(v99(v96), v99(v100(v95, 0))) !== false) {return 0} else {if (v82(v99(v96), v99(v100(v95, 1))) !== false) {return 1} else {return (true !== false ? v84(v95, "expected 0, 1 or a variable from ⟨ i ⟩") : undefined)}}}}, v14f = made(v14, 2)   // corner
const v15 = (v101, v102) => {return v74(v103(1, v14(v101, v102)), list("I"))}, v15f = made(v15, 2)   // flip
let v112; const v16 = (...a) => (v112 ??= direct(value(symbol("end_of")), 3))(...a)   // end_of
let v122; const v17 = (...a) => (v122 ??= direct(value(symbol("coercion")), 5))(...a)   // coercion
let v130; const v18 = (...a) => (v130 ??= direct(value(symbol("between")), 5))(...a)   // between
const v19 = (v131, v132, v133, v134) => {return v18(v131, v16(v131, v132, v100(v131, 0)), v16(v131, v132, v100(v131, 1)), v133, v134)}, v19f = made(v19, 4)   // path_type
const v20 = (v135, v136, v137) => {const v138 = v98(v135, v136); const v139 = v74(v140((v141 ??= value(symbol("type"))), v138, 0), list("U", v142(v138))); return v18(v135, v139, v139, v136, v137)}, v20f = made(v20, 3)   // equation
const v21 = (v143, v144, v145) => {if (v146((v141 ??= value(symbol("type"))), v143, v144) !== false) {return v145} else {if ((v82(v97(v143), v97(v144)) !== false ? v147(v97(v144)) : false) !== false) {return direct(direct(direct(v148(v97(v144), "cast", (v149 ??= value(symbol("stuck_cast")))))(v143))(v144))(v145)} else {if ((v82(v97(v145), "made") !== false ? v82(v97(v144), "made") : false) !== false) {return v22(v143, v144, v145, v27(v150(v151(v145)), v152(v153(v151(v145)), v154(v144)), v154(v145), list()))} else {return (true !== false ? v23(v143, v144, v145) : undefined)}}}}, v21f = made(v21, 3)   // cast
const v22 = (v155, v156, v157, v158) => {if (v146((v141 ??= value(symbol("type"))), v26(v158), v156) !== false) {return v159("made", v160(v157), v25(v158), v151(v157))} else {return v23(v155, v156, v157)}}, v22f = made(v22, 4)   // recast
const v23 = (v161, v162, v163) => {return v164(v162, direct(direct((v166 ??= value(symbol("call"))))(v167("cast")))(list(v168((v141 ??= value(symbol("type"))), v161), v168((v141 ??= value(symbol("type"))), v162), v168(v161, v163))))}, v23f = made(v23, 3)   // stuck_cast
const v24 = (v169, v170) => {return list(v169, v170)}, v24f = made(v24, 2)   // remaking
const v25 = (v171) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v171)}, v25f = made(v25, 1)   // remade_operands
const v26 = (v172) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v172))}, v26f = made(v26, 1)   // reached
const v27 = (v173, v174, v175, v176) => {if (v177(v175) !== false) {return v24(v176, v173)} else {return (true !== false ? v28(v173, v178(1, v174), v175, v176, (v177(v174) !== false ? v21(v179(v71(v175)), v180(v173), v181(v71(v175))) : v181(v71(v174)))) : undefined)}}, v27f = made(v27, 4)   // remake
const v28 = (v182, v183, v184, v185, v186) => {return v27(direct(v187(v182))(v186), v183, v76(v184), v188(v185, list(v168(v180(v182), v186))))}, v28f = made(v28, 5)   // remade
let v35
let v37
const v43 = direct(value(symbol("at")), 2)
const v44 = direct(primitive(symbol("+")))
const v48 = direct(value(symbol("infer")), 4)
const v65 = direct(value(symbol("enter")), 1)
const v66 = direct(primitive(symbol("extend")))
const v67 = direct(value(symbol("put")), 3)
const v68 = direct(primitive(symbol("string->symbol")))
const v69 = direct(value(symbol("assign")), 3)
const v70 = direct(value(symbol("declare")), 3)
const v71 = direct(primitive(symbol("car")))
const v72 = direct(value(symbol("constant")), 3)
let v73
const v74 = direct(value(symbol("typed")), 2)
const v75 = direct(value(symbol("fruit")), 2)
const v76 = direct(primitive(symbol("cdr")))
const v77 = direct(primitive(symbol("eval")))
const v79 = direct(primitive(symbol("<")))
const v80 = direct(value(symbol("length")), 1)
const v81 = (v189) => {return v190(v189, false)}, v81f = made(v81, 1)   // not
const v82 = direct(primitive(symbol("equal?")))
const v83 = direct(value(symbol("name")), 1)
const v84 = direct(value(symbol("complain")), 2)
const v86 = direct(primitive(symbol("string-append")))
const v87 = (v191, v192) => {if (v177(v192) !== false) {return null} else {return v193(direct(v191)(v71(v192)), v87(v191, v76(v192)))}}, v87f = made(v87, 1)   // map
const v88 = direct(value(symbol("coded")), 2)
let v89
const v90 = direct(value(symbol("parsed")), 2)
const v91 = direct(value(symbol("result")), 1)
const v92 = direct(value(symbol("unused")), 1)
const v97 = direct(value(symbol("tag")), 1)
const v98 = direct(value(symbol("type_of")), 2)
const v99 = direct(value(symbol("code")), 1)
const v100 = direct(value(symbol("number")), 2)
const v103 = direct(primitive(symbol("-")))
const v140 = direct(value(symbol("quote")), 3)
let v141
const v142 = direct(value(symbol("level_of")), 1)
const v146 = direct(value(symbol("equal")), 3)
const v147 = direct(value(symbol("is_former")), 1)
const v148 = direct(value(symbol("how")), 3)
let v149
const v150 = direct(value(symbol("built")), 1)
const v151 = direct(value(symbol("info")), 1)
const v152 = direct(value(symbol("take")), 2)
const v153 = direct(value(symbol("count")), 1)
const v154 = direct(value(symbol("operands")), 1)
const v159 = direct(value(symbol("made_value")), 4)
const v160 = direct(value(symbol("atom")), 1)
const v164 = direct(value(symbol("unquote")), 2)
const v165 = direct(value(symbol("call")), 3)
let v166
const v167 = direct(value(symbol("reference")), 1)
const v168 = direct(value(symbol("argument")), 2)
const v177 = direct(primitive(symbol("null?")))
const v178 = direct(value(symbol("drop")), 2)
const v179 = direct(value(symbol("sort")), 1)
const v180 = direct(value(symbol("domain")), 1)
const v181 = direct(value(symbol("worth")), 1)
const v187 = direct(value(symbol("family")), 1)
const v188 = (v194, v195) => {if (v177(v194) !== false) {return v195} else {return v193(v71(v194), v188(v76(v194), v195))}}, v188f = made(v188, 1)   // append
const v190 = direct(primitive(symbol("eq?")))
const v193 = direct(primitive(symbol("cons")))
return {"remade": v28f, "remake": v27f, "reached": v26f, "remade_operands": v25f, "remaking": v24f, "stuck_cast": v23f, "recast": v22f, "cast": v21f, "equation": v20f, "path_type": v19f, "flip": v15f, "corner": v14f, "reflexivity": v13f, "path_lambda": v12f, "codes_found": v11f, "body_read": v10f, "one_side": v9f, "end": v7f, "target": v6f, "origin": v5f, "to_type": v4f, "from_type": v3f, "form": v2f, "paths": v1f}

