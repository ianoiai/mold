// c7e40eb5f78668e72c0ab82199150e665684a033 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v34, v35, v36) => {return list(v34, v35, v36)}, v1f = made(v1, 3)   // operative_value
const v2 = (v37) => {return direct((v38 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v37)}, v2f = made(v2, 1)   // form
const v3 = (v39) => {return direct((v38 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v40 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v39))}, v3f = made(v3, 1)   // operand_type
const v4 = (v41) => {return direct((v38 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v40 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v40 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v41)))}, v4f = made(v4, 1)   // call_type
const v5 = (v42, v43, v44, v45) => {return list(v42, v43, v44, v45)}, v5f = made(v5, 4)   // printed
const v6 = (v46) => {return direct((v38 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v46)}, v6f = made(v6, 1)   // ctx
const v7 = (v47) => {return direct((v38 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v40 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v47))}, v7f = made(v7, 1)   // operand
const v8 = (v48) => {return direct((v38 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v40 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v40 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v48)))}, v8f = made(v8, 1)   // env
const v9 = (v49) => {return direct((v38 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v40 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v40 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(direct((v40 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v49))))}, v9f = made(v9, 1)   // yields
const v10 = (v50, v51, v52) => {if (v53(made((v54) => {return v55(v54, v9(v52))}, 1), v56(3, v52)) !== false) {return v57("ϝ ", v57(v58(v6(v52)), v57(" (", v57(v58(v7(v52)), v57(" : ", v57(v51, v57(") ", v57(v58(v8(v52)), v57(" ⇝ ", v58(v9(v52)))))))))))} else {return (true !== false ? v57(v50, v57(" ⇝ ", v58(v9(v52)))) : undefined)}}, v10f = made(v10, 3)   // operative_text
const v11 = (v59, v60) => {if (v61(v60, 0) !== false) {return list(v59)} else {const v62 = v63(2, v64(v59)); return v65(v66(v63(1, v62)), v11(v63(2, v62), v67(v60, 1)))}}, v11f = made(v11, 2)   // bound_in
const v12 = (v68) => {return list(v69("$"), v68)}, v12f = made(v12, 1)   // environment_type
const v13 = (v70, v71) => {return v72(list("□", v72(list("Π", v12(v70), v73(v74("_"), v71)))))}, v13f = made(v13, 2)   // code_type_in
const v14 = (v75, v76, v77, v78, v79) => {const v80 = (v81, v82, v83) => {return v72(list("Π", v82, v73(v81, v83)))}; return v72(list("⇝", v75, v80(v76, (v84 ??= value(symbol("context_type"))), v80(v77, v13(v76, v75), v80(v78, v12(v76), v79)))))}, v14f = made(v14, 5)   // operative_type
let v91; const v15 = (...a) => (v91 ??= direct(value(symbol("simple_type")), 3))(...a)   // simple_type
const v16 = (v92, v93) => {const v94 = (v102(v103(v93), 5) !== false ? list() : v104(v63(1, v93))); ((() => {const v105 = (v61(v103(v94), 2) !== false ? v53(direct((v106 ??= value(symbol("=="))))(v107(v63(3, v93))), list("→", "⇝")) : false); if (v105 !== false) {return v105} else {return v108(v92, "expected ϝ Γ (c : A) r →")}})()); const v95 = v109(v92, v63(1, v110(v94))); const v96 = v111(v92, v95); const v97 = v112(v92, v63(0, v93), v113(v92, (v84 ??= value(symbol("context_type"))))); const v98 = v112(v114(v97), v66(v94), v113(v114(v97), v13(v115(v97), v116(v95)))); const v99 = v112(v114(v98), v63(2, v93), v113(v114(v98), v12(v115(v97)))); const v100 = v117(v114(v99), v118(4, v93)); const v101 = (v119) => {return v14(v116(v95), v115(v97), v115(v98), v115(v99), v119)}; if (v61(v107(v63(3, v93)), "⇝") !== false) {return v120(v121(v101(v116(v122(v100))), list("U", v123(1, v123(v96, v111(v114(v99), v122(v100)))))), v124(v100))} else {return v120(v121(v125(list(v115(v97), v115(v98), v115(v99)), v116(v122(v100))), v113(v92, v101(v126((v127 ??= value(symbol("type"))), v128(v114(v99), v122(v100)), 0)))), v124(v100))}}, v16f = made(v16, 2)   // operative
const v17 = (v129, v130, v131) => {const v132 = v128(v129, v130); const v133 = v22(v129, v116(v141(v129, v3(v132), v131))); const v134 = v28(v129, v133, list()); const v135 = v142((v143 ??= value(symbol("local"))), v134); const v136 = v19(v129, v22(v129, v126((v127 ??= value(symbol("type"))), v3(v132), 0))); (v53(made((v144) => {return v53(direct((v106 ??= value(symbol("=="))))(v144), v135)}, 1), v136) !== false ? v108(v129, v57("the type of an operand can't depend on a variable in it: ", v145(v3(v132)))) : false); const v137 = v146(v129, "context.hypha"); const v138 = v147(v74("r")); const v139 = v73(v138, v21(v33(v137, v134, v138, list()), v133)); const v140 = list(v148(v129, v31(v137, v134)), v148(v129, v139), v32(v137, v134)); return v121(v149(v116(v130), v140), v150(v4(v132), v142(direct((v151 ??= value(symbol("evaluate"))))(v129), v140)))}, v17f = made(v17, 3)   // operate
const v18 = (v152, v153) => {return v116(v122(v154(v152, list(v74(v153)))))}, v18f = made(v18, 2)   // from
const v19 = (v155, v156) => {return v157(made((v158) => {return v53(made((v159) => {return v61(v26(v159), v158)}, 1), v160(v155))}, 1), v20(v156))}, v19f = made(v19, 2)   // variables
const v20 = (v161) => {if (v61(v162(v161), "symbol") !== false) {return list(v161)} else {if (((() => {const v163 = v164(v161); if (v163 !== false) {return v163} else {return v165(v161)}})()) !== false) {return list()} else {return (true !== false ? v166(v142((v167 ??= value(symbol("symbols"))), v161)) : undefined)}}}, v20f = made(v20, 1)   // symbols
const v21 = (v168, v169) => {if (v61(v162(v169), "symbol") !== false) {return v170(v168, v169)} else {if (((() => {const v171 = v164(v169); if (v171 !== false) {return v171} else {return v165(v169)}})()) !== false) {return v169} else {return (true !== false ? v142(direct((v172 ??= value(symbol("put_in"))))(v168), v169) : undefined)}}}, v21f = made(v21, 2)   // put_in
const v22 = (v173, v174) => {return v21(v166(v142(direct((v175 ??= value(symbol("decided"))))(v173), v19(v173, v174))), v174)}, v22f = made(v22, 2)   // settled
const v23 = (v176, v177) => {const v178 = v24(v176, v177); const v179 = v113(v176, v177); if (v180(v178, v179, v181(v178, v177)) !== false) {return list()} else {return list(v182(v177, v22(v176, v126(v178, v179, 0))))}}, v23f = made(v23, 2)   // decided
const v24 = (v183, v184) => {return v185(v66(v157(made((v186) => {return v61(v26(v186), v184)}, 1), v160(v183))))}, v24f = made(v24, 2)   // local_type
const v25 = (v187, v188) => {return list(v187, v188)}, v25f = made(v25, 2)   // captive
const v26 = (v189) => {return direct((v38 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v189)}, v26f = made(v26, 1)   // local
const v27 = (v190) => {return direct((v38 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v40 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v190))}, v27f = made(v27, 1)   // domain
const v28 = (v191, v192, v193) => {return v29(v191, v19(v191, v192), v193)}, v28f = made(v28, 3)   // captured
const v29 = (v194, v195, v196) => {if (v197(v195) !== false) {return v196} else {if (v53(made((v198) => {return v61(v26(v198), v66(v195))}, 1), v196) !== false) {return v29(v194, v64(v195), v196)} else {return (true !== false ? ((() => {const v199 = v22(v194, v126((v127 ??= value(symbol("type"))), v24(v194, v66(v195)), 0)); ((() => {const v200 = v61(v201(v113(v194, v199)), 0); if (v200 !== false) {return v200} else {return v108(v194, v57("an operand can only use variables of types in U 0, not ", v57(v202(v107(v66(v195))), v57(" : ", v58(v199)))))}})()); return v29(v194, v64(v195), v203(v28(v194, v199, v196), list(v25(v66(v195), v199))))})()) : undefined)}}}, v29f = made(v29, 3)   // captured_each
const v30 = (v204, v205) => {const v206 = v147(v74("y")); return v73(v206, v21(list(v182(v26(v66(v205)), v206)), v31(v204, v64(v205))))}, v30f = made(v30, 2)   // rest_of
const v31 = (v207, v208) => {if (v197(v208) !== false) {return v18(v207, "None")} else {if (v197(v64(v208)) !== false) {return v27(v66(v208))} else {return (true !== false ? list(list(v18(v207, "And"), v27(v66(v208))), v30(v207, v208)) : undefined)}}}, v31f = made(v31, 2)   // context
const v32 = (v209, v210) => {if (v197(v210) !== false) {return v18(v209, "none")} else {if (v197(v64(v210)) !== false) {return v26(v66(v210))} else {return (true !== false ? v149(v18(v209, "and"), list(v27(v66(v210)), v30(v209, v210), v26(v66(v210)), v32(v209, v64(v210)))) : undefined)}}}, v32f = made(v32, 2)   // environment
const v33 = (v211, v212, v213, v214) => {if (v197(v212) !== false) {return v214} else {if (v197(v64(v212)) !== false) {return v203(v214, list(v182(v26(v66(v212)), v213)))} else {return (true !== false ? ((() => {const v215 = (v216) => {return v149(v18(v211, v216), v203(v142(direct((v172 ??= value(symbol("put_in"))))(v214), list(v27(v66(v212)), v30(v211, v212))), list(v213)))}; return v33(v211, v64(v212), v215("second"), v203(v214, list(v182(v26(v66(v212)), v215("first")))))})()) : undefined)}}}, v33f = made(v33, 4)   // projections
let v38
let v40
const v53 = (v217, v218) => {if (v197(v218) !== false) {return false} else {return ((v219) => v219 !== false ? v219 : v53(v217, v64(v218)))(direct(v217)(v66(v218)))}}, v53f = made(v53, 1)   // any
const v55 = direct(value(symbol("mentions")), 2)
const v56 = direct(value(symbol("take")), 2)
const v57 = direct(primitive(symbol("string-append")))
const v58 = direct(value(symbol("text")), 1)
const v61 = direct(primitive(symbol("equal?")))
const v63 = direct(value(symbol("at")), 2)
const v64 = direct(primitive(symbol("cdr")))
const v65 = direct(primitive(symbol("cons")))
const v66 = direct(primitive(symbol("car")))
const v67 = direct(primitive(symbol("-")))
const v69 = direct(value(symbol("reference")), 1)
const v72 = direct(value(symbol("data")), 1)
const v73 = direct(value(symbol("lambda")), 2)
const v74 = direct(primitive(symbol("string->symbol")))
let v84
const v88 = direct(value(symbol("infer")), 4)
const v102 = direct(primitive(symbol("<")))
const v103 = direct(value(symbol("length")), 1)
const v104 = direct(value(symbol("words")), 1)
let v106
const v107 = direct(value(symbol("name")), 1)
const v108 = direct(value(symbol("complain")), 2)
const v109 = direct(value(symbol("group")), 2)
const v110 = direct(value(symbol("last")), 1)
const v111 = direct(value(symbol("level")), 2)
const v112 = direct(value(symbol("assume")), 3)
const v113 = direct(value(symbol("evaluate")), 2)
const v114 = direct(value(symbol("scope")), 1)
const v115 = direct(value(symbol("own")), 1)
const v116 = direct(value(symbol("code")), 1)
const v117 = direct(value(symbol("fruit")), 2)
const v118 = direct(value(symbol("drop")), 2)
const v120 = direct(value(symbol("parsed")), 2)
const v121 = direct(value(symbol("typed")), 2)
const v122 = direct(value(symbol("result")), 1)
const v123 = direct(value(symbol("larger")), 2)
const v124 = direct(value(symbol("unused")), 1)
const v125 = direct(value(symbol("abstracted")), 2)
const v126 = direct(value(symbol("quote")), 3)
let v127
const v128 = direct(value(symbol("type_of")), 2)
const v141 = direct(value(symbol("expect")), 3)
const v142 = (v220, v221) => {if (v197(v221) !== false) {return null} else {return v65(direct(v220)(v66(v221)), v142(v220, v64(v221)))}}, v142f = made(v142, 1)   // map
let v143
const v145 = direct(value(symbol("type_text")), 1)
const v146 = direct(value(symbol("module")), 2)
const v147 = direct(value(symbol("unique")), 1)
const v148 = direct(value(symbol("boxed")), 2)
const v149 = direct(value(symbol("applied")), 2)
const v150 = direct(value(symbol("instance")), 2)
let v151
const v154 = direct(value(symbol("term")), 2)
const v157 = (v222, v223) => {if (v197(v223) !== false) {return null} else {if (direct(v222)(v66(v223)) !== false) {return v65(v66(v223), v157(v222, v64(v223)))} else {if (true !== false) {return v157(v222, v64(v223))} else {return undefined}}}}, v157f = made(v157, 1)   // filter
const v160 = direct(value(symbol("locals")), 1)
const v162 = direct(primitive(symbol("kind")))
const v164 = direct(value(symbol("is_atom")), 1)
const v165 = direct(value(symbol("is_splice")), 1)
const v166 = direct(value(symbol("concat")), 1)
let v167
const v170 = direct(value(symbol("lookup")), 2)
let v172
let v175
const v180 = direct(value(symbol("equal")), 3)
const v181 = direct(value(symbol("variable_of")), 2)
const v182 = direct(value(symbol("renaming")), 2)
const v185 = direct(value(symbol("its_sort")), 1)
const v197 = direct(primitive(symbol("null?")))
const v201 = direct(value(symbol("level_of")), 1)
const v202 = direct(value(symbol("stem")), 1)
const v203 = (v224, v225) => {if (v197(v224) !== false) {return v225} else {return v65(v66(v224), v203(v64(v224), v225))}}, v203f = made(v203, 1)   // append
return {"projections": v33f, "environment": v32f, "context": v31f, "rest_of": v30f, "captured_each": v29f, "captured": v28f, "domain": v27f, "local": v26f, "captive": v25f, "local_type": v24f, "decided": v23f, "settled": v22f, "put_in": v21f, "symbols": v20f, "variables": v19f, "from": v18f, "operate": v17f, "operative": v16f, "operative_type": v14f, "code_type_in": v13f, "environment_type": v12f, "bound_in": v11f, "operative_text": v10f, "yields": v9f, "env": v8f, "operand": v7f, "ctx": v6f, "printed": v5f, "call_type": v4f, "operand_type": v3f, "form": v2f, "operative_value": v1f}

