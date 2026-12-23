// f96ad88dadb69fc93c6678ac7fe4bec9eb4407ec
const v1 = direct(value(symbol("file-text")))   // file-text
const v2 = direct(value(symbol("parse")))   // parse
const v3 = (v67) => {v63(value(symbol("mycelium")), symbol("current-file"), v67); return v2(v1(v67), value(symbol("plain-table")))}, v3f = made(v3)   // parse-file
const v4 = (v68, v69, v70) => {const v71 = v11(v68); const v72 = v11(false); v63(v72, symbol("name"), v70); v63(v72, symbol("line"), 0); v63(v72, symbol("facts"), null); v63(v72, symbol("rule"), false); v63(v72, symbol("code"), null); v63(v72, symbol("memo"), v11(false)); const v73 = v11(v71); v63(v73, symbol("%file"), v72); v63(v73, symbol("%values"), v11(v69)); const v74 = v11(v73); v63(v72, symbol("exports"), v74); return v74}, v4f = made(v4)   // new-scope
const v5 = (v75, v76) => {const v77 = v35(v76); if ((v77 !== false ? v77 : v39(v41(v76), v75)) !== false) {return v46(null, v76)} else {const v78 = v5(v75, v40(v76)); const v79 = v41(v78); const v80 = v40(v78); return v46(v46(v41(v76), v79), v80)}}, v5f = made(v5)   // split
const v6 = (v81, v82) => {const v83 = v10(v81, v11(v82)); if ((v31(v81) !== false ? v19(v45(v55(v40(v41(v81))), v82)) : false) !== false) {return v41(v83)} else {return v59(v14(v59(symbol("%λ"), null), v83))}}, v6f = made(v6)   // scoped
const v7 = (v84, v85) => {if (v49(symbol("%line"), v85) !== false) {return direct(v65(symbol("%line"), v85))(v84, v85)} else {return v84}}, v7f = made(v7)   // line-of
const v8 = (v86, v87) => {const v88 = v40(v86); const v89 = v41(v88); const v90 = v40(v88); v64(symbol("line"), v89, v87); const v91 = (v45(v41(v90), v87) !== false ? direct(v40(v50(v41(v90), v87)))(v40(v90), v87) : made(() => {return v7(v38(v90, v87), v87)})); return made(() => {v64(symbol("line"), v89, v87); return direct(v91)()})}, v8f = made(v8)   // announce
const v9 = (v92, v93) => {((v92 !== false ? v39(v93, v66(symbol("exports"), v93)) : false) !== false ? v64(symbol("code"), v46(v92, v66(symbol("code"), v93)), v93) : false); return v92}, v9f = made(v9)   // record
const v10 = (v94, v95) => {return v13(made((v96) => {return v96}), v29(made((v97) => {return v9(direct(v97)(), v95)}), v29(made((v98) => {return v8(v98, v95)}), v94)))}, v10f = made(v10)   // stage
const v11 = direct(value(symbol("extend")))   // extend
const v12 = (v99, v100) => {if (v34(v100) !== false) {return false} else {return ((v101) => v101 !== false ? v101 : v12(v99, v40(v100)))(v39(v99, v41(v100)))}}, v12f = made(v12)   // member
const v13 = (v102, v103) => {if (v34(v103) !== false) {return null} else {if (direct(v102)(v41(v103)) !== false) {return v46(v41(v103), v13(v102, v40(v103)))} else {return v13(v102, v40(v103))}}}, v13f = made(v13)   // filter
const v14 = (v104, v105) => {if (v34(v104) !== false) {return v105} else {return v46(v41(v104), v14(v40(v104), v105))}}, v14f = made(v14)   // append
const v15 = (v106, v107) => {const v108 = v66(symbol("facts"), v107); v64(symbol("facts"), v14(v13(made((v109) => {return v19(v12(v109, v108))}), v106), v108), v107); return v64(symbol("memo"), v11(false), v107)}, v15f = made(v15)   // add-facts
const v16 = direct(value(symbol("string->symbol")))   // string->symbol
const v17 = (v110, v111, v112) => {if (v34(v112) !== false) {return false} else {const v113 = v41(v112); const v114 = v41(v113); const v115 = v40(v113); const v116 = v41(v115); const v117 = v41(v40(v115)); if ((v42(v116, v111) !== false ? (v110 !== false ? v42(v114, v110) : v19(v114)) : false) !== false) {return v117} else {return v17(v110, v111, v40(v112))}}}, v17f = made(v17)   // recall
const v18 = (v118, v119) => {if (v34(v119) !== false) {return false} else {return ((v120) => v120 !== false ? v120 : v18(v118, v40(v119)))(v42(v118, v55(v41(v119))))}}, v18f = made(v18)   // declared?
const v19 = (v121) => {return v25(v121, false)}, v19f = made(v19)   // not
const v20 = direct(value(symbol("rule")))   // rule
const v21 = (v122, v123, v124) => {const v125 = v66(symbol("rule"), v124); const v126 = v66(symbol("facts"), v124); const v127 = v66(symbol("memo"), v124); const v128 = v19(v125); if ((v128 !== false ? v128 : (v28(v50(v55(v122), v124)) !== false ? v19(v18(v122, v126)) : false)) !== false) {return "operand"} else {const v129 = v16(v60(v59(v58(v123), " ", v58(v122)))); const v130 = (v49(v129, v127) !== false ? v65(v129, v127) : null); return ((v131) => v131 !== false ? v131 : (() => {const v132 = direct(direct(direct(v125)(v126))(v123))(v122); v63(v127, v129, v46(v59(v123, v122, v132), v130)); return v132})())(v17(v123, v122, v130))}}, v21f = made(v21)   // ask
const v22 = (v133, v134, v135) => {if (v34(v134) !== false) {return v133} else {return v22(v24(v133, v40(v41(v134)), v135), v40(v134), v135)}}, v22f = made(v22)   // calls
const v23 = (v136, v137, v138, v139) => {const v140 = v36(v59(v136, v46(symbol("%done"), v137), v46(symbol("%done"), v138)), v139); return v22(v41(v140), v40(v140), v139)}, v23f = made(v23)   // infix
const v24 = (v141, v142, v143) => {if (v49(symbol("%apply"), v143) !== false) {return direct(v65(symbol("%apply"), v143))(v141, v142, v143)} else {return v59(v141, v142)}}, v24f = made(v24)   // call
const v25 = direct(value(symbol("equal?")))   // equal?
const v26 = (v144, v145, v146, v147) => {if (v35(v145) !== false) {return v46(v144, v145)} else {const v148 = (v44(v41(v145)) !== false ? v21(v43(v41(v145), v146), v147, v146) : "operand"); if (v25(v148, "operand") !== false) {const v149 = v36(v145, v146); const v150 = v41(v149); const v151 = v40(v149); return v26(v24(v144, v150, v146), v151, v146, v147)} else {if (v25(v148, "take") !== false) {const v152 = v37(v40(v145), v146, v43(v41(v145), v146)); const v153 = v41(v152); const v154 = v40(v152); return v26(v23(v41(v145), v144, v153, v146), v154, v146, v147)} else {if (v25(v148, "stop") !== false) {return v46(v144, v145)} else {return v52(v60(v59(v148, " ", v58(v147), " and ", v56(v41(v145)))), v146)}}}}}, v26f = made(v26)   // grow
const v27 = direct(value(symbol("wrap")))   // wrap
const v28 = direct(value(symbol("operative?")))   // operative?
const v29 = (v155, v156) => {if (v34(v156) !== false) {return null} else {return v46(direct(v155)(v41(v156)), v29(v155, v40(v156)))}}, v29f = made(v29)   // map
const v30 = (v157, v158) => {const v159 = v40(v157); const v160 = v41(v159); const v161 = v40(v159); v64(symbol("line"), v160, v158); return v38(v161, v158)}, v30f = made(v30)   // inner
const v31 = direct(value(symbol("one?")))   // one?
const v32 = direct(value(symbol("alts")))   // alts
const v33 = direct(value(symbol("block")))   // block
const v34 = direct(value(symbol("null?")))   // null?
const v35 = (v162) => {return ((v163) => v163 !== false ? v163 : ((v164) => v164 !== false ? v164 : v57(symbol("alts"), v41(v162)))(v57(symbol("block"), v41(v162))))(v34(v162))}, v35f = made(v35)   // ends
const v36 = (v165, v166) => {if (v35(v165) !== false) {return v52("expected an expression", v166)} else {if (v57(symbol("%done"), v41(v165)) !== false) {return v46(v40(v41(v165)), v40(v165))} else {if (v57(symbol("parens"), v41(v165)) !== false) {if (v31(v40(v41(v165))) !== false) {return v46(v30(v55(v41(v165)), v166), v40(v165))} else {return v52("expected one expression in ()", v166)}} else {if (v57(symbol("brackets"), v41(v165)) !== false) {return v46(v46(symbol("%list"), v29(made((v167) => {return v30(v167, v166)}), v40(v41(v165)))), v40(v165))} else {if (v44(v41(v165)) !== false) {const v168 = v50(v41(v165), v166); if (v28(v168) !== false) {return direct(v27(v168))(v40(v165), v166)} else {if (v57(symbol("variable"), v168) !== false) {return v165} else {if (v168 !== false) {return v52(v51(v56(v41(v165)), " can only start a line"), v166)} else {if (v49(symbol("%unbound"), v166) !== false) {return direct(v27(v65(symbol("%unbound"), v166)))(v165, v166)} else {return v52(v51("unbound ", v56(v41(v165))), v166)}}}}} else {if (v49(symbol("%literal"), v166) !== false) {return v46(direct(v65(symbol("%literal"), v166))(v41(v165), v166), v40(v165))} else {return v165}}}}}}}, v36f = made(v36)   // primary
const v37 = (v169, v170, v171) => {const v172 = v36(v169, v170); return v26(v41(v172), v40(v172), v170, v171)}, v37f = made(v37)   // fruit
const v38 = (v173, v174) => {const v175 = v37(v173, v174, false); const v176 = v41(v175); if (v34(v40(v175)) !== false) {return v176} else {return v52("leftover terms", v174)}}, v38f = made(v38)   // expression
const v39 = direct(value(symbol("eq?")))   // eq?
const v40 = direct(value(symbol("cdr")))   // cdr
const v41 = direct(value(symbol("car")))   // car
const v42 = (v177, v178) => {if ((v57(symbol("%id"), v177) !== false ? v57(symbol("%id"), v178) : false) !== false) {const v179 = v40(v177); const v180 = v41(v179); const v181 = v40(v179); const v182 = v40(v178); const v183 = v41(v182); const v184 = v40(v182); const v185 = v50(v180, v181); const v186 = v50(v183, v184); if ((v185 !== false ? v185 : v186) !== false) {return v39(v185, v186)} else {return v39(v180, v183)}} else {return false}}, v42f = made(v42)   // same
const v43 = (v187, v188) => {return v46(symbol("%id"), v46(v187, v188))}, v43f = made(v43)   // id
const v44 = direct(value(symbol("symbol?")))   // symbol?
const v45 = (v189, v190) => {if (v44(v189) !== false) {return v57(symbol("%declaration"), v50(v189, v190))} else {return false}}, v45f = made(v45)   // declaration?
const v46 = direct(value(symbol("cons")))   // cons
const v47 = (v191, v192, v193) => {return v63(v193, v191, v46(symbol("%declaration"), v192))}, v47f = made(v47)   // declare
const v48 = (v194, v195) => {return v63(v195, v194, v59(symbol("variable")))}, v48f = made(v48)   // variable
const v49 = direct(value(symbol("bound?")))   // bound?
const v50 = (v196, v197) => {if (v49(v196, v197) !== false) {return v65(v196, v197)} else {return false}}, v50f = made(v50)   // meaning
const v51 = direct(value(symbol("string-append")))   // string-append
const v52 = (v198, v199) => {return v62(v51("fruit: ", v198), v199)}, v52f = made(v52)   // oops
const v53 = direct(value(symbol("line")))   // line
const v54 = direct(value(symbol("show")))   // show
const v55 = direct(value(symbol("second")))   // second
const v56 = direct(value(symbol("symbol->string")))   // symbol->string
const v57 = direct(value(symbol("is")))   // is
const v58 = (v200) => {if (v57(symbol("%id"), v200) !== false) {return v56(v55(v200))} else {return ""}}, v58f = made(v58)   // name
const v59 = (...v201) => {return list(...v201)}, v59f = made(v59)   // list
const v60 = direct(value(symbol("join")))   // join
const v61 = direct(value(symbol("error")))   // error
const v62 = (v202, v203) => {return v61(v60(v59(v66(symbol("name"), v203), ":", v54(v66(symbol("line"), v203)), ": ", v202)))}, v62f = made(v62)   // complain
const v63 = direct(value(symbol("put")))   // put
const v64 = (v204, v205, v206) => {return v63(v65(symbol("%file"), v206), v204, v205)}, v64f = made(v64)   // set
const v65 = direct(value(symbol("eval")))   // eval
const v66 = (v207, v208) => {return v65(v207, v65(symbol("%file"), v208))}, v66f = made(v66)   // get
return {"parse-file": v3f, "new-scope": v4f, "split": v5f, "scoped": v6f, "line-of": v7f, "announce": v8f, "record": v9f, "member": v12f, "add-facts": v15f, "recall": v17f, "declared?": v18f, "ask": v21f, "calls": v22f, "infix": v23f, "call": v24f, "grow": v26f, "inner": v30f, "ends": v35f, "primary": v36f, "fruit": v37f, "expression": v38f, "same": v42f, "id": v43f, "declaration?": v45f, "declare": v47f, "variable": v48f, "meaning": v50f, "oops": v52f, "name": v58f, "complain": v62f, "set": v64f, "get": v66f}

