// 87f810cbc2d6f786ebb548277caf7f0e1eb0bcc8 digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v22, v23, v24) => {if (v25(made((v26) => {return v27(v26, v28(3, v24))}, 1), v29(3, v24)) !== false) {return v30("ϝ ", v30(v31(v28(0, v24)), v30(" (", v30(v31(v28(1, v24)), v30(" : ", v30(v23, v30(") ", v30(v31(v28(2, v24)), v30(" ⇝ ", v31(v28(3, v24)))))))))))} else {return (true !== false ? v30(v22, v30(" ⇝ ", v31(v28(3, v24)))) : undefined)}}, v1f = made(v1, 3)   // operative_text
const v2 = (v32, v33) => {if (v34(v33, 0) !== false) {return list(v32)} else {const v35 = v28(2, v36(v32)); return v37(v38(v28(1, v35)), v2(v28(2, v35), v39(v33, 1)))}}, v2f = made(v2, 2)   // bound_in
const v3 = (v40) => {return list(v41("$"), v40)}, v3f = made(v3, 1)   // environment_type
const v4 = (v42, v43) => {return v44(list("□", v44(list("Π", v3(v42), v45(v46("_"), v43)))))}, v4f = made(v4, 2)   // code_type_in
const v5 = (v47, v48, v49, v50, v51) => {const v52 = (v53, v54, v55) => {return v44(list("Π", v54, v45(v53, v55)))}; return v44(list("⇝", v47, v52(v48, (v56 ??= value(symbol("context_type"))), v52(v49, v4(v48, v47), v52(v50, v3(v48), v51)))))}, v5f = made(v5, 5)   // operative_type
let v63; const v6 = (...a) => (v63 ??= direct(value(symbol("simple_type")), 3))(...a)   // simple_type
const v7 = (v64, v65) => {const v66 = (v74(v75(v65), 5) !== false ? list() : v76(v28(1, v65))); ((() => {const v77 = (v34(v75(v66), 2) !== false ? v25(direct((v78 ??= value(symbol("=="))))(v79(v28(3, v65))), list("→", "⇝")) : false); if (v77 !== false) {return v77} else {return v80(v64, "expected ϝ Γ (c : A) r →")}})()); const v67 = v81(v64, v28(1, v82(v66))); const v68 = v83(v64, v67); const v69 = v84(v64, v28(0, v65), v85(v64, (v56 ??= value(symbol("context_type"))))); const v70 = v84(v28(0, v69), v38(v66), v85(v28(0, v69), v4(v28(1, v69), v86(v67)))); const v71 = v84(v28(0, v70), v28(2, v65), v85(v28(0, v70), v3(v28(1, v69)))); const v72 = v87(v28(0, v71), v88(4, v65)); const v73 = (v89) => {return v5(v86(v67), v28(1, v69), v28(1, v70), v28(1, v71), v89)}; if (v34(v79(v28(3, v65)), "⇝") !== false) {return list(v90(v73(v86(v38(v72))), list("U", v91(1, v91(v68, v83(v28(0, v71), v38(v72)))))), v28(1, v72))} else {return list(v90(v92(list(v28(1, v69), v28(1, v70), v28(1, v71)), v86(v38(v72))), v85(v64, v73(v93((v94 ??= value(symbol("type"))), v95(v28(0, v71), v38(v72)), 0)))), v28(1, v72))}}, v7f = made(v7, 2)   // operative
const v8 = (v96, v97, v98) => {const v99 = v95(v96, v97); const v100 = v13(v96, v86(v108(v96, v28(1, v99), v98))); const v101 = v16(v96, v100, list()); const v102 = v109(direct((v110 ??= value(symbol("at"))))(0), v101); const v103 = v10(v96, v13(v96, v93((v94 ??= value(symbol("type"))), v28(1, v99), 0))); (v25(made((v111) => {return v25(direct((v78 ??= value(symbol("=="))))(v111), v102)}, 1), v103) !== false ? v80(v96, v30("the type of an operand can't depend on a variable in it: ", v112(v28(1, v99)))) : false); const v104 = v113(v96, "context.hypha"); const v105 = v114(v46("r")); const v106 = v45(v105, v12(v21(v104, v101, v105, list()), v100)); const v107 = list(v115(v96, v19(v104, v101)), v115(v96, v106), v20(v104, v101)); return v90(v116(v86(v97), v107), v117(v28(2, v99), v109(direct((v118 ??= value(symbol("evaluate"))))(v96), v107)))}, v8f = made(v8, 3)   // operate
const v9 = (v119, v120) => {return v86(v38(v121(v119, list(v46(v120)))))}, v9f = made(v9, 2)   // from
const v10 = (v122, v123) => {return v124(made((v125) => {return v25(made((v126) => {return v34(v28(0, v126), v125)}, 1), v127(v122))}, 1), v11(v123))}, v10f = made(v10, 2)   // variables
const v11 = (v128) => {if (v34(v129(v128), "symbol") !== false) {return list(v128)} else {if (((() => {const v130 = v131(v128); if (v130 !== false) {return v130} else {return v132(v128)}})()) !== false) {return list()} else {return (true !== false ? v133(v109((v134 ??= value(symbol("symbols"))), v128)) : undefined)}}}, v11f = made(v11, 1)   // symbols
const v12 = (v135, v136) => {if (v34(v129(v136), "symbol") !== false) {return v137(v135, v136)} else {if (((() => {const v138 = v131(v136); if (v138 !== false) {return v138} else {return v132(v136)}})()) !== false) {return v136} else {return (true !== false ? v109(direct((v139 ??= value(symbol("put_in"))))(v135), v136) : undefined)}}}, v12f = made(v12, 2)   // put_in
const v13 = (v140, v141) => {return v12(v133(v109(direct((v142 ??= value(symbol("decided"))))(v140), v10(v140, v141))), v141)}, v13f = made(v13, 2)   // settled
const v14 = (v143, v144) => {const v145 = v15(v143, v144); const v146 = v85(v143, v144); if (v147(v145, v146, v148(v145, v144)) !== false) {return list()} else {return list(list(v144, v13(v143, v93(v145, v146, 0))))}}, v14f = made(v14, 2)   // decided
const v15 = (v149, v150) => {return v28(1, v38(v124(made((v151) => {return v34(v28(0, v151), v150)}, 1), v127(v149))))}, v15f = made(v15, 2)   // local_type
const v16 = (v152, v153, v154) => {return v17(v152, v10(v152, v153), v154)}, v16f = made(v16, 3)   // captured
const v17 = (v155, v156, v157) => {if (v158(v156) !== false) {return v157} else {if (v25(made((v159) => {return v34(v28(0, v159), v38(v156))}, 1), v157) !== false) {return v17(v155, v36(v156), v157)} else {return (true !== false ? ((() => {const v160 = v13(v155, v93((v94 ??= value(symbol("type"))), v15(v155, v38(v156)), 0)); ((() => {const v161 = v34(v162(v85(v155, v160)), 0); if (v161 !== false) {return v161} else {return v80(v155, v30("an operand can only use variables of types in U 0, not ", v30(v163(v79(v38(v156))), v30(" : ", v31(v160)))))}})()); return v17(v155, v36(v156), v164(v16(v155, v160, v157), list(list(v38(v156), v160))))})()) : undefined)}}}, v17f = made(v17, 3)   // captured_each
const v18 = (v165, v166) => {const v167 = v114(v46("y")); return v45(v167, v12(list(list(v28(0, v38(v166)), v167)), v19(v165, v36(v166))))}, v18f = made(v18, 2)   // rest_of
const v19 = (v168, v169) => {if (v158(v169) !== false) {return v9(v168, "None")} else {if (v158(v36(v169)) !== false) {return v28(1, v38(v169))} else {return (true !== false ? list(list(v9(v168, "And"), v28(1, v38(v169))), v18(v168, v169)) : undefined)}}}, v19f = made(v19, 2)   // context
const v20 = (v170, v171) => {if (v158(v171) !== false) {return v9(v170, "none")} else {if (v158(v36(v171)) !== false) {return v28(0, v38(v171))} else {return (true !== false ? v116(v9(v170, "and"), list(v28(1, v38(v171)), v18(v170, v171), v28(0, v38(v171)), v20(v170, v36(v171)))) : undefined)}}}, v20f = made(v20, 2)   // environment
const v21 = (v172, v173, v174, v175) => {if (v158(v173) !== false) {return v175} else {if (v158(v36(v173)) !== false) {return v164(v175, list(list(v28(0, v38(v173)), v174)))} else {return (true !== false ? ((() => {const v176 = (v177) => {return v116(v9(v172, v177), v164(v109(direct((v139 ??= value(symbol("put_in"))))(v175), list(v28(1, v38(v173)), v18(v172, v173))), list(v174)))}; return v21(v172, v36(v173), v176("second"), v164(v175, list(list(v28(0, v38(v173)), v176("first")))))})()) : undefined)}}}, v21f = made(v21, 4)   // projections
const v25 = (v178, v179) => {if (v158(v179) !== false) {return false} else {return ((v180) => v180 !== false ? v180 : v25(v178, v36(v179)))(direct(v178)(v38(v179)))}}, v25f = made(v25, 1)   // any
const v27 = direct(value(symbol("mentions")), 2)
const v28 = direct(value(symbol("at")), 2)
const v29 = direct(value(symbol("take")), 2)
const v30 = direct(primitive(symbol("string-append")))
const v31 = direct(value(symbol("text")), 1)
const v34 = direct(primitive(symbol("equal?")))
const v36 = direct(primitive(symbol("cdr")))
const v37 = direct(primitive(symbol("cons")))
const v38 = direct(primitive(symbol("car")))
const v39 = direct(primitive(symbol("-")))
const v41 = direct(value(symbol("reference")), 1)
const v44 = direct(value(symbol("data")), 1)
const v45 = direct(value(symbol("lambda")), 2)
const v46 = direct(primitive(symbol("string->symbol")))
let v56
const v60 = direct(value(symbol("infer")), 4)
const v74 = direct(primitive(symbol("<")))
const v75 = direct(value(symbol("length")), 1)
const v76 = direct(value(symbol("words")), 1)
let v78
const v79 = direct(value(symbol("name")), 1)
const v80 = direct(value(symbol("complain")), 2)
const v81 = direct(value(symbol("group")), 2)
const v82 = direct(value(symbol("last")), 1)
const v83 = direct(value(symbol("level")), 2)
const v84 = direct(value(symbol("assume")), 3)
const v85 = direct(value(symbol("evaluate")), 2)
const v86 = direct(value(symbol("code")), 1)
const v87 = direct(value(symbol("fruit")), 2)
const v88 = direct(value(symbol("drop")), 2)
const v90 = direct(value(symbol("typed")), 2)
const v91 = direct(value(symbol("larger")), 2)
const v92 = direct(value(symbol("abstracted")), 2)
const v93 = direct(value(symbol("quote")), 3)
let v94
const v95 = direct(value(symbol("type_of")), 2)
const v108 = direct(value(symbol("expect")), 3)
const v109 = (v181, v182) => {if (v158(v182) !== false) {return null} else {return v37(direct(v181)(v38(v182)), v109(v181, v36(v182)))}}, v109f = made(v109, 1)   // map
let v110
const v112 = direct(value(symbol("type_text")), 1)
const v113 = direct(value(symbol("module")), 2)
const v114 = direct(value(symbol("unique")), 1)
const v115 = direct(value(symbol("boxed")), 2)
const v116 = direct(value(symbol("applied")), 2)
const v117 = direct(value(symbol("instance")), 2)
let v118
const v121 = direct(value(symbol("term")), 2)
const v124 = (v183, v184) => {if (v158(v184) !== false) {return null} else {if (direct(v183)(v38(v184)) !== false) {return v37(v38(v184), v124(v183, v36(v184)))} else {if (true !== false) {return v124(v183, v36(v184))} else {return undefined}}}}, v124f = made(v124, 1)   // filter
const v127 = direct(value(symbol("locals")), 1)
const v129 = direct(primitive(symbol("kind")))
const v131 = direct(value(symbol("is_atom")), 1)
const v132 = direct(value(symbol("is_splice")), 1)
const v133 = direct(value(symbol("concat")), 1)
let v134
const v137 = direct(value(symbol("lookup")), 2)
let v139
let v142
const v147 = direct(value(symbol("equal")), 3)
const v148 = direct(value(symbol("variable_of")), 2)
const v158 = direct(primitive(symbol("null?")))
const v162 = direct(value(symbol("level_of")), 1)
const v163 = direct(value(symbol("stem")), 1)
const v164 = (v185, v186) => {if (v158(v185) !== false) {return v186} else {return v37(v38(v185), v164(v36(v185), v186))}}, v164f = made(v164, 1)   // append
return {"projections": v21f, "environment": v20f, "context": v19f, "rest_of": v18f, "captured_each": v17f, "captured": v16f, "local_type": v15f, "decided": v14f, "settled": v13f, "put_in": v12f, "symbols": v11f, "variables": v10f, "from": v9f, "operate": v8f, "operative": v7f, "operative_type": v5f, "code_type_in": v4f, "environment_type": v3f, "bound_in": v2f, "operative_text": v1f}

