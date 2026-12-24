// 685b96b0d877c58a3f003ac73ce9a2977705676d digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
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
const v15 = (v85, v86, v87) => {return v88(v85, v86, "U", made((v89) => {return v88(v85, v87, "U", made((v90) => {return v91(((() => {const v92 = v93(v86); const v94 = v93(v87); return v14(v92, v74("G"), v74("c"), v74("r"), v94)})()), list("U", v95(1, v95(v89, v90))))}, 1))}, 1))}, v15f = made(v15, 3)   // simple_type
const v16 = (v96, v97) => {const v98 = (v106(v107(v97), 5) !== false ? list() : v108(v63(1, v97))); ((() => {const v109 = (v61(v107(v98), 2) !== false ? v53(direct((v110 ??= value(symbol("=="))))(v111(v63(3, v97))), list("→", "⇝")) : false); if (v109 !== false) {return v109} else {return v112(v96, "expected ϝ Γ (c : A) r →")}})()); const v99 = v113(v96, v63(1, v114(v98))); const v100 = v115(v96, v99); const v101 = v116(v96, v63(0, v97), v117(v96, (v84 ??= value(symbol("context_type"))))); const v102 = v116(v118(v101), v66(v98), v117(v118(v101), v13(v119(v101), v120(v99)))); const v103 = v116(v118(v102), v63(2, v97), v117(v118(v102), v12(v119(v101)))); const v104 = v121(v118(v103), v122(4, v97)); const v105 = (v123) => {return v14(v120(v99), v119(v101), v119(v102), v119(v103), v123)}; if (v61(v111(v63(3, v97)), "⇝") !== false) {return v124(v91(v105(v120(v125(v104))), list("U", v95(1, v95(v100, v115(v118(v103), v125(v104)))))), v126(v104))} else {return v124(v91(v127(list(v119(v101), v119(v102), v119(v103)), v120(v125(v104))), v117(v96, v105(v128((v129 ??= value(symbol("type"))), v130(v118(v103), v125(v104)), 0)))), v126(v104))}}, v16f = made(v16, 2)   // operative
const v17 = (v131, v132, v133) => {const v134 = v130(v131, v132); const v135 = v22(v131, v120(v143(v131, v3(v134), v133))); const v136 = v28(v131, v135, list()); const v137 = v144((v145 ??= value(symbol("local"))), v136); const v138 = v19(v131, v22(v131, v128((v129 ??= value(symbol("type"))), v3(v134), 0))); (v53(made((v146) => {return v53(direct((v110 ??= value(symbol("=="))))(v146), v137)}, 1), v138) !== false ? v112(v131, v57("the type of an operand can't depend on a variable in it: ", v147(v3(v134)))) : false); const v139 = v148(v131, "context.hypha"); const v140 = v149(v74("r")); const v141 = v73(v140, v21(v33(v139, v136, v140, list()), v135)); const v142 = list(v150(v131, v31(v139, v136)), v150(v131, v141), v32(v139, v136)); return v91(v151(v120(v132), v142), v152(v4(v134), v144(direct((v153 ??= value(symbol("evaluate"))))(v131), v142)))}, v17f = made(v17, 3)   // operate
const v18 = (v154, v155) => {return v120(v125(v156(v154, list(v74(v155)))))}, v18f = made(v18, 2)   // from
const v19 = (v157, v158) => {return v159(made((v160) => {return v53(made((v161) => {return v61(v26(v161), v160)}, 1), v162(v157))}, 1), v20(v158))}, v19f = made(v19, 2)   // variables
const v20 = (v163) => {if (v61(v164(v163), "symbol") !== false) {return list(v163)} else {if (((() => {const v165 = v166(v163); if (v165 !== false) {return v165} else {return v167(v163)}})()) !== false) {return list()} else {return (true !== false ? v168(v144((v169 ??= value(symbol("symbols"))), v163)) : undefined)}}}, v20f = made(v20, 1)   // symbols
const v21 = (v170, v171) => {if (v61(v164(v171), "symbol") !== false) {return v172(v170, v171)} else {if (((() => {const v173 = v166(v171); if (v173 !== false) {return v173} else {return v167(v171)}})()) !== false) {return v171} else {return (true !== false ? v144(direct((v174 ??= value(symbol("put_in"))))(v170), v171) : undefined)}}}, v21f = made(v21, 2)   // put_in
const v22 = (v175, v176) => {return v21(v168(v144(direct((v177 ??= value(symbol("decided"))))(v175), v19(v175, v176))), v176)}, v22f = made(v22, 2)   // settled
const v23 = (v178, v179) => {const v180 = v24(v178, v179); const v181 = v117(v178, v179); if (v182(v180, v181, v183(v180, v179)) !== false) {return list()} else {return list(v184(v179, v22(v178, v128(v180, v181, 0))))}}, v23f = made(v23, 2)   // decided
const v24 = (v185, v186) => {return v187(v66(v159(made((v188) => {return v61(v26(v188), v186)}, 1), v162(v185))))}, v24f = made(v24, 2)   // local_type
const v25 = (v189, v190) => {return list(v189, v190)}, v25f = made(v25, 2)   // captive
const v26 = (v191) => {return direct((v38 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(v191)}, v26f = made(v26, 1)   // local
const v27 = (v192) => {return direct((v38 ??= evaluate(cons(symbol("%runtime"), cons(symbol("head"), null)))))(direct((v40 ??= evaluate(cons(symbol("%runtime"), cons(symbol("tail"), null)))))(v192))}, v27f = made(v27, 1)   // domain
const v28 = (v193, v194, v195) => {return v29(v193, v19(v193, v194), v195)}, v28f = made(v28, 3)   // captured
const v29 = (v196, v197, v198) => {if (v199(v197) !== false) {return v198} else {if (v53(made((v200) => {return v61(v26(v200), v66(v197))}, 1), v198) !== false) {return v29(v196, v64(v197), v198)} else {return (true !== false ? ((() => {const v201 = v22(v196, v128((v129 ??= value(symbol("type"))), v24(v196, v66(v197)), 0)); ((() => {const v202 = v61(v203(v117(v196, v201)), 0); if (v202 !== false) {return v202} else {return v112(v196, v57("an operand can only use variables of types in U 0, not ", v57(v204(v111(v66(v197))), v57(" : ", v58(v201)))))}})()); return v29(v196, v64(v197), v205(v28(v196, v201, v198), list(v25(v66(v197), v201))))})()) : undefined)}}}, v29f = made(v29, 3)   // captured_each
const v30 = (v206, v207) => {const v208 = v149(v74("y")); return v73(v208, v21(list(v184(v26(v66(v207)), v208)), v31(v206, v64(v207))))}, v30f = made(v30, 2)   // rest_of
const v31 = (v209, v210) => {if (v199(v210) !== false) {return v18(v209, "None")} else {if (v199(v64(v210)) !== false) {return v27(v66(v210))} else {return (true !== false ? list(list(v18(v209, "And"), v27(v66(v210))), v30(v209, v210)) : undefined)}}}, v31f = made(v31, 2)   // context
const v32 = (v211, v212) => {if (v199(v212) !== false) {return v18(v211, "none")} else {if (v199(v64(v212)) !== false) {return v26(v66(v212))} else {return (true !== false ? v151(v18(v211, "and"), list(v27(v66(v212)), v30(v211, v212), v26(v66(v212)), v32(v211, v64(v212)))) : undefined)}}}, v32f = made(v32, 2)   // environment
const v33 = (v213, v214, v215, v216) => {if (v199(v214) !== false) {return v216} else {if (v199(v64(v214)) !== false) {return v205(v216, list(v184(v26(v66(v214)), v215)))} else {return (true !== false ? ((() => {const v217 = (v218) => {return v151(v18(v213, v218), v205(v144(direct((v174 ??= value(symbol("put_in"))))(v216), list(v27(v66(v214)), v30(v213, v214))), list(v215)))}; return v33(v213, v64(v214), v217("second"), v205(v216, list(v184(v26(v66(v214)), v217("first")))))})()) : undefined)}}}, v33f = made(v33, 4)   // projections
let v38
let v40
const v53 = (v219, v220) => {if (v199(v220) !== false) {return false} else {return ((v221) => v221 !== false ? v221 : v53(v219, v64(v220)))(direct(v219)(v66(v220)))}}, v53f = made(v53, 1)   // any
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
const v91 = direct(value(symbol("typed")), 2)
const v93 = direct(value(symbol("as_code")), 1)
const v95 = direct(value(symbol("larger")), 2)
const v106 = direct(primitive(symbol("<")))
const v107 = direct(value(symbol("length")), 1)
const v108 = direct(value(symbol("words")), 1)
let v110
const v111 = direct(value(symbol("name")), 1)
const v112 = direct(value(symbol("complain")), 2)
const v113 = direct(value(symbol("group")), 2)
const v114 = direct(value(symbol("last")), 1)
const v115 = direct(value(symbol("level")), 2)
const v116 = direct(value(symbol("assume")), 3)
const v117 = direct(value(symbol("evaluate")), 2)
const v118 = direct(value(symbol("scope")), 1)
const v119 = direct(value(symbol("own")), 1)
const v120 = direct(value(symbol("code")), 1)
const v121 = direct(value(symbol("fruit")), 2)
const v122 = direct(value(symbol("drop")), 2)
const v124 = direct(value(symbol("parsed")), 2)
const v125 = direct(value(symbol("result")), 1)
const v126 = direct(value(symbol("unused")), 1)
const v127 = direct(value(symbol("abstracted")), 2)
const v128 = direct(value(symbol("quote")), 3)
let v129
const v130 = direct(value(symbol("type_of")), 2)
const v143 = direct(value(symbol("expect")), 3)
const v144 = (v222, v223) => {if (v199(v223) !== false) {return null} else {return v65(direct(v222)(v66(v223)), v144(v222, v64(v223)))}}, v144f = made(v144, 1)   // map
let v145
const v147 = direct(value(symbol("type_text")), 1)
const v148 = direct(value(symbol("module")), 2)
const v149 = direct(value(symbol("unique")), 1)
const v150 = direct(value(symbol("boxed")), 2)
const v151 = direct(value(symbol("applied")), 2)
const v152 = direct(value(symbol("instance")), 2)
let v153
const v156 = direct(value(symbol("term")), 2)
const v159 = (v224, v225) => {if (v199(v225) !== false) {return null} else {if (direct(v224)(v66(v225)) !== false) {return v65(v66(v225), v159(v224, v64(v225)))} else {if (true !== false) {return v159(v224, v64(v225))} else {return undefined}}}}, v159f = made(v159, 1)   // filter
const v162 = direct(value(symbol("locals")), 1)
const v164 = direct(primitive(symbol("kind")))
const v166 = direct(value(symbol("is_atom")), 1)
const v167 = direct(value(symbol("is_splice")), 1)
const v168 = direct(value(symbol("concat")), 1)
let v169
const v172 = direct(value(symbol("lookup")), 2)
let v174
let v177
const v182 = direct(value(symbol("equal")), 3)
const v183 = direct(value(symbol("variable_of")), 2)
const v184 = direct(value(symbol("renaming")), 2)
const v187 = direct(value(symbol("its_sort")), 1)
const v199 = direct(primitive(symbol("null?")))
const v203 = direct(value(symbol("level_of")), 1)
const v204 = direct(value(symbol("stem")), 1)
const v205 = (v226, v227) => {if (v199(v226) !== false) {return v227} else {return v65(v66(v226), v205(v64(v226), v227))}}, v205f = made(v205, 1)   // append
return {"projections": v33f, "environment": v32f, "context": v31f, "rest_of": v30f, "captured_each": v29f, "captured": v28f, "domain": v27f, "local": v26f, "captive": v25f, "local_type": v24f, "decided": v23f, "settled": v22f, "put_in": v21f, "symbols": v20f, "variables": v19f, "from": v18f, "operate": v17f, "operative": v16f, "simple_type": v15f, "operative_type": v14f, "code_type_in": v13f, "environment_type": v12f, "bound_in": v11f, "operative_text": v10f, "yields": v9f, "env": v8f, "operand": v7f, "ctx": v6f, "printed": v5f, "call_type": v4f, "operand_type": v3f, "form": v2f, "operative_value": v1f}

