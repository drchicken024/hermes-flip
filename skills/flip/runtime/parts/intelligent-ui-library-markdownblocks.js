var A=Object.defineProperty;var ie=Object.getOwnPropertyDescriptor;var ne=Object.getOwnPropertyNames;var ae=Object.prototype.hasOwnProperty;var le=(a,e)=>{for(var i in e)A(a,i,{get:e[i],enumerable:!0})},re=(a,e,i,t)=>{if(e&&typeof e=="object"||typeof e=="function")for(let l of ne(e))!ae.call(a,l)&&l!==i&&A(a,l,{get:()=>e[l],enumerable:!(t=ie(e,l))||t.enumerable});return a};var oe=a=>re(A({},"__esModule",{value:!0}),a);var ve={};le(ve,{a:()=>Z,b:()=>f,c:()=>m,d:()=>x,e:()=>C});module.exports=oe(ve);var F=require("intelligent-ui-library-math"),V=require("intelligent-ui-library-flow-styles"),y=require("intelligent-ui-library-link-styles"),Y=require("intelligent-ui-library-button-styles"),n=require("react-components-goober-modern"),k=require("intelligent-ui-library-tokens"),_=require("lang-core-validation-cdnbbpkk"),I=require("ours-helpers"),z={container:"openui-table-container",root:"openui-table",footer:"openui-table-footer",row:"openui-table-row",header:"openui-table-header",body:"openui-table-body"},B={container:n.a`
    position: relative;
    width: 100%;
    overflow: auto;
    border: 1px solid var(--openui-border-default, oklch(0.097 0 0 / 0.06));
    border-radius: var(--openui-radius-2xl, 14px);
  `,root:n.a`
    font: var(--openui-text-body-sm, 400 14px/1.5 "Inter", sans-serif);
    letter-spacing: var(--openui-text-body-sm-letter-spacing, -0.01em);
    font-variation-settings: var(--openui-font-variation-regular, "wght" 440);

    width: 100%;
    caption-side: bottom;
    border-collapse: collapse;
  `,footer:n.a`
    border-top: 1px solid var(--openui-border-default, oklch(0.097 0 0 / 0.06));
  `,row:n.a`
    border-bottom: 1px solid var(--openui-border-default, oklch(0.097 0 0 / 0.06));
    &:nth-child(even) {
      background-color: var(--openui-highlight-subtle, oklch(0.097 0 0 / 0.02));
    }
    &:last-child {
      border-bottom: 0;
    }
  `},K={root:"openui-table-cell",align:{left:"openui-table-cell--align-left",center:"openui-table-cell--align-center",right:"openui-table-cell--align-right"}},se={root:n.a`
    padding-top: var(--openui-space-m, 12px);
    padding-bottom: var(--openui-space-m, 12px);
    padding-left: var(--openui-space-m, 12px);
    padding-right: var(--openui-space-m, 12px);
    color: var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1));

    white-space: nowrap;
  `,align:{left:n.a`
      text-align: left;
      justify-content: flex-start;
    `,center:n.a`
      text-align: center;
      justify-content: center;
    `,right:n.a`
      text-align: right;
      justify-content: flex-end;
    `}},q={root:"openui-table-head",label:"openui-table-head-label",content:"openui-table-head-content",icon:"openui-table-head-icon",align:{left:"openui-table-head--align-left",center:"openui-table-head--align-center",right:"openui-table-head--align-right"}},de={root:n.a`
    padding-top: var(--openui-space-m, 12px);
    padding-bottom: var(--openui-space-m, 12px);
    padding-left: var(--openui-space-m, 12px);
    padding-right: var(--openui-space-m, 12px);
    color: var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1));

    border-bottom: 1px solid var(--openui-border-default, oklch(0.097 0 0 / 0.06));
  `,label:n.a`
    font: var(--openui-text-body-sm, 400 14px/1.5 "Inter", sans-serif);
    letter-spacing: var(--openui-text-body-sm-letter-spacing, -0.01em);
    font-variation-settings: var(--openui-font-variation-regular, "wght" 440);
    color: var(--openui-text-neutral-secondary, oklch(0.097 0 0 / 0.6));
    display: inline-flex;
    flex-grow: 1;
    justify-content: var(--_openui-table-head-label-justify, left);
  `,content:n.a`
    display: flex;
    align-items: center;
    gap: var(--openui-space-2xs, 4px);
    text-align: var(--_openui-table-head-align, inherit);
    justify-content: var(--_openui-table-head-justify, normal);
  `,icon:n.a`
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--openui-text-neutral-secondary, oklch(0.097 0 0 / 0.6));
  `,align:{left:n.a`
      --_openui-table-head-align: left;
      --_openui-table-head-justify: flex-start;
      --_openui-table-head-label-justify: left;
    `,center:n.a`
      --_openui-table-head-align: center;
      --_openui-table-head-justify: center;
      --_openui-table-head-label-justify: center;
    `,right:n.a`
      --_openui-table-head-align: right;
      --_openui-table-head-justify: flex-end;
      --_openui-table-head-label-justify: flex-end;
    `}},N=(0,I.c)((0,_.a)(),1),w=(0,I.c)((0,_.l)(),1),O=N.default.forwardRef(({className:a,containerRef:e,containerClassName:i,containerStyle:t,...l},d)=>{let r=B;return(0,w.jsx)("div",{ref:e,className:(0,n.c)(r.container,z.container,i),style:t,children:(0,w.jsx)("table",{ref:d,className:(0,n.c)(r.root,z.root,a),...l})})});O.displayName="Table";var W=N.default.forwardRef(({className:a,...e},i)=>(0,w.jsx)("thead",{ref:i,className:(0,n.c)(z.header,a),...e}));W.displayName="TableHeader";var X=N.default.forwardRef(({className:a,...e},i)=>(0,w.jsx)("tbody",{ref:i,className:(0,n.c)(z.body,a),...e}));X.displayName="TableBody";var pe=N.default.forwardRef(({className:a,...e},i)=>(0,w.jsx)("tfoot",{ref:i,className:(0,n.c)(B.footer,z.footer,a),...e}));pe.displayName="TableFooter";var M=N.default.forwardRef(({className:a,...e},i)=>(0,w.jsx)("tr",{ref:i,className:(0,n.c)(B.row,z.row,a),...e}));M.displayName="TableRow";var D=N.default.forwardRef(({className:a,children:e,icon:i,align:t,...l},d)=>{let r=de;return(0,w.jsx)("th",{ref:d,className:(0,n.c)(r.root,q.root,t&&r.align[t],q.align[t??"left"],a),...l,children:(0,w.jsxs)("div",{className:(0,n.c)(r.content,q.content),children:[i&&(0,w.jsx)("div",{className:(0,n.c)(r.icon,q.icon),children:i}),(0,w.jsx)("div",{className:(0,n.c)(r.label,q.label),children:e})]})})});D.displayName="TableHead";var E=N.default.forwardRef(({className:a,align:e,...i},t)=>{let l=se;return(0,w.jsx)("td",{ref:t,className:(0,n.c)(l.root,K.root,l.align[e??"left"],K.align[e??"left"],a),...i})});E.displayName="TableCell";var $=(0,I.c)((0,_.l)(),1),ce=n.a`
  /* Header labels are flex items. Keep numeric headings on the physical right
     even when the table's inline start is on the right. */
  & .openui-table-head:not(.openui-table-head--align-right) {
    text-align: start;
    --_openui-table-head-label-justify: flex-start;
  }
  & .openui-table-head--align-right {
    --_openui-table-head-label-justify: right;
  }
  & .openui-table-cell:not(.openui-table-cell--align-right) {
    text-align: start;
    white-space: normal;
    overflow-wrap: break-word;
  }
  & .openui-table-cell .openui-intelligent-link {
    overflow-wrap: inherit;
  }
  & .openui-table-cell--align-right {
    font-variant-numeric: tabular-nums;
  }
`,ue=/^[-+−]?[$€£¥₹]?\s?\d[\d,]*(\.\d+)?\s?(%|[kmb]|bn|ms|s|sec|min|hr?|hrs|days?|kg|g|mg|lbs?|km|m|cm|mm|ft|mi|ml|l|°[cf]|[kmgt]?b|km\/h|mph)?$/i;function Z({columns:a,rows:e,header:i,cell:t,className:l}){let d=a.map((r,s)=>{let p=e.map(o=>o[s]).filter(o=>o!=null&&o!==""&&!(typeof o=="string"&&/^(n\/a|—|–|-)$/i.test(o.trim())));return p.length>0&&p.every(o=>typeof o=="number"||typeof o=="string"&&ue.test(o.trim()))});return(0,$.jsxs)(O,{className:[ce,l].filter(Boolean).join(" "),containerStyle:{boxSizing:"border-box"},children:[(0,$.jsx)(W,{children:(0,$.jsx)(M,{children:a.map((r,s)=>(0,$.jsx)(D,{align:d[s]?"right":void 0,children:i?i(r):r},s))})}),(0,$.jsx)(X,{children:e.map((r,s)=>(0,$.jsx)(M,{children:a.map((p,o)=>(0,$.jsx)(E,{align:d[o]?"right":void 0,children:t(r[o])},o))},s))})]})}var f={root:"openui-intelligent-markdown",strong:"openui-intelligent-markdown-strong",code:"openui-intelligent-markdown-code",block:"openui-intelligent-markdown-block",heading:"openui-intelligent-markdown-heading",headingLevel:{1:"openui-intelligent-markdown-heading--level-1",2:"openui-intelligent-markdown-heading--level-2",3:"openui-intelligent-markdown-heading--level-3",4:"openui-intelligent-markdown-heading--level-4"},list:"openui-intelligent-markdown-list",listItem:"openui-intelligent-markdown-list-item",quote:"openui-intelligent-markdown-quote",codeBlock:"openui-intelligent-markdown-code-block",rule:"openui-intelligent-markdown-rule",tableScroll:"openui-intelligent-markdown-table-scroll",table:"openui-intelligent-markdown-table"},L="--_openui-intelligent-markdown-gap",m={root:n.a`
    font-variation-settings: normal;
    --_openui-intelligent-strong-weight: 640;
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: 16px;
    line-height: 1.65;
    overflow-wrap: anywhere;
    ${(0,V.d)("&")}
  `,strong:n.a`
    font-weight: var(--_openui-intelligent-strong-weight, bolder);
  `,code:n.a`
    box-sizing: border-box;
    padding: 1px 5px;
    border-radius: 5px;
    background: ${k.a.surface};
    font-family: ${k.a.mono};
    font-size: 0.88em;
  `,block:n.a`
    margin: var(${L}, 0) 0 0;
  `,gap:{list:n.a`
      ${L}: 6px;
    `,afterHeading:n.a`
      ${L}: 8px;
    `,normal:n.a`
      ${L}: 12px;
    `,beforeHeading:n.a`
      ${L}: 26px;
    `},heading:n.a`
    font-weight: 640;
    color: ${k.a.ink};
  `,headingLevel:{1:n.a`
      font-size: 22px;
      letter-spacing: -0.5px;
      line-height: 1.3;
    `,2:n.a`
      font-size: 19px;
      letter-spacing: -0.3px;
      line-height: 1.35;
    `,3:n.a`
      font-size: 16px;
      line-height: 1.4;
    `,4:n.a`
      font-size: 16px;
      line-height: 1.4;
    `},list:n.a`
    box-sizing: border-box;
    padding-inline-start: 1.4em;
    display: flex;
    flex-direction: column;
    gap: 6px;
  `,listItem:n.a`
    box-sizing: border-box;
    padding-inline-start: 2px;
    &::marker {
      color: ${k.a.muted};
    }
  `,orderedItem:n.a`
    &::marker {
      font-variant-numeric: tabular-nums;
      font-weight: 560;
    }
  `,quote:n.a`
    box-sizing: border-box;
    padding: 14px 16px;
    border-inline-start: 3px solid ${k.a.ink};
    border-start-end-radius: 12px;
    border-end-end-radius: 12px;
    background: ${k.a.surface};
    color: ${k.a.ink};
  `,codeBlock:n.a`
    box-sizing: border-box;
    padding: 14px 16px;
    overflow-x: auto;
    border-radius: ${k.a.radiusMd};
    background: ${k.a.surface};
    font: 13px/1.6 ${k.a.mono};
  `,rule:n.a`
    box-sizing: border-box;
    width: 100%;
    height: 0;
    margin: var(${L}, 20px) 0 20px;
    border: 0;
    border-top: 1px solid ${k.a.border};
  `},ge=(0,I.c)((0,_.a)(),1),c=(0,I.c)((0,_.l)(),1),he=/(`[^`\n]+`)|(\*\*[^*\n]+?\*\*|(?<![\p{L}\p{N}])__[^_\n]+?__(?![\p{L}\p{N}]))|(~~[^~\n]+?~~)|(\*[^*\s][^*\n]*?\*|(?<![\p{L}\p{N}])_[^_\s][^_\n]*?_(?![\p{L}\p{N}]))|(!\[[^\]\n]*\]\([^)\s]+\)|\[[^\]\n]+\]\([^)\s]+\))|((?<![\\$\p{L}\p{N}])\$(?![\s$])[^$\n]*?[^\s$\\,/;:]\$(?![\d$]))|(\$\$[^$\n]+\$\$|\\\([^\n]+?\\\)|\\\[[^\n]+?\\\])/u,me=/(?<![\p{L}\p{N}_\\])[a-zA-Z][_^]\{[a-zA-Z0-9 +\-]*\\(?:pi|theta|alpha|beta|gamma|omega|infty)\b[a-zA-Z0-9 +\-]*\}/gu;function G(a,e,i){let t=0;for(let l of e.matchAll(me))l.index>t&&a.push(e.slice(t,l.index)),a.push((0,c.jsx)(F.a,{inline:!0,tex:l[0]},i+"-math-"+l.index)),t=l.index+l[0].length;t<e.length&&a.push(e.slice(t))}function x(a,e="i"){let i=[],t=a,l=0;for(;t;){let d=he.exec(t);if(!d){G(i,t,e+"-"+l);break}d.index&&G(i,t.slice(0,d.index),e+"-"+l);let r=d[0],s=`${e}-${l++}`;if(d[1])i.push((0,c.jsx)("code",{className:(0,n.c)(m.code,f.code),children:r.slice(1,-1)},s));else if(d[2])i.push((0,c.jsx)("strong",{className:(0,n.c)(m.strong,f.strong),children:x(r.slice(2,-2),s)},s));else if(d[3])i.push((0,c.jsx)("s",{children:x(r.slice(2,-2),s)},s));else if(d[4])i.push((0,c.jsx)("em",{children:x(r.slice(1,-1),s)},s));else if(d[6]||d[7]){let p=d[7]?2:1;i.push((0,c.jsx)(F.a,{inline:!0,tex:r.slice(p,-p)},s))}else{let p=r.indexOf("]("),o=r.slice(r.startsWith("!")?2:1,p)||"Image",u=(0,y.b)(r.slice(p+2,-1));i.push(u?(0,c.jsx)("a",{className:(0,n.c)(y.e.root,y.d.root),href:u,target:"_blank",rel:"noopener noreferrer",children:x(o,s)},s):(0,c.jsx)(ge.Fragment,{children:x(o,s)},s))}t=t.slice(d.index+r.length)}return i.length===1?i[0]:i}var J=/^\s{0,3}([-*+]|(\d+)[.)])\s+(.*)$/,T=/^(\s*)([-*+]|(\d+)[.)])\s+(.*)$/,S=a=>a.length-a.trimStart().length,P=/^\[([ xX])\]\s+/,Q=/^\s*```/,fe=/^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/,H=(a,e)=>a[e].includes("|")&&e+1<a.length&&fe.test(a[e+1]),U=a=>a.trim().replace(/^\||\|$/g,"").split("|").map(e=>e.trim());function xe(a){let e=a.replace(/\r\n?/g,`
`).split(`
`),i=[],t=0;for(;t<e.length;){let l=e[t];if(!l.trim()){t++;continue}if(/^\s*```/.test(l)){let p=/^\s*```\s*([\w.+#-]*)/.exec(l)?.[1]??"",o=[];for(t++;t<e.length&&!/^\s*```/.test(e[t]);t++)o.push(e[t]);i.push({kind:"code",text:o.join(`
`),lang:p}),t++;continue}let d=/^(#{1,6})\s+(.*)$/.exec(l);if(d){i.push({kind:"h",level:d[1].length,text:d[2]}),t++;continue}if(/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)){i.push({kind:"hr"}),t++;continue}if(H(e,t)){let p=U(l),o=[];for(t+=2;t<e.length&&e[t].includes("|")&&e[t].trim();t++)o.push(U(e[t]));let u=Math.max(p.length,...o.map(j=>j.length));for(;p.length<u;)p.push("");i.push({kind:"table",head:p,rows:o});continue}if(/^\s*>/.test(l)){let p=[];for(;t<e.length&&/^\s*>/.test(e[t]);t++)p.push(e[t].replace(/^\s*>\s?/,""));i.push({kind:"quote",text:p.join(" ")});continue}let r=J.exec(l);if(r){let p=!!r[2],o=S(l),u=[];for(;t<e.length;t++){if(!e[t].trim()&&u.length){let h=t+1;for(;h<e.length&&!e[h].trim();)h++;let b=h<e.length?T.exec(e[h]):null,R=b&&S(e[h])<=o+1&&!!b[3]===p;if(h<e.length&&!R&&S(e[h])>=o+2)u[u.length-1].inner.push(...e.slice(t,h).map(()=>""));else if(!R)break;t=h-1;continue}let j=T.exec(e[t]),g=S(e[t]);if(j&&g<=o+1){if(!!j[3]!==p)break;u.push({text:j[4],inner:[]})}else if(e[t].trim()&&g>=o+2&&u.length)u[u.length-1].inner.push(e[t]);else break}i.push({kind:"list",ordered:p,start:p?Number(r[2]):1,items:u.map(({text:j,inner:g})=>{let h=g.some((v,te)=>!v.trim()||Q.test(v)||H(g,te));if(!h&&!g.some(v=>T.test(v)))return{text:[j,...g.map(v=>v.trim())].join(" ")};let b=0;for(;h&&b<g.length&&g[b].trim()&&!T.test(g[b])&&!Q.test(g[b])&&!H(g,b)&&!/^\s*(>|#{1,6}\s)/.test(g[b]);)b++;let R=g.slice(b),ee=Math.min(...R.filter(v=>v.trim()).map(S));return{text:[j,...g.slice(0,b).map(v=>v.trim())].join(" "),sub:R.map(v=>v.slice(ee)).join(`
`)}})});continue}let s=[];for(;t<e.length&&e[t].trim()&&!J.test(e[t])&&!H(e,t)&&!/^(#{1,6})\s|^\s*```|^\s*>/.test(e[t]);t++)s.push(e[t].trim());i.push({kind:"p",text:s.join(" ")})}return i}function be(a,e){return!a||e.kind==="hr"||a.kind==="hr"?null:a.kind==="h"?"afterHeading":e.kind==="h"?"beforeHeading":a.kind==="p"&&e.kind==="list"?"list":"normal"}function C({text:a}){let e=xe(a);return(0,c.jsx)(c.Fragment,{children:e.map((i,t)=>{let l=`b${t}`,d=be(e[t-1],i),r=(0,n.c)(m.block,f.block,d&&m.gap[d]);switch(i.kind){case"p":return(0,c.jsx)("p",{dir:(0,y.a)(i.text),className:r,children:x(i.text,l)},l);case"quote":return(0,c.jsx)("blockquote",{dir:(0,y.a)(i.text),className:(0,n.c)(r,m.quote,f.quote),children:x(i.text,l)},l);case"h":{let s=Math.min(4,i.level);return(0,c.jsx)("div",{dir:"auto",role:"heading","aria-level":i.level+1,className:(0,n.c)(r,m.heading,f.heading,m.headingLevel[s],f.headingLevel[s]),children:x(i.text,l)},l)}case"code":return(0,c.jsx)("div",{className:r,children:(0,c.jsx)(Y.b,{code:i.text,language:i.lang})},l);case"hr":return(0,c.jsx)("hr",{className:(0,n.c)(m.rule,f.rule,d&&m.gap[d])},l);case"list":{let s=(0,n.c)(r,m.list,f.list),p=(0,y.a)(i.items.map(u=>u.text).join(" ")),o=i.items.map((u,j)=>(0,c.jsxs)("li",{className:(0,n.c)(m.listItem,f.listItem,i.ordered&&m.orderedItem),style:P.test(u.text)?{listStyleType:"none"}:void 0,children:[x(u.text.replace(P,(g,h)=>h===" "?"\u2610 ":"\u2611 "),`${l}-${j}`),u.sub?(0,c.jsx)(C,{text:u.sub}):null]},j));return i.ordered?(0,c.jsx)("ol",{start:i.start,dir:p,className:s,children:o},l):(0,c.jsx)("ul",{dir:p,className:s,children:o},l)}case"table":return(0,c.jsx)("div",{className:(0,n.c)(r,f.tableScroll),children:(0,c.jsx)(Z,{columns:i.head,rows:i.rows,header:x,cell:s=>x(String(s??"")),className:f.table})},l)}})})}
