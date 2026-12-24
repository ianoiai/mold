// a13f9ad3dde8bbb47a4dd343f05035c69293c5fa digamma/digamma.mjs mycelium/mycelium.myc fruiting/fruiting.myc hypha/language.myc hypha/hypha.myc hypha/ops.hypha hypha/let.hypha hypha/prelude.hypha phagy/phagy.hypha phagy/js.hypha
const v1 = (v28, v29) => {if (v30(v28) !== false) {return v31("missing body", v29)} else {if (v32(v33, v34(v28)) !== false) {return v35(v36(v34(v28)), v29)} else {if (v32(v37, v34(v28)) !== false) {return v2(v36(v34(v28)), v29)} else {if (true !== false) {return v38(v36(v28), v29)} else {return undefined}}}}}, v1f = made(v1, 1)   // body
const v2 = (v39, v40) => {const v41 = v39; const v42 = v34(v41), v43 = v36(v41); const v44 = v34(v42), v45 = v36(v42); const v46 = v34(v45), v47 = v36(v45); const v48 = v34(v46), v49 = v36(v46); const v50 = v34(v49), v51 = v36(v49); v52(v53, v50, v40); const v54 = v55(v56, v51); const v57 = v34(v54), v58 = v36(v54); return v59(list(v60, v38(v57, v40), v1(v58, v40)), (v30(v43) !== false ? null : list(v2(v43, v40))))}, v2f = made(v2, 1)   // guards
const v3 = (v61, v62, v63) => {const v64 = v65(v63); v66(made((v67) => {return v68(v67, v64)}, 1), v61); return v4(v61, v1(v62, v64))}, v3f = made(v3, 1)   // function
const v4 = (v69, v70) => {if (v30(v69) !== false) {return v70} else {return list(v71, list(v34(v69)), v4(v36(v69), v70))}}, v4f = made(v4, 1)   // curried
const v5 = (v72, v73) => {return v74(v72, v73, value(symbol("hypha")))}, v5f = made(v5, 1)   // keyword
const v6 = (v75, v76) => {if (v77(v36(v75)) !== false) {return list(v78, list(v34(v75)), v79(v75), v76)} else {return list(v78, list(v34(v75)), v80, v6(v36(v75), v76))}}, v6f = made(v6, 1)   // operative
const v7 = (v81, v82, v83) => {if (v30(v81) !== false) {return null} else {const v84 = v85(v34(v81), v83); (v86((v32(v87, v84) !== false ? v88(v36(v84)) : false)) !== false ? ((() => {return v89(v83, v34(v81), list(v87, v82))})()) : (v90(v79(v84), v82) !== false ? ((() => {return null})()) : (true !== false ? ((() => {return v31(v91(v92(v34(v81)), " is already a field, in another place"), v83)})()) : undefined))); return v7(v36(v81), v93(v82, 1), v83)}}, v7f = made(v7, 1)   // place
const v8 = (v94, v95) => {if (v30(v94) !== false) {return null} else {return v96(list(v97, v34(v94), list(v71, v98, list(v99, v95))), v8(v36(v94), list(v100, v95)))}}, v8f = made(v8, 1)   // readers
const v9 = (v101, v102) => {return ((v103) => v103 !== false ? v103 : (direct(v101)(v34(v102)) !== false ? v9(v101, v36(v102)) : false))(v30(v102))}, v9f = made(v9, 1)   // all
const v10 = (v104, v105, v106) => {if (v30(v104) !== false) {return v96(null, v105)} else {const v107 = v108((v30(v105) !== false ? v105 : list(v34(v105))), v106); const v109 = v34(v107), v110 = v36(v107); const v111 = v10(v36(v104), v36(v105), v106); const v112 = v34(v111), v113 = v36(v111); return v96(v96(list(v71, null, v109), v112), v113)}}, v10f = made(v10, 1)   // delayed
let v115; const v11 = (...a) => (v115 ??= direct(value(symbol("by-function")), 1))(...a)   // by-function
const v12 = (v116) => {return made((v117, v118) => {v119(list(v96(v116, v66(made((v120) => {if (v121(v120) !== false) {return v122(v120, v118)} else {return v120}}, 1), v117))), v118); return made(() => {return null}, 1)}, 1)}, v12f = made(v12, 1)   // recorder
const v13 = (v123) => {const v124 = v65(value(symbol("runtime"))); v89(v124, v125, v123); v89(v124, v126, made((v127) => {return list(v128, v123, v129(v127))}, 1)); v89(v124, v130, v24(made((v131, v132) => {return v14(v17(v133(v123, v132)), v131)}, 1))); return v124}, v13f = made(v13, 1)   // own
const v14 = (v134, v137) => {const v135 = v34(v134), v136 = v36(v134); const v138 = v65(v135); v89(v138, v139, v65(v136)); v89(v138, v140, v65(v141(v140, v135))); v52(v142, v143(v142, v137), v138); v52(v53, v143(v53, v137), v138); return v138}, v14f = made(v14, 1)   // inside-of
const v15 = (v144, v145) => {return v52(v146, v91(v143(v146, v145), v144), v145)}, v15f = made(v15, 1)   // depend
const v16 = (v147, v148) => {const v149 = v17(v133(v143(v142, v148), v147)); v15(v143(v150, v34(v149)), v148); return v149}, v16f = made(v16, 1)   // load-for
const v17 = (v151) => {const v152 = v129(v151); if (v153(v152, value(symbol("loaded"))) !== false) {return v141(v152, value(symbol("loaded")))} else {const v154 = ((v155) => v155 !== false ? v155 : v20(v151))(v21(v151)); const v156 = v34(v154), v157 = v36(v154); const v158 = v65(v13(v151)); v66(made((v159) => {return v141(v159, v158)}, 1), v157); v89(value(symbol("loaded")), v152, v96(v156, v158)); return v96(v156, v158)}}, v17f = made(v17, 1)   // load-hypha
const v18 = (v160) => {const v161 = v162(value(symbol("hypha")), value(symbol("runtime")), v160); v52(v146, "", v161); return v161}, v18f = made(v18, 1)   // file-scope
const v19 = (v163, v164) => {v52(v150, v165(v91(v143(v146, v164), v166(v163))), v164); return v143(v150, v164)}, v19f = made(v19, 1)   // stamped
const v20 = (v167) => {const v168 = v18(v167); const v169 = v170(v171(v167), v168); v19(v167, v168); return v96(v168, v169)}, v20f = made(v20, 1)   // translate
const v21 = (v172) => {const v173 = v174(v172); if (v86(v173) !== false) {return false} else {const v175 = v176(v173); const v177 = v34(v175), v178 = v36(v175); const v179 = v34(v178), v180 = v36(v178); const v181 = v18(v172); v66(made((v182) => {return v183(v182, v181)}, 1), v179); v66(made((v184) => {return v185(v184, v181)}, 1), v180); if (v90(v177, v19(v172, v181)) !== false) {return v96(v181, v186(v172, v173, v180))} else {return false}}}, v21f = made(v21, 1)   // kept
const v22 = (v187, v188) => {return v66(made((v189) => {const v190 = v34(v189), v191 = v36(v189); const v192 = v34(v191), v193 = v36(v191); return v59(list(v190, v192), (((v194) => v194 !== false ? v194 : v90(v34(v193), v195))(v90(v34(v193), v196)) !== false ? v34(v55(v56, v193)) : v193))}, 1), v197(made((v198) => {const v199 = v34(v198), v200 = v36(v198); const v201 = v34(v200), v202 = v36(v200); return ((v203) => v203 !== false ? v203 : v204(v34(v202), value(symbol("hypha"))))(v204(v34(v202), v188))}, 1), v171(v187)))}, v22f = made(v22, 1)   // declarations
const v23 = (v205, v206) => {if (v30(v206) !== false) {return false} else {return ((v207) => v207 !== false ? v207 : v23(v205, v36(v206)))(direct(v205)(v34(v206)))}}, v23f = made(v23, 1)   // any
const v24 = (v208) => {return v209(v208, 2)}, v24f = made(v24, 1)   // two
const v25 = (v210) => {return v209(v210, 3)}, v25f = made(v25, 1)   // three
const v26 = (v211, v212) => {if (v30(v211) !== false) {return value(symbol("void"))} else {v141(v34(v211), v212); return v26(v36(v211), v212)}}, v26f = made(v26, 1)   // body-in
const v27 = (v214, v215) => {const v216 = v34(v215), v217 = v36(v215); if (v30(v217) !== false) {return v141(v216, v36(v17(v214)))} else {return v27(v133(v214, v216), v217)}}, v27f = made(v27, 1)   // named-in
const v30 = direct(primitive(symbol("null?")))
const v31 = direct(value(symbol("oops")), 1)
const v32 = direct(value(symbol("is")), 1)
const v33 = symbol("block")
const v34 = direct(primitive(symbol("car")))
const v35 = direct(value(symbol("scoped")), 1)
const v36 = direct(primitive(symbol("cdr")))
const v37 = symbol("alts")
const v38 = direct(value(symbol("expression")), 1)
const v52 = direct(value(symbol("set")), 1)
const v53 = symbol("line")
const v55 = direct(value(symbol("split")), 1)
const v56 = symbol("=")
const v59 = (v218, v219) => {if (v30(v218) !== false) {return v219} else {return v96(v34(v218), v59(v36(v218), v219))}}, v59f = made(v59, 1)   // append
const v60 = symbol("%if")
const v65 = direct(primitive(symbol("extend")))
const v66 = (v220, v221) => {if (v30(v221) !== false) {return null} else {return v96(direct(v220)(v34(v221)), v66(v220, v36(v221)))}}, v66f = made(v66, 1)   // map
const v68 = direct(value(symbol("variable")), 1)
const v71 = symbol("%λ")
const v74 = direct(value(symbol("declare")), 1)
const v77 = direct(value(symbol("one?")), 1)
const v78 = symbol("%ϝ")
const v79 = direct(value(symbol("second")), 1)
const v80 = symbol("_")
const v85 = direct(value(symbol("meaning")), 1)
const v86 = (v222) => {return v90(v222, false)}, v86f = made(v86, 1)   // not
const v87 = symbol("variable")
const v88 = direct(primitive(symbol("pair?")))
const v89 = direct(value(symbol("put")), 1)
const v90 = direct(primitive(symbol("eq?")))
const v91 = direct(primitive(symbol("string-append")))
const v92 = direct(primitive(symbol("symbol->string")))
const v93 = direct(primitive(symbol("+")))
const v96 = direct(primitive(symbol("cons")))
const v97 = symbol("%define")
const v98 = cons(symbol("%record"), null)
const v99 = cons(symbol("%runtime"), cons(symbol("head"), null))
const v100 = cons(symbol("%runtime"), cons(symbol("tail"), null))
const v108 = direct(value(symbol("primary")), 1)
const v119 = direct(value(symbol("add-facts")), 1)
const v121 = direct(primitive(symbol("symbol?")))
const v122 = direct(value(symbol("id")), 1)
const v125 = symbol("%here")
const v126 = symbol("reference")
const v128 = symbol("%from")
const v129 = direct(primitive(symbol("string->symbol")))
const v130 = symbol("module")
const v133 = direct(value(symbol("beside")), 1)
const v139 = symbol("%values")
const v140 = symbol("%file")
const v141 = direct(primitive(symbol("eval")))
const v142 = symbol("name")
const v143 = direct(value(symbol("get")), 1)
const v146 = symbol("uses")
const v150 = symbol("stamp")
const v153 = direct(primitive(symbol("bound?")))
const v162 = direct(value(symbol("new-scope")), 1)
const v165 = direct(value(symbol("digest")), 1)
const v166 = direct(value(symbol("file-text")), 1)
const v170 = direct(value(symbol("stage")), 1)
const v171 = direct(value(symbol("parse-file")), 1)
const v174 = direct(value(symbol("generated")), 1)
const v176 = direct(primitive(symbol("read")))
const v183 = direct(value(symbol("announce")), 1)
const v185 = direct(value(symbol("record")), 1)
const v186 = direct(value(symbol("compiled")), 1)
const v195 = symbol("macro")
const v196 = symbol("def")
const v197 = direct(value(symbol("filter")), 1)
const v204 = direct(value(symbol("declaration?")), 1)
const v209 = direct(primitive(symbol("curry")))
return {"named-in": v27f, "body-in": v26f, "three": v25f, "two": v24f, "declarations": v22f, "kept": v21f, "translate": v20f, "stamped": v19f, "file-scope": v18f, "load-hypha": v17f, "load-for": v16f, "depend": v15f, "inside-of": v14f, "own": v13f, "recorder": v12f, "delayed": v10f, "readers": v8f, "place": v7f, "operative": v6f, "keyword": v5f, "curried": v4f, "function": v3f, "guards": v2f, "body": v1f}

