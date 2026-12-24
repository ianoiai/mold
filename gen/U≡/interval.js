// a5e69eb17a48a107522d4ef5caef6fd10221485d digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v29, v30, v31, v32, v33) => {return list(v29, v30, v31, v32, v33)}, v1f = made(v1, 5)   // paths
const v2 = (v34) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v34)}, v2f = made(v2, 1)   // form
const v3 = (v36) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v36))}, v3f = made(v3, 1)   // from_type
const v4 = (v38) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v38)))}, v4f = made(v4, 1)   // to_type
const v5 = (v39) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v39))))}, v5f = made(v5, 1)   // origin
const v6 = (v40) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v40)))))}, v6f = made(v6, 1)   // target
const v7 = (v41, v42) => {return v43(v44(v41, 1), v42)}, v7f = made(v7, 2)   // end
const v8 = (v45, v46, v47) => {return v48(v45, v46, "", made((v49) => {return v48(v45, v47, "", made((v50) => {return v51(((() => {const v52 = v53(v46); const v54 = v53(v47); return v55(list("path", v52, v54))})()), ((() => {const v56 = v57(v45, v46); const v58 = v57(v45, v47); return list("≡", v49, v50, v56, v58)})()))}, 1))}, 1))}, v8f = made(v8, 3)   // path
const v9 = (v59, v60) => {return list(v59, v60)}, v9f = made(v9, 2)   // one_side
const v10 = (v61) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v61)}, v10f = made(v10, 1)   // body_read
const v11 = (v62) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v62))}, v11f = made(v11, 1)   // codes_found
const v12 = (v63, v64) => {const v65 = (v68) => {const v69 = v72(v63); const v70 = v73(false); v74(v70, v75("codes"), list()); v76(v69, v75("%codes"), v70); v77(v69, v78(v64), direct((v80 ??= value(symbol("constant"))))(v51(v68, list("I")))); const v71 = v81(v69, v82(v82(v64))); return v9(v71, v83(v75("codes"), v70))}; ((() => {const v84 = v85(v86(v64), 2); if (v84 !== false) {return v84} else {return (v87(v88(v89(v43(1, v64)), "⟩")) !== false ? v90(v63, "expected ⟨ i ⟩") : false)}})()); const v66 = v65(0); const v67 = v65(1); ((() => {const v91 = v88(v11(v66), v11(v67)); if (v91 !== false) {return v91} else {return v90(v63, v92("box can't use ", v89(v78(v64))))}})()); v93(direct((v95 ??= value(symbol("coded"))))(v63), v11(v66)); return v96(v8(v63, v97(v10(v66)), v97(v10(v67))), v98(v10(v66)))}, v12f = made(v12, 2)   // path_lambda
const v13 = (v99, v100) => {return v8(v99, v100, v100)}, v13f = made(v13, 2)   // reflexivity
const v14 = (v101, v102) => {if (v88(v103(v104(v101, v102)), "I") !== false) {return v105(v102)} else {if (v88(v105(v102), v105(v106(v101, 0))) !== false) {return 0} else {if (v88(v105(v102), v105(v106(v101, 1))) !== false) {return 1} else {return (true !== false ? v90(v101, "expected 0, 1 or a variable from ⟨ i ⟩") : undefined)}}}}, v14f = made(v14, 2)   // corner
const v15 = (v107, v108) => {return v51(v109(1, v14(v107, v108)), list("I"))}, v15f = made(v15, 2)   // flip
const v16 = (v110, v111, v112) => {return v48(v110, v111, "≡", made((v113, v114, v115, v116) => {const v117 = v14(v110, v112); return v51(((() => {const v118 = v53(v117); const v119 = v53(v111); return list(list(v120("end"), v118), v119)})()), ((() => {const v121 = v57(v110, v117); if (v88(v121, 0) !== false) {return v113} else {return v114}})()))}, 4))}, v16f = made(v16, 3)   // end_of
const v17 = (v122, v123, v124, v125, v126) => {const v127 = v16(v122, v123, v124); const v128 = v16(v122, v123, v125); return v48(v122, v127, "U", made((v129) => {const v130 = v131(v122, ((() => {const v132 = v57(v122, v127); return v132})()), v126); return v51(((() => {const v133 = v53(v130); const v134 = v53(v128); const v135 = v53(v127); if (v88(v135, v134) !== false) {return v133} else {return list(list(list(v120("cast"), v135), v134), v133)}})()), ((() => {const v136 = v57(v122, v128); return v136})()))}, 1))}, v17f = made(v17, 5)   // coercion
const v18 = (v137, v138, v139, v140, v141) => {return v48(v137, v138, "U", made((v142) => {const v143 = v131(v137, ((() => {const v144 = v57(v137, v138); return v144})()), v140); const v145 = v131(v137, ((() => {const v146 = v57(v137, v139); return v146})()), v141); return v51(((() => {const v147 = v53(v145); const v148 = v53(v143); const v149 = v53(v138); const v150 = v53(v139); return v55(list("≡", v149, v150, v148, v147))})()), list("U", v142))}, 1))}, v18f = made(v18, 5)   // between
const v19 = (v151, v152, v153, v154) => {return v18(v151, v16(v151, v152, v106(v151, 0)), v16(v151, v152, v106(v151, 1)), v153, v154)}, v19f = made(v19, 4)   // path_type
const v20 = (v155, v156, v157) => {const v158 = v104(v155, v156); const v159 = v51(v160((v161 ??= value(symbol("type"))), v158, 0), list("U", v162(v158))); return v18(v155, v159, v159, v156, v157)}, v20f = made(v20, 3)   // equation
const v21 = (v163, v164, v165) => {if (v166((v161 ??= value(symbol("type"))), v163, v164) !== false) {return v165} else {if ((v88(v103(v163), v103(v164)) !== false ? v167(v103(v164)) : false) !== false) {return direct(direct(direct(v168(v103(v164), "cast", (v169 ??= value(symbol("stuck_cast")))))(v163))(v164))(v165)} else {if ((v88(v103(v165), "made") !== false ? v88(v103(v164), "made") : false) !== false) {return v22(v163, v164, v165, v27(v170(v171(v165)), v172(v173(v171(v165)), v174(v164)), v174(v165), list()))} else {return (true !== false ? v23(v163, v164, v165) : undefined)}}}}, v21f = made(v21, 3)   // cast
const v22 = (v175, v176, v177, v178) => {if (v166((v161 ??= value(symbol("type"))), v26(v178), v176) !== false) {return v179("made", v180(v177), v25(v178), v171(v177))} else {return v23(v175, v176, v177)}}, v22f = made(v22, 4)   // recast
const v23 = (v181, v182, v183) => {return v184(v182, direct(direct((v186 ??= value(symbol("call"))))(v120("cast")))(list(v187((v161 ??= value(symbol("type"))), v181), v187((v161 ??= value(symbol("type"))), v182), v187(v181, v183))))}, v23f = made(v23, 3)   // stuck_cast
const v24 = (v188, v189) => {return list(v188, v189)}, v24f = made(v24, 2)   // remaking
const v25 = (v190) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v190)}, v25f = made(v25, 1)   // remade_operands
const v26 = (v191) => {return direct((v35 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v37 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v191))}, v26f = made(v26, 1)   // reached
const v27 = (v192, v193, v194, v195) => {if (v196(v194) !== false) {return v24(v195, v192)} else {return (true !== false ? v28(v192, v197(1, v193), v194, v195, (v196(v193) !== false ? v21(v198(v78(v194)), v199(v192), v200(v78(v194))) : v200(v78(v193)))) : undefined)}}, v27f = made(v27, 4)   // remake
const v28 = (v201, v202, v203, v204, v205) => {return v27(direct(v206(v201))(v205), v202, v82(v203), v207(v204, list(v187(v199(v201), v205))))}, v28f = made(v28, 5)   // remade
let v35
let v37
const v43 = direct(value(symbol("at")), 2)
const v44 = direct(primitive(symbol("+")))
const v48 = direct(value(symbol("infer")), 4)
const v51 = direct(value(symbol("typed")), 2)
const v53 = direct(value(symbol("as_code")), 1)
const v55 = direct(value(symbol("data")), 1)
const v57 = direct(value(symbol("as_value")), 2)
const v72 = direct(value(symbol("enter")), 1)
const v73 = direct(primitive(symbol("extend")))
const v74 = direct(value(symbol("put")), 3)
const v75 = direct(primitive(symbol("string->symbol")))
const v76 = direct(value(symbol("assign")), 3)
const v77 = direct(value(symbol("declare")), 3)
const v78 = direct(primitive(symbol("car")))
const v79 = direct(value(symbol("constant")), 3)
let v80
const v81 = direct(value(symbol("fruit")), 2)
const v82 = direct(primitive(symbol("cdr")))
const v83 = direct(primitive(symbol("eval")))
const v85 = direct(primitive(symbol("<")))
const v86 = direct(value(symbol("length")), 1)
const v87 = (v208) => {return v209(v208, false)}, v87f = made(v87, 1)   // not
const v88 = direct(primitive(symbol("equal?")))
const v89 = direct(value(symbol("name")), 1)
const v90 = direct(value(symbol("complain")), 2)
const v92 = direct(primitive(symbol("string-append")))
const v93 = (v210, v211) => {if (v196(v211) !== false) {return null} else {return v212(direct(v210)(v78(v211)), v93(v210, v82(v211)))}}, v93f = made(v93, 1)   // map
const v94 = direct(value(symbol("coded")), 2)
let v95
const v96 = direct(value(symbol("parsed")), 2)
const v97 = direct(value(symbol("result")), 1)
const v98 = direct(value(symbol("unused")), 1)
const v103 = direct(value(symbol("tag")), 1)
const v104 = direct(value(symbol("type_of")), 2)
const v105 = direct(value(symbol("code")), 1)
const v106 = direct(value(symbol("number")), 2)
const v109 = direct(primitive(symbol("-")))
const v120 = direct(value(symbol("reference")), 1)
const v131 = direct(value(symbol("expect")), 3)
const v160 = direct(value(symbol("quote")), 3)
let v161
const v162 = direct(value(symbol("level_of")), 1)
const v166 = direct(value(symbol("equal")), 3)
const v167 = direct(value(symbol("is_former")), 1)
const v168 = direct(value(symbol("how")), 3)
let v169
const v170 = direct(value(symbol("built")), 1)
const v171 = direct(value(symbol("info")), 1)
const v172 = direct(value(symbol("take")), 2)
const v173 = direct(value(symbol("count")), 1)
const v174 = direct(value(symbol("operands")), 1)
const v179 = direct(value(symbol("made_value")), 4)
const v180 = direct(value(symbol("atom")), 1)
const v184 = direct(value(symbol("unquote")), 2)
const v185 = direct(value(symbol("call")), 3)
let v186
const v187 = direct(value(symbol("argument")), 2)
const v196 = direct(primitive(symbol("null?")))
const v197 = direct(value(symbol("drop")), 2)
const v198 = direct(value(symbol("sort")), 1)
const v199 = direct(value(symbol("domain")), 1)
const v200 = direct(value(symbol("worth")), 1)
const v206 = direct(value(symbol("family")), 1)
const v207 = (v213, v214) => {if (v196(v213) !== false) {return v214} else {return v212(v78(v213), v207(v82(v213), v214))}}, v207f = made(v207, 1)   // append
const v209 = direct(primitive(symbol("eq?")))
const v212 = direct(primitive(symbol("cons")))
return {"remade": v28f, "remake": v27f, "reached": v26f, "remade_operands": v25f, "remaking": v24f, "stuck_cast": v23f, "recast": v22f, "cast": v21f, "equation": v20f, "path_type": v19f, "between": v18f, "coercion": v17f, "end_of": v16f, "flip": v15f, "corner": v14f, "reflexivity": v13f, "path_lambda": v12f, "codes_found": v11f, "body_read": v10f, "one_side": v9f, "path": v8f, "end": v7f, "target": v6f, "origin": v5f, "to_type": v4f, "from_type": v3f, "form": v2f, "paths": v1f}

