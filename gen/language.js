// cffd0c3e05ea66415c72007f9cba79b0cc90778a
const v1 = (v73, v74) => {const v75 = v67(v74); const v76 = v65(v74); if (v71(v76) !== false) {return v34(v75, v65(v31(v73)))} else {return v1(v12(v73, v75), v76)}}, v1f = made(v1)   // named-in
const v2 = (v77, v78) => {if (v71(v77) !== false) {return value(symbol("void"))} else {const v79 = v34(v67(v77), v78); return v2(v65(v77), v78)}}, v2f = made(v2)   // body-in
const v3 = (...v80) => {if (v71(list(...v80)) !== false) {return null} else {return v59(v67(list(...v80)), direct(value(symbol("apply")))(v3f, v65(list(...v80))))}}, v3f = made(v3)   // join-lists
const v4 = (v81) => {return made((v82) => {return made((v83) => {return made((v84) => {return direct(v81)(v82, v83, v84)})})})}, v4f = made(v4)   // three
const v5 = (v85, v86) => {if (v71(v86) !== false) {return false} else {return ((v87) => v87 !== false ? v87 : v5(v85, v65(v86)))(direct(v85)(v67(v86)))}}, v5f = made(v5)   // any
const v6 = direct(value(symbol("declaration?")))   // declaration?
const v7 = direct(value(symbol("filter")))   // filter
const v8 = direct(value(symbol("macro")))   // macro
const v9 = (v88, v89) => {return v53(made((v90) => {const v91 = v67(v90); const v92 = v65(v90); const v93 = v67(v92); const v94 = v65(v92); const v95 = v57(v91, v93); const v96 = v17(v67(v94), symbol("def")); return v59(v95, ((v96 !== false ? v96 : v17(v67(v94), symbol("macro"))) !== false ? v67(v60(symbol("="), v94)) : v94))}), v7(made((v97) => {const v98 = v65(v65(v97)); return ((v99) => v99 !== false ? v99 : v6(v67(v98), value(symbol("hypha"))))(v6(v67(v98), v89))}), v25(v88)))}, v9f = made(v9)   // declarations
const v10 = (v100, v101) => {const v102 = v31(v12(v32(symbol("name"), v101), v100)); v11(v32(symbol("stamp"), v67(v102)), v101); return v102}, v10f = made(v10)   // load-for
const v11 = (v103, v104) => {return v62(symbol("uses"), v22(v32(symbol("uses"), v104), v103), v104)}, v11f = made(v11)   // depend
const v12 = direct(value(symbol("beside")))   // beside
const v13 = direct(value(symbol("read")))   // read
const v14 = direct(value(symbol("eq?")))   // eq?
const v15 = direct(value(symbol("record")))   // record
const v16 = direct(value(symbol("announce")))   // announce
const v17 = direct(value(symbol("equal?")))   // equal?
const v18 = (v105) => {return v17(v105, false)}, v18f = made(v18)   // not
const v19 = direct(value(symbol("generated")))   // generated
const v20 = (v106) => {const v107 = v19(v106); if (v18(v107) !== false) {return false} else {const v108 = v13(v107); const v109 = v28(v106); const v110 = v67(v108); const v111 = v65(v108); const v112 = v67(v111); const v113 = v65(v111); v53(made((v114) => {return v16(v114, v109)}), v112); v53(made((v115) => {return v15(v115, v109)}), v113); if (v14(v110, v24(v106, v109)) !== false) {return v58(v109, v113)} else {return false}}}, v20f = made(v20)   // kept
const v21 = direct(value(symbol("file-text")))   // file-text
const v22 = direct(value(symbol("string-append")))   // string-append
const v23 = direct(value(symbol("digest")))   // digest
const v24 = (v116, v117) => {v62(symbol("stamp"), v23(v22(v32(symbol("uses"), v117), v21(v116))), v117); return v32(symbol("stamp"), v117)}, v24f = made(v24)   // stamped
const v25 = direct(value(symbol("parse-file")))   // parse-file
const v26 = direct(value(symbol("stage")))   // stage
const v27 = direct(value(symbol("new-scope")))   // new-scope
const v28 = (v118) => {const v119 = v27(value(symbol("hypha")), value(symbol("runtime")), v118); v62(symbol("uses"), "", v119); return v119}, v28f = made(v28)   // file-scope
const v29 = (v120) => {const v121 = v28(v120); const v122 = v26(v25(v120), v121); v24(v120, v121); return v58(v121, v122)}, v29f = made(v29)   // translate
const v30 = direct(value(symbol("bound?")))   // bound?
const v31 = (v123) => {const v124 = v37(v123); if (v30(v124, value(symbol("loaded"))) !== false) {return v34(v124, value(symbol("loaded")))} else {const v125 = v20(v123); const v126 = (v125 !== false ? v125 : v29(v123)); const v127 = v54(v39(v123)); const v128 = v67(v126); v53(made((v129) => {return v34(v129, v127)}), v65(v126)); v38(value(symbol("loaded")), v124, v58(v128, v127)); return v58(v128, v127)}}, v31f = made(v31)   // load-hypha
const v32 = direct(value(symbol("get")))   // get
const v33 = direct(value(symbol("name")))   // name
const v34 = direct(value(symbol("eval")))   // eval
const v35 = (v130, v131) => {const v132 = v67(v130); const v133 = v65(v130); const v134 = v54(v132); v38(v134, symbol("%values"), v54(v133)); v38(v134, symbol("%file"), v54(v34(symbol("%file"), v132))); v62(symbol("name"), v32(symbol("name"), v131), v134); v62(symbol("line"), v32(symbol("line"), v131), v134); return v134}, v35f = made(v35)   // inside-of
const v36 = (v135) => {return made((v136) => {return made((v137) => {return direct(v135)(v136, v137)})})}, v36f = made(v36)   // two
const v37 = direct(value(symbol("string->symbol")))   // string->symbol
const v38 = direct(value(symbol("put")))   // put
const v39 = (v138) => {const v139 = v54(value(symbol("runtime"))); v38(v139, symbol("%here"), v138); v38(v139, symbol("reference"), made((v140) => {return v57(symbol("%from"), v138, v37(v140))})); v38(v139, symbol("module"), v36(made((v141, v142) => {return v35(v31(v12(v138, v142)), v141)}))); return v139}, v39f = made(v39)   // own
const v40 = direct(value(symbol("id")))   // id
const v41 = direct(value(symbol("symbol?")))   // symbol?
const v42 = direct(value(symbol("add-facts")))   // add-facts
const v43 = (v143) => {return made((v144, v145) => {v42(v57(v58(v143, v53(made((v146) => {if (v41(v146) !== false) {return v40(v146, v145)} else {return v146}}), v144))), v145); return made(() => {return false})})}, v43f = made(v43)   // recorder
const v44 = direct(value(symbol("primary")))   // primary
const v45 = (v147, v148, v149) => {if (v71(v147) !== false) {return v58(null, v148)} else {const v150 = v67(v44((v71(v148) !== false ? v148 : v57(v67(v148))), v149)); const v151 = v45(v65(v147), v65(v148), v149); const v152 = v67(v151); const v153 = v65(v151); return v58(v58(v57(symbol("%λ"), null, v150), v152), v153)}}, v45f = made(v45)   // delayed
const v46 = direct(value(symbol("second")))   // second
const v47 = direct(value(symbol("one?")))   // one?
const v48 = (v154, v155) => {if (v47(v65(v154)) !== false) {return v57(symbol("%ϝ"), v57(v67(v154)), v46(v154), v155)} else {return v57(symbol("%ϝ"), v57(v67(v154)), symbol("_"), v48(v65(v154), v155))}}, v48f = made(v48)   // operative
const v49 = direct(value(symbol("declare")))   // declare
const v50 = (v156, v157) => {return v49(v156, v157, value(symbol("hypha")))}, v50f = made(v50)   // keyword
const v51 = (v158, v159) => {if (v71(v158) !== false) {return v159} else {return v57(symbol("%λ"), v57(v67(v158)), v51(v65(v158), v159))}}, v51f = made(v51)   // curried
const v52 = direct(value(symbol("variable")))   // variable
const v53 = (v160, v161) => {if (v71(v161) !== false) {return null} else {return v58(direct(v160)(v67(v161)), v53(v160, v65(v161)))}}, v53f = made(v53)   // map
const v54 = direct(value(symbol("extend")))   // extend
const v55 = (v162, v163, v164) => {const v165 = v54(v164); v53(made((v166) => {return v52(v166, v165)}), v162); return v51(v162, v72(v163, v165))}, v55f = made(v55)   // function
const v56 = direct(value(symbol("expression")))   // expression
const v57 = (...v167) => {return list(...v167)}, v57f = made(v57)   // list
const v58 = direct(value(symbol("cons")))   // cons
const v59 = (v168, v169) => {if (v71(v168) !== false) {return v169} else {return v58(v67(v168), v59(v65(v168), v169))}}, v59f = made(v59)   // append
const v60 = direct(value(symbol("split")))   // split
const v61 = direct(value(symbol("line")))   // line
const v62 = direct(value(symbol("set")))   // set
const v63 = (v170, v171) => {const v172 = v65(v67(v65(v67(v170)))); const v173 = v67(v172); const v174 = v65(v172); const v175 = v65(v170); v62(symbol("line"), v173, v171); const v176 = v60(symbol("="), v174); const v177 = v67(v176); const v178 = v65(v176); return v59(v57(symbol("%if"), v56(v177, v171), v72(v178, v171)), (v71(v175) !== false ? null : v57(v63(v175, v171))))}, v63f = made(v63)   // guards
const v64 = direct(value(symbol("alts")))   // alts
const v65 = direct(value(symbol("cdr")))   // cdr
const v66 = direct(value(symbol("scoped")))   // scoped
const v67 = direct(value(symbol("car")))   // car
const v68 = direct(value(symbol("block")))   // block
const v69 = direct(value(symbol("is")))   // is
const v70 = direct(value(symbol("oops")))   // oops
const v71 = direct(value(symbol("null?")))   // null?
const v72 = (v179, v180) => {if (v71(v179) !== false) {return v70("missing body", v180)} else {if (v69(symbol("block"), v67(v179)) !== false) {return v66(v65(v67(v179)), v180)} else {if (v69(symbol("alts"), v67(v179)) !== false) {return v63(v65(v67(v179)), v180)} else {return v56(v65(v179), v180)}}}}, v72f = made(v72)   // body
return {"named-in": v1f, "body-in": v2f, "join-lists": v3f, "declarations": v9f, "load-for": v10f, "depend": v11f, "kept": v20f, "stamped": v24f, "file-scope": v28f, "translate": v29f, "load-hypha": v31f, "inside-of": v35f, "own": v39f, "recorder": v43f, "delayed": v45f, "operative": v48f, "keyword": v50f, "curried": v51f, "function": v55f, "guards": v63f, "body": v72f}

