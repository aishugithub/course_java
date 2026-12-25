const E=595.28,O=841.89,I={text:"F1",bold:"F2",code:"F3",italic:"F4",codeBold:"F5"},j={F1:"Helvetica",F2:"Helvetica-Bold",F3:"Courier",F4:"Helvetica-Oblique",F5:"Courier-Bold"},T=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584],B=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584],R={"€":128,"…":133,"‘":145,"’":146,"“":147,"”":148,"•":149,"–":150,"—":151,"™":153},b={"▶":"","►":"","✎":"*","₹":"Rs.","→":"->","←":"<-","⇒":"=>","≤":"<=","≥":">=","≠":"!=","≈":"~","✓":"v","✔":"v","✗":"x","✘":"x",ℹ:"","⊃":"contains","⊂":"is inside","▎":"","▲":"","▼":"","↺":"","⚡":"","✍":"","›":">","‹":"<","−":"-"," ":" "," ":" "," ":" "},y=new Set;function A($){let n="";for(const a of String($??"").replace(/\t/g,"    ").replace(/\r/g,"")){const o=a.codePointAt(0);o>=32&&o<127?n+=a:R[a]?n+=String.fromCharCode(R[a]):b[a]!==void 0?n+=A(b[a]):o>=160&&o<256?n+=a:o>65535||o>=9728&&o<10240||o>=65024&&o<65040||o===8205?n+="":o<32?n+=" ":(y.add(a),n+="?")}return n}function w($,n,a){if(n==="F3"||n==="F5")return $.length*.6*a;const o=n==="F2"?B:T;let s=0;for(let t=0;t<$.length;t++){const r=$.charCodeAt(t);s+=r>=32&&r<=126?o[r-32]:556}return s/1e3*a}const P=$=>$.replace(/[\\()]/g,n=>"\\"+n).replace(/[\x80-\xff]/g,n=>"\\"+n.charCodeAt(0).toString(8).padStart(3,"0")),c=$=>(Math.round($*100)/100).toString(),f=$=>{const n=$.replace("#","");return[0,2,4].map(a=>c(parseInt(n.slice(a,a+2),16)/255)).join(" ")};function H({title:$="Foothold"}={}){const n=[],a=[];let o=null;return{addPage(){o=[],n.push(o)},get pageCount(){return n.length},text(s,t,r,{font:i="F1",size:p=10,color:l="#1B2A41"}={}){o.push(`BT ${f(l)} rg /${i} ${c(p)} Tf ${c(t)} ${c(r)} Td (${P(s)}) Tj ET`)},rect(s,t,r,i,p){o.push(`${f(p)} rg ${c(s)} ${c(t)} ${c(r)} ${c(i)} re f`)},image(s,t,r,i,p){let l=a.indexOf(s);l<0&&(l=a.push(s)-1),o.push(`q ${c(i)} 0 0 ${c(p)} ${c(t)} ${c(r)} cm /Im${l} Do Q`)},line(s,t,r,i,{color:p="#1B2A41",width:l=.6,dash:u}={}){o.push(`q ${f(p)} RG ${c(l)} w [${u?u.map(c).join(" "):""}] 0 d ${c(s)} ${c(t)} m ${c(r)} ${c(i)} l S Q`)},poly(s,{fill:t,stroke:r,width:i=.8}={}){const p=s.map(([u,h],F)=>`${c(u)} ${c(h)} ${F?"l":"m"}`).join(" ")+" h",l=t&&r?"B":t?"f":"S";o.push(`q ${t?f(t)+" rg ":""}${r?f(r)+" RG ":""}${c(i)} w ${p} ${l} Q`)},output(){const s=[],t=e=>(s.push(e),s.length),r=t(null),i=t(null),l=Object.keys(j).map(e=>[e,t(`<< /Type /Font /Subtype /Type1 /BaseFont /${j[e]} /Encoding /WinAnsiEncoding >>`)]).map(([e,g])=>`/${e} ${g} 0 R`).join(" "),u=a.map((e,g)=>{const x=atob(e.z);return`/Im${g} ${t(`<< /Type /XObject /Subtype /Image /Width ${e.w} /Height ${e.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode /Length ${x.length} >>
stream
${x}
endstream`)} 0 R`}).join(" "),h=n.map(e=>{const g=e.join(`
`),x=t(`<< /Length ${g.length} >>
stream
${g}
endstream`);return t(`<< /Type /Page /Parent ${i} 0 R /MediaBox [0 0 ${595.28} ${841.89}] /Resources << /Font << ${l} >>${u?` /XObject << ${u} >>`:""} >> /Contents ${x} 0 R >>`)});s[r-1]=`<< /Type /Catalog /Pages ${i} 0 R >>`,s[i-1]=`<< /Type /Pages /Kids [${h.map(e=>`${e} 0 R`).join(" ")}] /Count ${h.length} >>`;const F=t(`<< /Title (${P(A($))}) /Producer (Foothold) >>`);let d=`%PDF-1.4
%âãÏÓ
`;const m=[];s.forEach((e,g)=>{m.push(d.length),d+=`${g+1} 0 obj
${e}
endobj
`});const C=d.length;d+=`xref
0 ${s.length+1}
0000000000 65535 f 
`+m.map(e=>`${String(e).padStart(10,"0")} 00000 n 
`).join(""),d+=`trailer
<< /Size ${s.length+1} /Root ${r} 0 R /Info ${F} 0 R >>
startxref
${C}
%%EOF
`;const S=new Uint8Array(d.length);for(let e=0;e<d.length;e++)S[e]=d.charCodeAt(e)&255;return S}}}export{I as F,O as P,E as a,H as c,A as t,w};
