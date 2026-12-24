// bb7940354e585f93d42df6644cf68c6bcdf655ce digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v25, v26) => {if (v27(v25) !== false) {return v28("missing body", v26)} else {if (v29(v30, v31(v25)) !== false) {return v32(v33(v31(v25)), v26)} else {if (v29(v34, v31(v25)) !== false) {return v2(v33(v31(v25)), v26)} else {if (true !== false) {return v35(v33(v25), v26)} else {return undefined}}}}}, v1f = made(v1, 1)   // body
const v2 = (v36, v37) => {const v38 = v36; const v39 = v31(v38), v40 = v33(v38); const v41 = v31(v39), v42 = v33(v39); const v43 = v31(v42), v44 = v33(v42); const v45 = v31(v43), v46 = v33(v43); const v47 = v31(v46), v48 = v33(v46); v49(v50, v47, v37); const v51 = v52(v53, v48); const v54 = v31(v51), v55 = v33(v51); return v56(list(v57, v35(v54, v37), v1(v55, v37)), (v27(v40) !== false ? null : list(v2(v40, v37))))}, v2f = made(v2, 1)   // guards
const v3 = (v58, v59, v60) => {const v61 = v62(v60); v63(made((v64) => {return v65(v64, v61)}, 1), v58); return v4(v58, v1(v59, v61))}, v3f = made(v3, 1)   // function
const v4 = (v66, v67) => {if (v27(v66) !== false) {return v67} else {return list(v68, list(v31(v66)), v4(v33(v66), v67))}}, v4f = made(v4, 1)   // curried
const v5 = (v69, v70) => {return v71(v69, v70, value(symbol("hypha")))}, v5f = made(v5, 1)   // keyword
const v6 = (v72, v73) => {if (v74(v33(v72)) !== false) {return list(v75, list(v31(v72)), v76(v72), v73)} else {return list(v75, list(v31(v72)), v77, v6(v33(v72), v73))}}, v6f = made(v6, 1)   // operative
const v7 = (v78, v79, v80) => {if (v27(v78) !== false) {return v81(null, v79)} else {const v82 = v83((v27(v79) !== false ? v79 : list(v31(v79))), v80); const v84 = v31(v82), v85 = v33(v82); const v86 = v7(v33(v78), v33(v79), v80); const v87 = v31(v86), v88 = v33(v86); return v81(v81(list(v68, null, v84), v87), v88)}}, v7f = made(v7, 1)   // delayed
let v90; const v8 = (...a) => (v90 ??= direct(value(symbol("by-function")), 1))(...a)   // by-function
const v9 = (v91) => {return made((v92, v93) => {v94(list(v81(v91, v63(made((v95) => {if (v96(v95) !== false) {return v97(v95, v93)} else {return v95}}, 1), v92))), v93); return made(() => {return null}, 1)}, 1)}, v9f = made(v9, 1)   // recorder
const v10 = (v98) => {const v99 = v62(value(symbol("runtime"))); v100(v99, v101, v98); v100(v99, v102, made((v103) => {return list(v104, v98, v105(v103))}, 1)); v100(v99, v106, v21(made((v107, v108) => {return v11(v14(v109(v98, v108)), v107)}, 1))); return v99}, v10f = made(v10, 1)   // own
const v11 = (v110, v113) => {const v111 = v31(v110), v112 = v33(v110); const v114 = v62(v111); v100(v114, v115, v62(v112)); v100(v114, v116, v62(v117(v116, v111))); v49(v118, v119(v118, v113), v114); v49(v50, v119(v50, v113), v114); return v114}, v11f = made(v11, 1)   // inside-of
const v12 = (v120, v121) => {return v49(v122, v123(v119(v122, v121), v120), v121)}, v12f = made(v12, 1)   // depend
const v13 = (v124, v125) => {const v126 = v14(v109(v119(v118, v125), v124)); v12(v119(v127, v31(v126)), v125); return v126}, v13f = made(v13, 1)   // load-for
const v14 = (v128) => {const v129 = v105(v128); if (v130(v129, value(symbol("loaded"))) !== false) {return v117(v129, value(symbol("loaded")))} else {const v131 = ((v132) => v132 !== false ? v132 : v17(v128))(v18(v128)); const v133 = v31(v131), v134 = v33(v131); const v135 = v62(v10(v128)); v63(made((v136) => {return v117(v136, v135)}, 1), v134); v100(value(symbol("loaded")), v129, v81(v133, v135)); return v81(v133, v135)}}, v14f = made(v14, 1)   // load-hypha
const v15 = (v137) => {const v138 = v139(value(symbol("hypha")), value(symbol("runtime")), v137); v49(v122, "", v138); return v138}, v15f = made(v15, 1)   // file-scope
const v16 = (v140, v141) => {v49(v127, v142(v123(v119(v122, v141), v143(v140))), v141); return v119(v127, v141)}, v16f = made(v16, 1)   // stamped
const v17 = (v144) => {const v145 = v15(v144); const v146 = v147(v148(v144), v145); v16(v144, v145); return v81(v145, v146)}, v17f = made(v17, 1)   // translate
const v18 = (v149) => {const v150 = v151(v149); if (v152(v150) !== false) {return false} else {const v153 = v154(v150); const v155 = v31(v153), v156 = v33(v153); const v157 = v31(v156), v158 = v33(v156); const v159 = v15(v149); v63(made((v160) => {return v161(v160, v159)}, 1), v157); v63(made((v162) => {return v163(v162, v159)}, 1), v158); if (v164(v155, v16(v149, v159)) !== false) {return v81(v159, v165(v149, v150, v158))} else {return false}}}, v18f = made(v18, 1)   // kept
const v19 = (v166, v167) => {return v63(made((v168) => {const v169 = v31(v168), v170 = v33(v168); const v171 = v31(v170), v172 = v33(v170); return v56(list(v169, v171), (((v173) => v173 !== false ? v173 : v164(v31(v172), v174))(v164(v31(v172), v175)) !== false ? v31(v52(v53, v172)) : v172))}, 1), v176(made((v177) => {const v178 = v31(v177), v179 = v33(v177); const v180 = v31(v179), v181 = v33(v179); return ((v182) => v182 !== false ? v182 : v183(v31(v181), value(symbol("hypha"))))(v183(v31(v181), v167))}, 1), v148(v166)))}, v19f = made(v19, 1)   // declarations
const v20 = (v184, v185) => {if (v27(v185) !== false) {return false} else {return ((v186) => v186 !== false ? v186 : v20(v184, v33(v185)))(direct(v184)(v31(v185)))}}, v20f = made(v20, 1)   // any
const v21 = (v187) => {return v188(v187, 2)}, v21f = made(v21, 1)   // two
const v22 = (v189) => {return v188(v189, 3)}, v22f = made(v22, 1)   // three
const v23 = (v190, v191) => {if (v27(v190) !== false) {return value(symbol("void"))} else {v117(v31(v190), v191); return v23(v33(v190), v191)}}, v23f = made(v23, 1)   // body-in
const v24 = (v193, v194) => {const v195 = v31(v194), v196 = v33(v194); if (v27(v196) !== false) {return v117(v195, v33(v14(v193)))} else {return v24(v109(v193, v195), v196)}}, v24f = made(v24, 1)   // named-in
const v27 = direct(primitive(symbol("null?")))
const v28 = direct(value(symbol("oops")), 1)
const v29 = direct(value(symbol("is")), 1)
const v30 = symbol("block")
const v31 = direct(primitive(symbol("car")))
const v32 = direct(value(symbol("scoped")), 1)
const v33 = direct(primitive(symbol("cdr")))
const v34 = symbol("alts")
const v35 = direct(value(symbol("expression")), 1)
const v49 = direct(value(symbol("set")), 1)
const v50 = symbol("line")
const v52 = direct(value(symbol("split")), 1)
const v53 = symbol("=")
const v56 = (v197, v198) => {if (v27(v197) !== false) {return v198} else {return v81(v31(v197), v56(v33(v197), v198))}}, v56f = made(v56, 1)   // append
const v57 = symbol("%if")
const v62 = direct(primitive(symbol("extend")))
const v63 = (v199, v200) => {if (v27(v200) !== false) {return null} else {return v81(direct(v199)(v31(v200)), v63(v199, v33(v200)))}}, v63f = made(v63, 1)   // map
const v65 = direct(value(symbol("variable")), 1)
const v68 = symbol("%λ")
const v71 = direct(value(symbol("declare")), 1)
const v74 = direct(value(symbol("one?")), 1)
const v75 = symbol("%ϝ")
const v76 = direct(value(symbol("second")), 1)
const v77 = symbol("_")
const v81 = direct(primitive(symbol("cons")))
const v83 = direct(value(symbol("primary")), 1)
const v94 = direct(value(symbol("add-facts")), 1)
const v96 = direct(primitive(symbol("symbol?")))
const v97 = direct(value(symbol("id")), 1)
const v100 = direct(value(symbol("put")), 1)
const v101 = symbol("%here")
const v102 = symbol("reference")
const v104 = symbol("%from")
const v105 = direct(primitive(symbol("string->symbol")))
const v106 = symbol("module")
const v109 = direct(value(symbol("beside")), 1)
const v115 = symbol("%values")
const v116 = symbol("%file")
const v117 = direct(primitive(symbol("eval")))
const v118 = symbol("name")
const v119 = direct(value(symbol("get")), 1)
const v122 = symbol("uses")
const v123 = direct(primitive(symbol("string-append")))
const v127 = symbol("stamp")
const v130 = direct(primitive(symbol("bound?")))
const v139 = direct(value(symbol("new-scope")), 1)
const v142 = direct(value(symbol("digest")), 1)
const v143 = direct(value(symbol("file-text")), 1)
const v147 = direct(value(symbol("stage")), 1)
const v148 = direct(value(symbol("parse-file")), 1)
const v151 = direct(value(symbol("generated")), 1)
const v152 = (v201) => {return v164(v201, false)}, v152f = made(v152, 1)   // not
const v154 = direct(primitive(symbol("read")))
const v161 = direct(value(symbol("announce")), 1)
const v163 = direct(value(symbol("record")), 1)
const v164 = direct(primitive(symbol("eq?")))
const v165 = direct(value(symbol("compiled")), 1)
const v174 = symbol("macro")
const v175 = symbol("def")
const v176 = direct(value(symbol("filter")), 1)
const v183 = direct(value(symbol("declaration?")), 1)
const v188 = direct(primitive(symbol("curry")))
return {"named-in": v24f, "body-in": v23f, "three": v22f, "two": v21f, "declarations": v19f, "kept": v18f, "translate": v17f, "stamped": v16f, "file-scope": v15f, "load-hypha": v14f, "load-for": v13f, "depend": v12f, "inside-of": v11f, "own": v10f, "recorder": v9f, "delayed": v7f, "operative": v6f, "keyword": v5f, "curried": v4f, "function": v3f, "guards": v2f, "body": v1f}

