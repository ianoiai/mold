// 933b5d9a02c6359edaf4c9e7b02548f64d23982b digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v22, v23, v24) => {if (v25(made((v26) => {return v27(v26, v28(3, v24))}, 1), v29(3, v24)) !== false) {return v30("ϝ ", v30(v31(v28(0, v24)), v30(" (", v30(v31(v28(1, v24)), v30(" : ", v30(v23, v30(") ", v30(v31(v28(2, v24)), v30(" ⇝ ", v31(v28(3, v24)))))))))))} else {return (true !== false ? v30(v22, v30(" ⇝ ", v31(v28(3, v24)))) : undefined)}}, v1f = made(v1, 3)   // operative_text
const v2 = (v32, v33) => {if (v34(v33, 0) !== false) {return list(v32)} else {const v35 = v28(2, v36(v32)); return v37(v38(v28(1, v35)), v2(v28(2, v35), v39(v33, 1)))}}, v2f = made(v2, 2)   // bound_in
const v3 = (v40) => {return list(v41("$"), v40)}, v3f = made(v3, 1)   // environment_type
const v4 = (v42, v43) => {return v44(list("□", v44(list("Π", v3(v42), v45(v46("_"), v43)))))}, v4f = made(v4, 2)   // code_type_in
const v5 = (v47, v48, v49, v50, v51) => {const v52 = (v53, v54, v55) => {return v44(list("Π", v54, v45(v53, v55)))}; return v44(list("⇝", v47, v52(v48, (v56 ??= value(symbol("context_type"))), v52(v49, v4(v48, v47), v52(v50, v3(v48), v51)))))}, v5f = made(v5, 5)   // operative_type
const v6 = (v57, v58, v59) => {return v60(v57, v58, "U", made((v61) => {return v60(v57, v59, "U", made((v62) => {return v63(((() => {const v64 = v65(v58); const v66 = v65(v59); return v5(v64, v46("G"), v46("c"), v46("r"), v66)})()), list("U", v67(1, v67(v61, v62))))}, 1))}, 1))}, v6f = made(v6, 3)   // simple_type
const v7 = (v68, v69) => {const v70 = (v78(v79(v69), 5) !== false ? list() : v80(v28(1, v69))); ((() => {const v81 = (v34(v79(v70), 2) !== false ? v25(direct((v82 ??= value(symbol("=="))))(v83(v28(3, v69))), list("→", "⇝")) : false); if (v81 !== false) {return v81} else {return v84(v68, "expected ϝ Γ (c : A) r →")}})()); const v71 = v85(v68, v28(1, v86(v70))); const v72 = v87(v68, v71); const v73 = v88(v68, v28(0, v69), v89(v68, (v56 ??= value(symbol("context_type"))))); const v74 = v88(v28(0, v73), v38(v70), v89(v28(0, v73), v4(v28(1, v73), v90(v71)))); const v75 = v88(v28(0, v74), v28(2, v69), v89(v28(0, v74), v3(v28(1, v73)))); const v76 = v91(v28(0, v75), v92(4, v69)); const v77 = (v93) => {return v5(v90(v71), v28(1, v73), v28(1, v74), v28(1, v75), v93)}; if (v34(v83(v28(3, v69)), "⇝") !== false) {return list(v63(v77(v90(v38(v76))), list("U", v67(1, v67(v72, v87(v28(0, v75), v38(v76)))))), v28(1, v76))} else {return list(v63(v94(list(v28(1, v73), v28(1, v74), v28(1, v75)), v90(v38(v76))), v89(v68, v77(v95((v96 ??= value(symbol("type"))), v97(v28(0, v75), v38(v76)), 0)))), v28(1, v76))}}, v7f = made(v7, 2)   // operative
const v8 = (v98, v99, v100) => {const v101 = v97(v98, v99); const v102 = v13(v98, v90(v110(v98, v28(1, v101), v100))); const v103 = v16(v98, v102, list()); const v104 = v111(direct((v112 ??= value(symbol("at"))))(0), v103); const v105 = v10(v98, v13(v98, v95((v96 ??= value(symbol("type"))), v28(1, v101), 0))); (v25(made((v113) => {return v25(direct((v82 ??= value(symbol("=="))))(v113), v104)}, 1), v105) !== false ? v84(v98, v30("the type of an operand can't depend on a variable in it: ", v114(v28(1, v101)))) : false); const v106 = v115(v98, "context.hypha"); const v107 = v116(v46("r")); const v108 = v45(v107, v12(v21(v106, v103, v107, list()), v102)); const v109 = list(v117(v98, v19(v106, v103)), v117(v98, v108), v20(v106, v103)); return v63(v118(v90(v99), v109), v119(v28(2, v101), v111(direct((v120 ??= value(symbol("evaluate"))))(v98), v109)))}, v8f = made(v8, 3)   // operate
const v9 = (v121, v122) => {return v90(v38(v123(v121, list(v46(v122)))))}, v9f = made(v9, 2)   // from
const v10 = (v124, v125) => {return v126(made((v127) => {return v25(made((v128) => {return v34(v28(0, v128), v127)}, 1), v129(v124))}, 1), v11(v125))}, v10f = made(v10, 2)   // variables
const v11 = (v130) => {if (v34(v131(v130), "symbol") !== false) {return list(v130)} else {if (((() => {const v132 = v133(v130); if (v132 !== false) {return v132} else {return v134(v130)}})()) !== false) {return list()} else {return (true !== false ? v135(v111((v136 ??= value(symbol("symbols"))), v130)) : undefined)}}}, v11f = made(v11, 1)   // symbols
const v12 = (v137, v138) => {if (v34(v131(v138), "symbol") !== false) {return v139(v137, v138)} else {if (((() => {const v140 = v133(v138); if (v140 !== false) {return v140} else {return v134(v138)}})()) !== false) {return v138} else {return (true !== false ? v111(direct((v141 ??= value(symbol("put_in"))))(v137), v138) : undefined)}}}, v12f = made(v12, 2)   // put_in
const v13 = (v142, v143) => {return v12(v135(v111(direct((v144 ??= value(symbol("decided"))))(v142), v10(v142, v143))), v143)}, v13f = made(v13, 2)   // settled
const v14 = (v145, v146) => {const v147 = v15(v145, v146); const v148 = v89(v145, v146); if (v149(v147, v148, v150(v147, v146)) !== false) {return list()} else {return list(list(v146, v13(v145, v95(v147, v148, 0))))}}, v14f = made(v14, 2)   // decided
const v15 = (v151, v152) => {return v28(1, v38(v126(made((v153) => {return v34(v28(0, v153), v152)}, 1), v129(v151))))}, v15f = made(v15, 2)   // local_type
const v16 = (v154, v155, v156) => {return v17(v154, v10(v154, v155), v156)}, v16f = made(v16, 3)   // captured
const v17 = (v157, v158, v159) => {if (v160(v158) !== false) {return v159} else {if (v25(made((v161) => {return v34(v28(0, v161), v38(v158))}, 1), v159) !== false) {return v17(v157, v36(v158), v159)} else {return (true !== false ? ((() => {const v162 = v13(v157, v95((v96 ??= value(symbol("type"))), v15(v157, v38(v158)), 0)); ((() => {const v163 = v34(v164(v89(v157, v162)), 0); if (v163 !== false) {return v163} else {return v84(v157, v30("an operand can only use variables of types in U 0, not ", v30(v165(v83(v38(v158))), v30(" : ", v31(v162)))))}})()); return v17(v157, v36(v158), v166(v16(v157, v162, v159), list(list(v38(v158), v162))))})()) : undefined)}}}, v17f = made(v17, 3)   // captured_each
const v18 = (v167, v168) => {const v169 = v116(v46("y")); return v45(v169, v12(list(list(v28(0, v38(v168)), v169)), v19(v167, v36(v168))))}, v18f = made(v18, 2)   // rest_of
const v19 = (v170, v171) => {if (v160(v171) !== false) {return v9(v170, "None")} else {if (v160(v36(v171)) !== false) {return v28(1, v38(v171))} else {return (true !== false ? list(list(v9(v170, "And"), v28(1, v38(v171))), v18(v170, v171)) : undefined)}}}, v19f = made(v19, 2)   // context
const v20 = (v172, v173) => {if (v160(v173) !== false) {return v9(v172, "none")} else {if (v160(v36(v173)) !== false) {return v28(0, v38(v173))} else {return (true !== false ? v118(v9(v172, "and"), list(v28(1, v38(v173)), v18(v172, v173), v28(0, v38(v173)), v20(v172, v36(v173)))) : undefined)}}}, v20f = made(v20, 2)   // environment
const v21 = (v174, v175, v176, v177) => {if (v160(v175) !== false) {return v177} else {if (v160(v36(v175)) !== false) {return v166(v177, list(list(v28(0, v38(v175)), v176)))} else {return (true !== false ? ((() => {const v178 = (v179) => {return v118(v9(v174, v179), v166(v111(direct((v141 ??= value(symbol("put_in"))))(v177), list(v28(1, v38(v175)), v18(v174, v175))), list(v176)))}; return v21(v174, v36(v175), v178("second"), v166(v177, list(list(v28(0, v38(v175)), v178("first")))))})()) : undefined)}}}, v21f = made(v21, 4)   // projections
const v25 = (v180, v181) => {if (v160(v181) !== false) {return false} else {return ((v182) => v182 !== false ? v182 : v25(v180, v36(v181)))(direct(v180)(v38(v181)))}}, v25f = made(v25, 1)   // any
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
const v63 = direct(value(symbol("typed")), 2)
const v65 = direct(value(symbol("as_code")), 1)
const v67 = direct(value(symbol("larger")), 2)
const v78 = direct(primitive(symbol("<")))
const v79 = direct(value(symbol("length")), 1)
const v80 = direct(value(symbol("words")), 1)
let v82
const v83 = direct(value(symbol("name")), 1)
const v84 = direct(value(symbol("complain")), 2)
const v85 = direct(value(symbol("group")), 2)
const v86 = direct(value(symbol("last")), 1)
const v87 = direct(value(symbol("level")), 2)
const v88 = direct(value(symbol("assume")), 3)
const v89 = direct(value(symbol("evaluate")), 2)
const v90 = direct(value(symbol("code")), 1)
const v91 = direct(value(symbol("fruit")), 2)
const v92 = direct(value(symbol("drop")), 2)
const v94 = direct(value(symbol("abstracted")), 2)
const v95 = direct(value(symbol("quote")), 3)
let v96
const v97 = direct(value(symbol("type_of")), 2)
const v110 = direct(value(symbol("expect")), 3)
const v111 = (v183, v184) => {if (v160(v184) !== false) {return null} else {return v37(direct(v183)(v38(v184)), v111(v183, v36(v184)))}}, v111f = made(v111, 1)   // map
let v112
const v114 = direct(value(symbol("type_text")), 1)
const v115 = direct(value(symbol("module")), 2)
const v116 = direct(value(symbol("unique")), 1)
const v117 = direct(value(symbol("boxed")), 2)
const v118 = direct(value(symbol("applied")), 2)
const v119 = direct(value(symbol("instance")), 2)
let v120
const v123 = direct(value(symbol("term")), 2)
const v126 = (v185, v186) => {if (v160(v186) !== false) {return null} else {if (direct(v185)(v38(v186)) !== false) {return v37(v38(v186), v126(v185, v36(v186)))} else {if (true !== false) {return v126(v185, v36(v186))} else {return undefined}}}}, v126f = made(v126, 1)   // filter
const v129 = direct(value(symbol("locals")), 1)
const v131 = direct(primitive(symbol("kind")))
const v133 = direct(value(symbol("is_atom")), 1)
const v134 = direct(value(symbol("is_splice")), 1)
const v135 = direct(value(symbol("concat")), 1)
let v136
const v139 = direct(value(symbol("lookup")), 2)
let v141
let v144
const v149 = direct(value(symbol("equal")), 3)
const v150 = direct(value(symbol("variable_of")), 2)
const v160 = direct(primitive(symbol("null?")))
const v164 = direct(value(symbol("level_of")), 1)
const v165 = direct(value(symbol("stem")), 1)
const v166 = (v187, v188) => {if (v160(v187) !== false) {return v188} else {return v37(v38(v187), v166(v36(v187), v188))}}, v166f = made(v166, 1)   // append
return {"projections": v21f, "environment": v20f, "context": v19f, "rest_of": v18f, "captured_each": v17f, "captured": v16f, "local_type": v15f, "decided": v14f, "settled": v13f, "put_in": v12f, "symbols": v11f, "variables": v10f, "from": v9f, "operate": v8f, "operative": v7f, "simple_type": v6f, "operative_type": v5f, "code_type_in": v4f, "environment_type": v3f, "bound_in": v2f, "operative_text": v1f}

