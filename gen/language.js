// 4ca4852c27e063e8177f0188c6437285bc656f3f digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v26, v27) => {if (v28(v26) !== false) {return v29("missing body", v27)} else {if (v30(v31, v32(v26)) !== false) {return v33(v34(v32(v26)), v27)} else {if (v30(v35, v32(v26)) !== false) {return v2(v34(v32(v26)), v27)} else {if (true !== false) {return v36(v34(v26), v27)} else {return undefined}}}}}, v1f = made(v1, 1)   // body
const v2 = (v37, v38) => {const v39 = v37; const v40 = v32(v39), v41 = v34(v39); const v42 = v32(v40), v43 = v34(v40); const v44 = v32(v43), v45 = v34(v43); const v46 = v32(v44), v47 = v34(v44); const v48 = v32(v47), v49 = v34(v47); v50(v51, v48, v38); const v52 = v53(v54, v49); const v55 = v32(v52), v56 = v34(v52); return v57(list(v58, v36(v55, v38), v1(v56, v38)), (v28(v41) !== false ? null : list(v2(v41, v38))))}, v2f = made(v2, 1)   // guards
const v3 = (v59, v60, v61) => {const v62 = v63(v61); v64(made((v65) => {return v66(v65, v62)}, 1), v59); return v4(v59, v1(v60, v62))}, v3f = made(v3, 1)   // function
const v4 = (v67, v68) => {if (v28(v67) !== false) {return v68} else {return list(v69, list(v32(v67)), v4(v34(v67), v68))}}, v4f = made(v4, 1)   // curried
const v5 = (v70, v71) => {return v72(v70, v71, value(symbol("hypha")))}, v5f = made(v5, 1)   // keyword
const v6 = (v73, v74) => {if (v75(v34(v73)) !== false) {return list(v76, list(v32(v73)), v77(v73), v74)} else {return list(v76, list(v32(v73)), v78, v6(v34(v73), v74))}}, v6f = made(v6, 1)   // operative
const v7 = (v79, v80, v81) => {if (v28(v79) !== false) {return v82(null, v80)} else {const v83 = v84((v28(v80) !== false ? v80 : list(v32(v80))), v81); const v85 = v32(v83), v86 = v34(v83); const v87 = v7(v34(v79), v34(v80), v81); const v88 = v32(v87), v89 = v34(v87); return v82(v82(list(v69, null, v85), v88), v89)}}, v7f = made(v7, 1)   // delayed
let v91; const v8 = (...a) => (v91 ??= direct(value(symbol("by-function")), 1))(...a)   // by-function
const v9 = (v92) => {return made((v93, v94) => {v95(list(v82(v92, v64(made((v96) => {if (v97(v96) !== false) {return v98(v96, v94)} else {return v96}}, 1), v93))), v94); return made(() => {return false}, 1)}, 1)}, v9f = made(v9, 1)   // recorder
const v10 = (v99) => {const v100 = v63(value(symbol("runtime"))); v101(v100, v102, v99); v101(v100, v103, made((v104) => {return list(v105, v99, v106(v104))}, 1)); v101(v100, v107, v21(made((v108, v109) => {return v11(v14(v110(v99, v109)), v108)}, 1))); return v100}, v10f = made(v10, 1)   // own
const v11 = (v111, v114) => {const v112 = v32(v111), v113 = v34(v111); const v115 = v63(v112); v101(v115, v116, v63(v113)); v101(v115, v117, v63(v118(v117, v112))); v50(v119, v120(v119, v114), v115); v50(v51, v120(v51, v114), v115); return v115}, v11f = made(v11, 1)   // inside-of
const v12 = (v121, v122) => {return v50(v123, v124(v120(v123, v122), v121), v122)}, v12f = made(v12, 1)   // depend
const v13 = (v125, v126) => {const v127 = v14(v110(v120(v119, v126), v125)); v12(v120(v128, v32(v127)), v126); return v127}, v13f = made(v13, 1)   // load-for
const v14 = (v129) => {const v130 = v106(v129); if (v131(v130, value(symbol("loaded"))) !== false) {return v118(v130, value(symbol("loaded")))} else {const v132 = ((v133) => v133 !== false ? v133 : v17(v129))(v18(v129)); const v134 = v32(v132), v135 = v34(v132); const v136 = v63(v10(v129)); v64(made((v137) => {return v118(v137, v136)}, 1), v135); v101(value(symbol("loaded")), v130, v82(v134, v136)); return v82(v134, v136)}}, v14f = made(v14, 1)   // load-hypha
const v15 = (v138) => {const v139 = v140(value(symbol("hypha")), value(symbol("runtime")), v138); v50(v123, "", v139); return v139}, v15f = made(v15, 1)   // file-scope
const v16 = (v141, v142) => {v50(v128, v143(v124(v120(v123, v142), v144(v141))), v142); return v120(v128, v142)}, v16f = made(v16, 1)   // stamped
const v17 = (v145) => {const v146 = v15(v145); const v147 = v148(v149(v145), v146); v16(v145, v146); return v82(v146, v147)}, v17f = made(v17, 1)   // translate
const v18 = (v150) => {const v151 = v152(v150); if (v153(v151) !== false) {return false} else {const v154 = v155(v151); const v156 = v32(v154), v157 = v34(v154); const v158 = v32(v157), v159 = v34(v157); const v160 = v15(v150); v64(made((v161) => {return v162(v161, v160)}, 1), v158); v64(made((v163) => {return v164(v163, v160)}, 1), v159); if (v165(v156, v16(v150, v160)) !== false) {return v82(v160, v166(v150, v151, v159))} else {return false}}}, v18f = made(v18, 1)   // kept
const v19 = (v167, v168) => {return v64(made((v169) => {const v170 = v32(v169), v171 = v34(v169); const v172 = v32(v171), v173 = v34(v171); return v57(list(v170, v172), (((v174) => v174 !== false ? v174 : v165(v32(v173), v175))(v165(v32(v173), v176)) !== false ? v32(v53(v54, v173)) : v173))}, 1), v177(made((v178) => {const v179 = v32(v178), v180 = v34(v178); const v181 = v32(v180), v182 = v34(v180); return ((v183) => v183 !== false ? v183 : v184(v32(v182), value(symbol("hypha"))))(v184(v32(v182), v168))}, 1), v149(v167)))}, v19f = made(v19, 1)   // declarations
const v20 = (v185, v186) => {if (v28(v186) !== false) {return false} else {return ((v187) => v187 !== false ? v187 : v20(v185, v34(v186)))(direct(v185)(v32(v186)))}}, v20f = made(v20, 1)   // any
const v21 = (v188) => {return v189(v188, 2)}, v21f = made(v21, 1)   // two
const v22 = (v190) => {return v189(v190, 3)}, v22f = made(v22, 1)   // three
const v23 = (...v191) => {if (v28(list(...v191)) !== false) {return null} else {return v57(v32(list(...v191)), v192(value(symbol("join-lists")), v34(list(...v191))))}}, v23f = made(v23, 1)   // join-lists
const v24 = (v193, v194) => {if (v28(v193) !== false) {return value(symbol("void"))} else {v118(v32(v193), v194); return v24(v34(v193), v194)}}, v24f = made(v24, 1)   // body-in
const v25 = (v196, v197) => {const v198 = v32(v197), v199 = v34(v197); if (v28(v199) !== false) {return v118(v198, v34(v14(v196)))} else {return v25(v110(v196, v198), v199)}}, v25f = made(v25, 1)   // named-in
const v28 = direct(primitive(symbol("null?")))
const v29 = direct(value(symbol("oops")), 1)
const v30 = direct(value(symbol("is")), 1)
const v31 = symbol("block")
const v32 = direct(primitive(symbol("car")))
const v33 = direct(value(symbol("scoped")), 1)
const v34 = direct(primitive(symbol("cdr")))
const v35 = symbol("alts")
const v36 = direct(value(symbol("expression")), 1)
const v50 = direct(value(symbol("set")), 1)
const v51 = symbol("line")
const v53 = direct(value(symbol("split")), 1)
const v54 = symbol("=")
const v57 = (v200, v201) => {if (v28(v200) !== false) {return v201} else {return v82(v32(v200), v57(v34(v200), v201))}}, v57f = made(v57, 1)   // append
const v58 = symbol("%if")
const v63 = direct(primitive(symbol("extend")))
const v64 = (v202, v203) => {if (v28(v203) !== false) {return null} else {return v82(direct(v202)(v32(v203)), v64(v202, v34(v203)))}}, v64f = made(v64, 1)   // map
const v66 = direct(value(symbol("variable")), 1)
const v69 = symbol("%λ")
const v72 = direct(value(symbol("declare")), 1)
const v75 = direct(value(symbol("one?")), 1)
const v76 = symbol("%ϝ")
const v77 = direct(value(symbol("second")), 1)
const v78 = symbol("_")
const v82 = direct(primitive(symbol("cons")))
const v84 = direct(value(symbol("primary")), 1)
const v95 = direct(value(symbol("add-facts")), 1)
const v97 = direct(primitive(symbol("symbol?")))
const v98 = direct(value(symbol("id")), 1)
const v101 = direct(value(symbol("put")), 1)
const v102 = symbol("%here")
const v103 = symbol("reference")
const v105 = symbol("%from")
const v106 = direct(primitive(symbol("string->symbol")))
const v107 = symbol("module")
const v110 = direct(value(symbol("beside")), 1)
const v116 = symbol("%values")
const v117 = symbol("%file")
const v118 = direct(primitive(symbol("eval")))
const v119 = symbol("name")
const v120 = direct(value(symbol("get")), 1)
const v123 = symbol("uses")
const v124 = direct(primitive(symbol("string-append")))
const v128 = symbol("stamp")
const v131 = direct(primitive(symbol("bound?")))
const v140 = direct(value(symbol("new-scope")), 1)
const v143 = direct(value(symbol("digest")), 1)
const v144 = direct(value(symbol("file-text")), 1)
const v148 = direct(value(symbol("stage")), 1)
const v149 = direct(value(symbol("parse-file")), 1)
const v152 = direct(value(symbol("generated")), 1)
const v153 = (v204) => {return v165(v204, false)}, v153f = made(v153, 1)   // not
const v155 = direct(primitive(symbol("read")))
const v162 = direct(value(symbol("announce")), 1)
const v164 = direct(value(symbol("record")), 1)
const v165 = direct(primitive(symbol("eq?")))
const v166 = direct(value(symbol("compiled")), 1)
const v175 = symbol("macro")
const v176 = symbol("def")
const v177 = direct(value(symbol("filter")), 1)
const v184 = direct(value(symbol("declaration?")), 1)
const v189 = direct(primitive(symbol("curry")))
let v208; const v192 = (...a) => (v208 ??= direct(value(symbol("apply")), 1))(...a)   // apply
const v207 = direct(primitive(symbol("unwrap")))
return {"named-in": v25f, "body-in": v24f, "join-lists": v23f, "three": v22f, "two": v21f, "declarations": v19f, "kept": v18f, "translate": v17f, "stamped": v16f, "file-scope": v15f, "load-hypha": v14f, "load-for": v13f, "depend": v12f, "inside-of": v11f, "own": v10f, "recorder": v9f, "delayed": v7f, "operative": v6f, "keyword": v5f, "curried": v4f, "function": v3f, "guards": v2f, "body": v1f}

