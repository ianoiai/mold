// dc3f9c1b67a139ea80994427ac2994b196df5c16
const v1 = (v64) => {return v10(v5f, v9(v64, value(symbol("mycelium-table"))))}, v1f = made(v1)   // rewrite
const v2 = (v65) => {if (v60(symbol("block"), v65) !== false) {return v10(v5f, v55(v65))} else {if (v60(symbol("alts"), v65) !== false) {return v10(made((v66) => {const v67 = v55(v66); if (v54(v67) !== false) {return v5(v57(v67))} else {return v61(v3(v61(symbol("λ"), null), v10(v5f, v67)))}}), v55(v65))} else {return v61(v5(v65))}}}, v2f = made(v2)   // element
const v3 = (v68, v69) => {if (v53(v68) !== false) {return v69} else {return v25(v57(v68), v3(v55(v68), v69))}}, v3f = made(v3)   // append
const v4 = (v70) => {if (v53(v70) !== false) {return null} else {if (v47(v57(v70), symbol("%dot")) !== false) {return v5(v56(v70))} else {return v3(v2(v57(v70)), v4(v55(v70)))}}}, v4f = made(v4)   // elements
const v5 = (v71) => {if (v60(symbol("#%group"), v71) !== false) {const v72 = v4(v55(v55(v71))); if (v54(v72) !== false) {return v57(v72)} else {return v72}} else {const v73 = v60(symbol("parens"), v71); if ((v73 !== false ? v73 : v60(symbol("brackets"), v71)) !== false) {if (v54(v55(v71)) !== false) {return v4(v55(v55(v56(v71))))} else {return v10(v5f, v55(v71))}} else {if (v60(symbol("quote"), v71) !== false) {return v61(symbol("quote"), v5(v56(v71)))} else {return v71}}}}, v5f = made(v5)   // lower
const v6 = (v74, v75) => {const v76 = v7(v74, v41(v74), v57(v75)); const v77 = v57(v76); const v78 = v55(v76); if (v47(v77, "'") !== false) {const v79 = v24(v78, v75); const v80 = v57(v79); const v81 = v57(v80); const v82 = v55(v80); const v83 = v55(v79); return v25(v25(v61(symbol("quote"), v81), v82), v83)} else {if (v47(v77, ".") !== false) {return v20(symbol("%dot"), v78, v75)} else {return v20(v57(v18(v77)), v78, v75)}}}, v6f = made(v6)   // spore
const v7 = (v84, v85, v86) => {const v87 = v37(v84); if (v8(v84, v87, v86) !== false) {return v7(v87, v51(v85, v41(v87)), v86)} else {if ((v36(v84, v87) !== false ? (v47(v41(v87), ":") !== false ? v8(v87, v37(v87), v86) : false) : false) !== false) {return v7(v87, v51(v85, ":"), v86)} else {return v25(v85, v87)}}}, v7f = made(v7)   // word
const v8 = (v88, v89, v90) => {if (v36(v88, v89) !== false) {if (v58(v32(v41(v89), v90), v62(symbol("%atom"), v90)) !== false) {return v48(v49("\\x22", v41(v89), 0))} else {return false}} else {return false}}, v8f = made(v8)   // word?
const v9 = (v91, v92) => {const v93 = v26(v44(v91, 0, 1, 0, true), -1, false, v61(v92, 0, v27f)); const v94 = v57(v93); const v95 = v55(v93); if (v47(direct(value(symbol("first")))(v95), "") !== false) {return v94} else {return v35(v95)}}, v9f = made(v9)   // parse
const v10 = (v96, v97) => {if (v53(v97) !== false) {return null} else {return v25(direct(v96)(v57(v97)), v10(v96, v55(v97)))}}, v10f = made(v10)   // map
const v11 = direct(value(symbol("extend")))   // extend
const v12 = (v98, ...v99) => {const v100 = v11(v98); v10(made((v101) => {const v102 = v57(v101); const v103 = v57(v55(v101)); return v63(v100, v31(v102), v103)}), list(...v99)); return v100}, v12f = made(v12)   // with
const v13 = (v104, v105) => {return made((v106) => {return ((v107) => v107 !== false ? v107 : (v15(v106) !== false ? ((v108) => v108 !== false ? v108 : v48(v46(v104, v39(v106))))(v48(v38(v106))) : false))(direct(v105)(v106))})}, v13f = made(v13)   // outer
const v14 = (v109, v110, v111) => {if ((v15(v109) !== false ? ((v112) => v112 !== false ? v112 : v58(v39(v109), v110))(v48(v38(v109))) : false) !== false) {const v113 = v26(v37(v109), v110, false, v61(v57(v111), v110, v13(v110, v56(v55(v111))))); const v114 = v57(v113); const v115 = v14(v55(v113), v110, v111); return v25(v25(v25(symbol("block"), v114), v57(v115)), v55(v115))} else {return v25(null, v109)}}, v14f = made(v14)   // alts
const v15 = (v116) => {return v47(v41(v116), "|")}, v15f = made(v15)   // bar?
const v16 = (v117, v118) => {return made((v119, v120) => {const v121 = v26(v37(v119), -1, false, v61(v57(v120), 0, v27f)); const v122 = v57(v121); const v123 = v55(v121); if (v58(v41(v123), v118) !== false) {return v20(v25(v117, v122), v37(v123), v120)} else {return v35((v47(v41(v123), "") !== false ? v119 : v123))}})}, v16f = made(v16)   // nest
const v17 = (v124, v125) => {const v126 = v26(v37(v124), v56(v125), false, v125); const v127 = v57(v126); const v128 = v55(v126); return v25(v61(v25(symbol("block"), v127)), v128)}, v17f = made(v17)   // block
const v18 = direct(value(symbol("read")))   // read
const v19 = (v129, v130) => {return v20(v57(v18(v41(v129))), v37(v129), v130)}, v19f = made(v19)   // atom
const v20 = (v131, v132, v133) => {const v134 = v21(v132, v133); return v25(v25(v131, v57(v134)), v55(v134))}, v20f = made(v20)   // then-more
const v21 = (v135, v136) => {const v137 = v28(v135, v136); if ((v137 !== false ? v137 : ((v138) => v138 !== false ? v138 : (v38(v135) !== false ? v48(direct(v55(v29(v135, v136)))(v135, v136)) : false))(v47(v29(v135, v136), symbol("separator")))) !== false) {return v25(null, v135)} else {return v24(v135, v136)}}, v21f = made(v21)   // more
const v22 = direct(value(symbol("beside")))   // beside
const v23 = (v139, v140) => {const v141 = v55(v55(v139)); if ((v47((v59(v141) !== false ? v57(v141) : false), symbol("syntax")) !== false ? v54(v55(v141)) : false) !== false) {return direct(v62(symbol("extend-table"), direct(value(symbol("load-mycelium")))(v22(value(symbol("current-file")), v56(v141)))))(v140)} else {return v140}}, v23f = made(v23)   // learn
const v24 = (v142, v143) => {return direct(v57(v29(v142, v143)))(v142, v143)}, v24f = made(v24)   // terms
const v25 = direct(value(symbol("cons")))   // cons
const v26 = (v144, v145, v146, v147) => {if (v28(v144, v147) !== false) {return v25(null, v144)} else {if (v47(v29(v144, v147), symbol("separator")) !== false) {return v26(v37(v144), v145, v146, v147)} else {if ((v38(v144) !== false ? ((v148) => v148 !== false ? v148 : (v146 !== false ? v46(v39(v144), v146) : false))(v48(v46(v145, v39(v144)))) : false) !== false) {return v25(null, v144)} else {if ((v38(v144) !== false ? (v146 !== false ? v46(v146, v39(v144)) : false) : false) !== false) {return v35(v144)} else {const v149 = (v146 !== false ? v146 : v39(v144)); const v150 = v57(v147); const v151 = v57(v55(v55(v147))); const v152 = v24(v144, v61(v150, v149, v151)); const v153 = v57(v152); const v154 = v55(v152); const v155 = v40(v144); const v156 = v26(v154, v145, v149, v61(v23(v25(symbol("#%group"), v25(v155, v153)), v150), v149, v151)); return v25(v25(v25(symbol("#%group"), v25(v155, v153)), v57(v156)), v55(v156))}}}}}, v26f = made(v26)   // groups
const v27 = (...v157) => {return false}, v27f = made(v27)   // never
const v28 = (v158, v159) => {return ((v160) => v160 !== false ? v160 : direct(v56(v55(v159)))(v158))(v47(v29(v158, v159), symbol("end")))}, v28f = made(v28)   // ends?
const v29 = (v161, v162) => {const v163 = v57(v162); return v32(v41(v161), v163)}, v29f = made(v29)   // rule
const v30 = direct(value(symbol("bound?")))   // bound?
const v31 = direct(value(symbol("string->symbol")))   // string->symbol
const v32 = (v164, v165) => {const v166 = v31(v164); return v62((v30(v166, v165) !== false ? v166 : symbol("%atom")), v165)}, v32f = made(v32)   // lookup
const v33 = direct(value(symbol("show")))   // show
const v34 = direct(value(symbol("error")))   // error
const v35 = (v167) => {return v34(v52(v61("line ", v33(v40(v167)), ": unexpected ", (v47(v41(v167), "") !== false ? "end of file" : v41(v167)))))}, v35f = made(v35)   // stray
const v36 = (v168, v169) => {const v170 = v55(v55(v55(v55(v55(v168))))); const v171 = v57(v170); v55(v170); return v58(v171, v57(v55(v55(v55(v55(v169))))))}, v36f = made(v36)   // touching?
const v37 = (v172) => {return direct(v57(v55(v55(v55(v55(v55(v55(v172))))))))()}, v37f = made(v37)   // next
const v38 = (v173) => {return v57(v55(v55(v55(v173))))}, v38f = made(v38)   // fresh?
const v39 = (v174) => {return v57(v55(v55(v174)))}, v39f = made(v39)   // col
const v40 = (v175) => {return v57(v55(v175))}, v40f = made(v40)   // line
const v41 = (v176) => {return v57(v176)}, v41f = made(v41)   // text
const v42 = direct(value(symbol("-")))   // -
const v43 = direct(value(symbol("substring")))   // substring
const v44 = (v177, v178, v179, v180, v181) => {const v182 = v49(value(symbol("blanks")), v177, v178); const v183 = v50(v177, v178, v182, v179, v180); const v184 = v49(value(symbol("token")), v177, v182); const v185 = v57(v183); const v186 = v57(v55(v183)); return v61(v43(v177, v182, v184), v185, v42(v182, v186), (v181 !== false ? v181 : v46(v179, v185)), v182, v184, made(() => {return v44(v177, v184, v185, v186, false)}))}, v44f = made(v44)   // lex
const v45 = direct(value(symbol("+")))   // +
const v46 = direct(value(symbol("<")))   // <
const v47 = direct(value(symbol("equal?")))   // equal?
const v48 = (v187) => {return v47(v187, false)}, v48f = made(v48)   // not
const v49 = direct(value(symbol("match-at")))   // match-at
const v50 = (v188, v189, v190, v191, v192) => {const v193 = v49(value(symbol("newline")), v188, v189); if ((v193 !== false ? v48(v46(v190, v193)) : false) !== false) {return v50(v188, v193, v190, v45(v191, 1), v193)} else {return v61(v191, v192)}}, v50f = made(v50)   // new-lines
const v51 = direct(value(symbol("string-append")))   // string-append
const v52 = (v194) => {return direct(value(symbol("apply")))(value(symbol("string-append")), v194)}, v52f = made(v52)   // join
const v53 = direct(value(symbol("null?")))   // null?
const v54 = (v195) => {if (v59(v195) !== false) {return v53(v55(v195))} else {return false}}, v54f = made(v54)   // one?
const v55 = direct(value(symbol("cdr")))   // cdr
const v56 = (v196) => {return v57(v55(v196))}, v56f = made(v56)   // second
const v57 = direct(value(symbol("car")))   // car
const v58 = direct(value(symbol("eq?")))   // eq?
const v59 = direct(value(symbol("pair?")))   // pair?
const v60 = (v197, v198) => {if (v59(v198) !== false) {return v58(v57(v198), v197)} else {return false}}, v60f = made(v60)   // is
const v61 = (...v199) => {return list(...v199)}, v61f = made(v61)   // list
const v62 = direct(value(symbol("eval")))   // eval
const v63 = (v200, v201, v202) => {return v62(v61(value(symbol("define")), v201, v61(value(symbol("quote")), v202)), v200)}, v63f = made(v63)   // put
return {"rewrite": v1f, "element": v2f, "elements": v4f, "lower": v5f, "spore": v6f, "word": v7f, "word?": v8f, "parse": v9f, "with": v12f, "alts": v14f, "bar?": v15f, "nest": v16f, "block": v17f, "atom": v19f, "then-more": v20f, "more": v21f, "learn": v23f, "terms": v24f, "groups": v26f, "never": v27f, "ends?": v28f, "rule": v29f, "lookup": v32f, "stray": v35f, "touching?": v36f, "next": v37f, "fresh?": v38f, "col": v39f, "line": v40f, "text": v41f, "lex": v44f, "new-lines": v50f, "join": v52f, "one?": v54f, "second": v56f, "is": v60f, "put": v63f}

