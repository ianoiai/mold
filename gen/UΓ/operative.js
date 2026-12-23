// b5f7b5d81d38df8b94d2deee2c71ac1b921d778e digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v20, v21) => {return v22(list("Π", v20, v23(v24("_"), v21)))}, v1f = made(v1, 2)   // arrow
const v2 = (v25, v26) => {return v22(list("□", v1(list(v27("$"), v25), v26)))}, v2f = made(v2, 2)   // in_context
const v3 = (v28, v29) => {return v22(list("⇝", v28, v29, v22(list("Π", (v30 ??= value(symbol("context_type"))), v23(v24("G"), v1(v2(v24("G"), v28), v1(list(v27("$"), v24("G")), v29)))))))}, v3f = made(v3, 2)   // operative_type
let v37; const v4 = (...a) => (v37 ??= direct(value(symbol("operative_rule")), 3))(...a)   // operative_rule
const v5 = (v38, v39) => {const v40 = (v48(v49(v39), 5) !== false ? list() : v50(v51(1, v39))); ((() => {const v52 = (v53(v49(v40), 2) !== false ? v53(v54(v51(3, v39)), "→") : false); if (v52 !== false) {return v52} else {return v55(v38, "expected ϝ Γ (c : A) r →")}})()); const v41 = v56(v38, v51(1, v57(v40))); v58(v38, v41); const v42 = v59(v38, v51(0, v39), v60(v38, (v30 ??= value(symbol("context_type"))))); const v43 = v59(v51(0, v42), v61(v40), v60(v51(0, v42), v2(v51(1, v42), v62(v41)))); const v44 = v59(v51(0, v43), v51(2, v39), v60(v51(0, v43), list(v27("$"), v51(1, v42)))); const v45 = v63(v51(0, v44), v64(4, v39)); const v46 = v65((v66 ??= value(symbol("type"))), v67(v51(0, v44), v61(v45)), 0); const v47 = list(v51(1, v42), v51(1, v43), v51(1, v44)); (v68(made((v69) => {return v70(v69, v46)}, 1), v47) !== false ? v55(v38, v71("what an operative gives can't have a type that depends on the operand: ", v72(v46))) : false); return list(v73(v74(v47, v62(v61(v45))), v60(v38, v3(v62(v41), v46))), v51(1, v45))}, v5f = made(v5, 2)   // operative
const v6 = (v75, v76, v77) => {const v78 = v67(v75, v76); const v79 = v11(v75, v62(v86(v75, v51(1, v78), v77))); const v80 = v14(v75, v79, list()); const v81 = v87(direct((v88 ??= value(symbol("at"))))(0), v80); const v82 = v8(v75, v11(v75, v65((v66 ??= value(symbol("type"))), v51(1, v78), 0))); (v68(made((v89) => {return v68(direct((v90 ??= value(symbol("=="))))(v89), v81)}, 1), v82) !== false ? v55(v75, v71("the type of an operand can't depend on a variable in it: ", v91(v51(1, v78)))) : false); const v83 = v92(v75, "context.hypha"); const v84 = v93(v24("r")); const v85 = v23(v84, v10(v19(v83, v80, v84, list()), v79)); return v73(v94(v62(v76), list(v95(v75, v17(v83, v80)), v95(v75, v85), v18(v83, v80))), v51(2, v78))}, v6f = made(v6, 3)   // operate
const v7 = (v96, v97) => {return v62(v61(v98(v96, list(v24(v97)))))}, v7f = made(v7, 2)   // from
const v8 = (v99, v100) => {return v101(made((v102) => {return v68(made((v103) => {return v53(v51(0, v103), v102)}, 1), v104(v99))}, 1), v9(v100))}, v8f = made(v8, 2)   // variables
const v9 = (v105) => {if (v53(v106(v105), "symbol") !== false) {return list(v105)} else {if (((() => {const v107 = v108(v105); if (v107 !== false) {return v107} else {return v109(v105)}})()) !== false) {return list()} else {return (true !== false ? v110(v87((v111 ??= value(symbol("symbols"))), v105)) : undefined)}}}, v9f = made(v9, 1)   // symbols
const v10 = (v112, v113) => {if (v53(v106(v113), "symbol") !== false) {return v114(v112, v113)} else {if (((() => {const v115 = v108(v113); if (v115 !== false) {return v115} else {return v109(v113)}})()) !== false) {return v113} else {return (true !== false ? v87(direct((v116 ??= value(symbol("put_in"))))(v112), v113) : undefined)}}}, v10f = made(v10, 2)   // put_in
const v11 = (v117, v118) => {return v10(v110(v87(direct((v119 ??= value(symbol("decided"))))(v117), v8(v117, v118))), v118)}, v11f = made(v11, 2)   // settled
const v12 = (v120, v121) => {const v122 = v13(v120, v121); const v123 = v60(v120, v121); if (v124(v122, v123, v125(v122, v121)) !== false) {return list()} else {return list(list(v121, v11(v120, v65(v122, v123, 0))))}}, v12f = made(v12, 2)   // decided
const v13 = (v126, v127) => {return v51(1, v61(v101(made((v128) => {return v53(v51(0, v128), v127)}, 1), v104(v126))))}, v13f = made(v13, 2)   // local_type
const v14 = (v129, v130, v131) => {return v15(v129, v8(v129, v130), v131)}, v14f = made(v14, 3)   // captured
const v15 = (v132, v133, v134) => {if (v135(v133) !== false) {return v134} else {if (v68(made((v136) => {return v53(v51(0, v136), v61(v133))}, 1), v134) !== false) {return v15(v132, v137(v133), v134)} else {return (true !== false ? ((() => {const v138 = v11(v132, v65((v66 ??= value(symbol("type"))), v13(v132, v61(v133)), 0)); ((() => {const v139 = v53(v140(v60(v132, v138)), 0); if (v139 !== false) {return v139} else {return v55(v132, v71("an operand can only use variables of types in U 0, not ", v71(v141(v54(v61(v133))), v71(" : ", v72(v138)))))}})()); return v15(v132, v137(v133), v142(v14(v132, v138, v134), list(list(v61(v133), v138))))})()) : undefined)}}}, v15f = made(v15, 3)   // captured_each
const v16 = (v143, v144) => {const v145 = v93(v24("y")); return v23(v145, v10(list(list(v51(0, v61(v144)), v145)), v17(v143, v137(v144))))}, v16f = made(v16, 2)   // rest_of
const v17 = (v146, v147) => {if (v135(v147) !== false) {return v7(v146, "None")} else {if (v135(v137(v147)) !== false) {return v51(1, v61(v147))} else {return (true !== false ? list(list(v7(v146, "And"), v51(1, v61(v147))), v16(v146, v147)) : undefined)}}}, v17f = made(v17, 2)   // context
const v18 = (v148, v149) => {if (v135(v149) !== false) {return v7(v148, "none")} else {if (v135(v137(v149)) !== false) {return v51(0, v61(v149))} else {return (true !== false ? v94(v7(v148, "and"), list(v51(1, v61(v149)), v16(v148, v149), v51(0, v61(v149)), v18(v148, v137(v149)))) : undefined)}}}, v18f = made(v18, 2)   // environment
const v19 = (v150, v151, v152, v153) => {if (v135(v151) !== false) {return v153} else {if (v135(v137(v151)) !== false) {return v142(v153, list(list(v51(0, v61(v151)), v152)))} else {return (true !== false ? ((() => {const v154 = (v155) => {return v94(v7(v150, v155), v142(v87(direct((v116 ??= value(symbol("put_in"))))(v153), list(v51(1, v61(v151)), v16(v150, v151))), list(v152)))}; return v19(v150, v137(v151), v154("second"), v142(v153, list(list(v51(0, v61(v151)), v154("first")))))})()) : undefined)}}}, v19f = made(v19, 4)   // projections
const v22 = direct(value(symbol("data")), 1)
const v23 = direct(value(symbol("lambda")), 2)
const v24 = direct(primitive(symbol("string->symbol")))
const v27 = direct(value(symbol("reference")), 1)
let v30
const v34 = direct(value(symbol("infer")), 4)
const v48 = direct(primitive(symbol("<")))
const v49 = direct(value(symbol("length")), 1)
const v50 = direct(value(symbol("words")), 1)
const v51 = direct(value(symbol("at")), 2)
const v53 = direct(primitive(symbol("equal?")))
const v54 = direct(value(symbol("name")), 1)
const v55 = direct(value(symbol("complain")), 2)
const v56 = direct(value(symbol("group")), 2)
const v57 = direct(value(symbol("last")), 1)
const v58 = direct(value(symbol("level")), 2)
const v59 = direct(value(symbol("assume")), 3)
const v60 = direct(value(symbol("evaluate")), 2)
const v61 = direct(primitive(symbol("car")))
const v62 = direct(value(symbol("code")), 1)
const v63 = direct(value(symbol("fruit")), 2)
const v64 = direct(value(symbol("drop")), 2)
const v65 = direct(value(symbol("quote")), 3)
let v66
const v67 = direct(value(symbol("type_of")), 2)
const v68 = (v156, v157) => {if (v135(v157) !== false) {return false} else {return ((v158) => v158 !== false ? v158 : v68(v156, v137(v157)))(direct(v156)(v61(v157)))}}, v68f = made(v68, 1)   // any
const v70 = direct(value(symbol("mentions")), 2)
const v71 = direct(primitive(symbol("string-append")))
const v72 = direct(value(symbol("text")), 1)
const v73 = direct(value(symbol("typed")), 2)
const v74 = direct(value(symbol("abstracted")), 2)
const v86 = direct(value(symbol("expect")), 3)
const v87 = (v159, v160) => {if (v135(v160) !== false) {return null} else {return v161(direct(v159)(v61(v160)), v87(v159, v137(v160)))}}, v87f = made(v87, 1)   // map
let v88
let v90
const v91 = direct(value(symbol("type_text")), 1)
const v92 = direct(value(symbol("module")), 2)
const v93 = direct(value(symbol("unique")), 1)
const v94 = direct(value(symbol("applied")), 2)
const v95 = direct(value(symbol("boxed")), 2)
const v98 = direct(value(symbol("term")), 2)
const v101 = (v162, v163) => {if (v135(v163) !== false) {return null} else {if (direct(v162)(v61(v163)) !== false) {return v161(v61(v163), v101(v162, v137(v163)))} else {if (true !== false) {return v101(v162, v137(v163))} else {return undefined}}}}, v101f = made(v101, 1)   // filter
const v104 = direct(value(symbol("locals")), 1)
const v106 = direct(primitive(symbol("kind")))
const v108 = direct(value(symbol("is_atom")), 1)
const v109 = direct(value(symbol("is_splice")), 1)
const v110 = direct(value(symbol("concat")), 1)
let v111
const v114 = direct(value(symbol("lookup")), 2)
let v116
let v119
const v124 = direct(value(symbol("equal")), 3)
const v125 = direct(value(symbol("variable_of")), 2)
const v135 = direct(primitive(symbol("null?")))
const v137 = direct(primitive(symbol("cdr")))
const v140 = direct(value(symbol("level_of")), 1)
const v141 = direct(value(symbol("stem")), 1)
const v142 = (v164, v165) => {if (v135(v164) !== false) {return v165} else {return v161(v61(v164), v142(v137(v164), v165))}}, v142f = made(v142, 1)   // append
const v161 = direct(primitive(symbol("cons")))
return {"projections": v19f, "environment": v18f, "context": v17f, "rest_of": v16f, "captured_each": v15f, "captured": v14f, "local_type": v13f, "decided": v12f, "settled": v11f, "put_in": v10f, "symbols": v9f, "variables": v8f, "from": v7f, "operate": v6f, "operative": v5f, "operative_type": v3f, "in_context": v2f, "arrow": v1f}

