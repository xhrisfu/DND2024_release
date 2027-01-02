import{r as i}from"./apiManagementStore-BvOHi-S-.js";import{C as _,R}from"./cotSteps-B1Lj43gu.js";import{V as u}from"./vendor-core-BWC_mxwQ.js";const c="dnd-reasoning-reveal-folded";function v(){try{return typeof i<"u"&&i.getItem(c)==="1"}catch{return!1}}const p=u(v());function I(e){p.value=e;try{e?i.setItem(c,"1"):i.removeItem(c)}catch{}}const E=Object.fromEntries([..._,...R].filter(e=>e.label).map(e=>[e.tag,e.label])),d=Object.fromEntries([..._,...R].map(e=>[e.tag,e.sensitivity])),T="〔内幕推演已折叠——避免剧透〕";function S(e,l=[]){let n=String(e||"");const m=p.value,r=l.length?{...E,...Object.fromEntries(l.map(t=>[t.tag,t.label]))}:E,f=l.length?{...d,...Object.fromEntries(l.map(t=>[t.tag,t.sensitivity]))}:d;n=n.replace(/<([A-Za-z0-9_一-鿿]+)\s*>([\s\S]*?)<\/\1\s*>/g,(t,o,s)=>{const g=r[o]?`
【${r[o]}】`:`
`;return!m&&f[o]==="folded"?`${g}${T}
`:`${g}${s}
`});const a=/<([A-Za-z0-9_一-鿿]+)\s*>/.exec(n);if(!m&&a&&f[a[1]]==="folded"){const t=r[a[1]]?`
【${r[a[1]]}】`:`
`;n=n.slice(0,a.index)+`${t}〔推演中…〕`}return n.replace(/<(\/?)([A-Za-z0-9_一-鿿]+)\s*>/g,(t,o,s)=>o?`
`:r[s]?`
【${r[s]}】`:`
`).replace(/思考结束[，,]\s*闭合思维链。?/g,"").replace(/[ \t]*\n[ \t]*/g,`
`).replace(/\n{2,}/g,`
`).trim()}export{S as f,p as r,I as s};
