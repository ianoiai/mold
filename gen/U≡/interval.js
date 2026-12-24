// 2ea70ede3dfaeb01f4dc79c61718a9281ef99699 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v28, v29, v30, v31, v32) => {return list(v28, v29, v30, v31, v32)}, v1f = made(v1, 5)   // paths
const v2 = (v33) => {return direct((v34 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v33)}, v2f = made(v2, 1)   // form
const v3 = (v35) => {return direct((v34 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v35))}, v3f = made(v3, 1)   // from_type
const v4 = (v37) => {return direct((v34 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v37)))}, v4f = made(v4, 1)   // to_type
const v5 = (v38) => {return direct((v34 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v38))))}, v5f = made(v5, 1)   // origin
const v6 = (v39) => {return direct((v34 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v39)))))}, v6f = made(v6, 1)   // target
const v7 = (v40, v41) => {return v42(v43(v40, 1), v41)}, v7f = made(v7, 2)   // end
const v8 = (v44, v45, v46) => {return v47(v44, v45, "", made((v48) => {return v47(v44, v46, "", made((v49) => {return v50(((() => {const v51 = v52(v45); const v53 = v52(v46); return v54(list("path", v51, v53))})()), ((() => {const v55 = v56(v44, v45); const v57 = v56(v44, v46); return list("≡", v48, v49, v55, v57)})()))}, 1))}, 1))}, v8f = made(v8, 3)   // path
const v9 = (v58, v59) => {return list(v58, v59)}, v9f = made(v9, 2)   // one_side
const v10 = (v60) => {return direct((v34 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v60)}, v10f = made(v10, 1)   // body_read
const v11 = (v61) => {return direct((v34 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v61))}, v11f = made(v11, 1)   // codes_found
const v12 = (v62, v63) => {const v64 = (v67) => {const v68 = v71(v62); const v69 = v72(false); v73(v69, v74("codes"), list()); v75(v68, v74("%codes"), v69); v76(v68, v77(v63), direct((v79 ??= value(symbol("constant"))))(v50(v67, list("I")))); const v70 = v80(v68, v81(v81(v63))); return v9(v70, v82(v74("codes"), v69))}; ((() => {const v83 = v84(v85(v63), 2); if (v83 !== false) {return v83} else {return (v86(v87(v88(v42(1, v63)), "⟩")) !== false ? v89(v62, "expected ⟨ i ⟩") : false)}})()); const v65 = v64(0); const v66 = v64(1); ((() => {const v90 = v87(v11(v65), v11(v66)); if (v90 !== false) {return v90} else {return v89(v62, v91("box can't use ", v88(v77(v63))))}})()); v92(direct((v94 ??= value(symbol("coded"))))(v62), v11(v65)); return v95(v8(v62, v96(v10(v65)), v96(v10(v66))), v97(v10(v65)))}, v12f = made(v12, 2)   // path_lambda
const v13 = (v98, v99) => {return v8(v98, v99, v99)}, v13f = made(v13, 2)   // reflexivity
const v14 = (v100, v101) => {if (v87(v102(v103(v100, v101)), "I") !== false) {return v104(v101)} else {if (v87(v104(v101), v104(v105(v100, 0))) !== false) {return 0} else {if (v87(v104(v101), v104(v105(v100, 1))) !== false) {return 1} else {return (true !== false ? v89(v100, "expected 0, 1 or a variable from ⟨ i ⟩") : undefined)}}}}, v14f = made(v14, 2)   // corner
const v15 = (v106, v107) => {return v50(v108(1, v14(v106, v107)), list("I"))}, v15f = made(v15, 2)   // flip
const v16 = (v109, v110, v111) => {return v47(v109, v110, "≡", made((v112, v113, v114, v115) => {const v116 = v14(v109, v111); return v50(((() => {const v117 = v52(v116); const v118 = v52(v110); return list(list(v119("end"), v117), v118)})()), ((() => {const v120 = v56(v109, v116); if (v87(v120, 0) !== false) {return v112} else {return v113}})()))}, 4))}, v16f = made(v16, 3)   // end_of
const v17 = (v121, v122, v123, v124, v125) => {const v126 = v16(v121, v122, v123); const v127 = v16(v121, v122, v124); return v47(v121, v126, "U", made((v128) => {const v129 = v130(v121, ((() => {const v131 = v56(v121, v126); return v131})()), v125); return v50(((() => {const v132 = v52(v129); const v133 = v52(v127); const v134 = v52(v126); if (v87(v134, v133) !== false) {return v132} else {return list(list(list(v119("cast"), v134), v133), v132)}})()), ((() => {const v135 = v56(v121, v127); return v135})()))}, 1))}, v17f = made(v17, 5)   // coercion
const v18 = (v136, v137, v138, v139) => {return v140(v136, "≡", list(), list(v16(v136, v137, v105(v136, 0)), v16(v136, v137, v105(v136, 1)), v138, v139))}, v18f = made(v18, 4)   // path_type
const v19 = (v141, v142, v143) => {const v144 = v103(v141, v142); const v145 = v50(v146((v147 ??= value(symbol("type"))), v144, 0), list("U", v148(v144))); return v140(v141, "≡", list(), list(v145, v145, v142, v143))}, v19f = made(v19, 3)   // equation
const v20 = (v149, v150, v151) => {if (v152((v147 ??= value(symbol("type"))), v149, v150) !== false) {return v151} else {if ((v87(v102(v149), v102(v150)) !== false ? v153(v102(v150)) : false) !== false) {return direct(direct(direct(v154(v102(v150), "cast", (v155 ??= value(symbol("stuck_cast")))))(v149))(v150))(v151)} else {if ((v87(v102(v151), "made") !== false ? v87(v102(v150), "made") : false) !== false) {return v21(v149, v150, v151, v26(v156(v157(v151)), v158(v159(v157(v151)), v160(v150)), v160(v151), list()))} else {return (true !== false ? v22(v149, v150, v151) : undefined)}}}}, v20f = made(v20, 3)   // cast
const v21 = (v161, v162, v163, v164) => {if (v152((v147 ??= value(symbol("type"))), v25(v164), v162) !== false) {return v165("made", v166(v163), v24(v164), v157(v163))} else {return v22(v161, v162, v163)}}, v21f = made(v21, 4)   // recast
const v22 = (v167, v168, v169) => {return v170(v168, direct(direct((v172 ??= value(symbol("call"))))(v119("cast")))(list(v173((v147 ??= value(symbol("type"))), v167), v173((v147 ??= value(symbol("type"))), v168), v173(v167, v169))))}, v22f = made(v22, 3)   // stuck_cast
const v23 = (v174, v175) => {return list(v174, v175)}, v23f = made(v23, 2)   // remaking
const v24 = (v176) => {return direct((v34 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v176)}, v24f = made(v24, 1)   // remade_operands
const v25 = (v177) => {return direct((v34 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v36 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v177))}, v25f = made(v25, 1)   // reached
const v26 = (v178, v179, v180, v181) => {if (v182(v180) !== false) {return v23(v181, v178)} else {return (true !== false ? v27(v178, v183(1, v179), v180, v181, (v182(v179) !== false ? v20(v184(v77(v180)), v185(v178), v186(v77(v180))) : v186(v77(v179)))) : undefined)}}, v26f = made(v26, 4)   // remake
const v27 = (v187, v188, v189, v190, v191) => {return v26(direct(v192(v187))(v191), v188, v81(v189), v193(v190, list(v173(v185(v187), v191))))}, v27f = made(v27, 5)   // remade
let v34
let v36
const v42 = direct(value(symbol("at")), 2)
const v43 = direct(primitive(symbol("+")))
const v47 = direct(value(symbol("infer")), 4)
const v50 = direct(value(symbol("typed")), 2)
const v52 = direct(value(symbol("as_code")), 1)
const v54 = direct(value(symbol("data")), 1)
const v56 = direct(value(symbol("as_value")), 2)
const v71 = direct(value(symbol("enter")), 1)
const v72 = direct(primitive(symbol("extend")))
const v73 = direct(value(symbol("put")), 3)
const v74 = direct(primitive(symbol("string->symbol")))
const v75 = direct(value(symbol("assign")), 3)
const v76 = direct(value(symbol("declare")), 3)
const v77 = direct(primitive(symbol("car")))
const v78 = direct(value(symbol("constant")), 3)
let v79
const v80 = direct(value(symbol("fruit")), 2)
const v81 = direct(primitive(symbol("cdr")))
const v82 = direct(primitive(symbol("eval")))
const v84 = direct(primitive(symbol("<")))
const v85 = direct(value(symbol("length")), 1)
const v86 = (v194) => {return v195(v194, false)}, v86f = made(v86, 1)   // not
const v87 = direct(primitive(symbol("equal?")))
const v88 = direct(value(symbol("name")), 1)
const v89 = direct(value(symbol("complain")), 2)
const v91 = direct(primitive(symbol("string-append")))
const v92 = (v196, v197) => {if (v182(v197) !== false) {return null} else {return v198(direct(v196)(v77(v197)), v92(v196, v81(v197)))}}, v92f = made(v92, 1)   // map
const v93 = direct(value(symbol("coded")), 2)
let v94
const v95 = direct(value(symbol("parsed")), 2)
const v96 = direct(value(symbol("result")), 1)
const v97 = direct(value(symbol("unused")), 1)
const v102 = direct(value(symbol("tag")), 1)
const v103 = direct(value(symbol("type_of")), 2)
const v104 = direct(value(symbol("code")), 1)
const v105 = direct(value(symbol("number")), 2)
const v108 = direct(primitive(symbol("-")))
const v119 = direct(value(symbol("reference")), 1)
const v130 = direct(value(symbol("expect")), 3)
const v140 = direct(value(symbol("formed")), 4)
const v146 = direct(value(symbol("quote")), 3)
let v147
const v148 = direct(value(symbol("level_of")), 1)
const v152 = direct(value(symbol("equal")), 3)
const v153 = direct(value(symbol("is_former")), 1)
const v154 = direct(value(symbol("how")), 3)
let v155
const v156 = direct(value(symbol("built")), 1)
const v157 = direct(value(symbol("info")), 1)
const v158 = direct(value(symbol("take")), 2)
const v159 = direct(value(symbol("count")), 1)
const v160 = direct(value(symbol("operands")), 1)
const v165 = direct(value(symbol("made_value")), 4)
const v166 = direct(value(symbol("atom")), 1)
const v170 = direct(value(symbol("unquote")), 2)
const v171 = direct(value(symbol("call")), 3)
let v172
const v173 = direct(value(symbol("argument")), 2)
const v182 = direct(primitive(symbol("null?")))
const v183 = direct(value(symbol("drop")), 2)
const v184 = direct(value(symbol("sort")), 1)
const v185 = direct(value(symbol("domain")), 1)
const v186 = direct(value(symbol("worth")), 1)
const v192 = direct(value(symbol("family")), 1)
const v193 = (v199, v200) => {if (v182(v199) !== false) {return v200} else {return v198(v77(v199), v193(v81(v199), v200))}}, v193f = made(v193, 1)   // append
const v195 = direct(primitive(symbol("eq?")))
const v198 = direct(primitive(symbol("cons")))
return {"remade": v27f, "remake": v26f, "reached": v25f, "remade_operands": v24f, "remaking": v23f, "stuck_cast": v22f, "recast": v21f, "cast": v20f, "equation": v19f, "path_type": v18f, "coercion": v17f, "end_of": v16f, "flip": v15f, "corner": v14f, "reflexivity": v13f, "path_lambda": v12f, "codes_found": v11f, "body_read": v10f, "one_side": v9f, "path": v8f, "end": v7f, "target": v6f, "origin": v5f, "to_type": v4f, "from_type": v3f, "form": v2f, "paths": v1f}

