var S=Object.create;var c=Object.defineProperty;var j=Object.getOwnPropertyDescriptor;var _=Object.getOwnPropertyNames;var z=Object.getPrototypeOf,A=Object.prototype.hasOwnProperty;var M=(t,e)=>{for(var r in e)c(t,r,{get:e[r],enumerable:!0})},v=(t,e,r,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of _(e))!A.call(t,n)&&n!==r&&c(t,n,{get:()=>e[n],enumerable:!(o=j(e,n))||o.enumerable});return t};var b=(t,e,r)=>(r=t!=null?S(z(t)):{},v(e||!t||!t.__esModule?c(r,"default",{value:t,enumerable:!0}):r,t)),$=t=>v(c({},"__esModule",{value:!0}),t);var H={};M(H,{a:()=>y});module.exports=$(H);var i=require("react-components-goober-modern"),m=require("lang-core-validation-cdnbbpkk"),p=require("ours-helpers"),h={root:"openui-intelligent-math",block:"openui-intelligent-math--block"},d={root:i.a`
    font-variation-settings: normal;
    & .katex {
      font-size: 1.12em;
    }
  `,block:i.a`
    box-sizing: border-box;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 4px 0;
    & .katex-display {
      margin: 0;
    }
  `},f=(0,p.c)((0,m.a)(),1),s=(0,p.c)((0,m.l)(),1),g,x;function q(){let[t,e]=(0,f.useState)(!!g);return(0,f.useEffect)(()=>{if(t)return;let r=!0;return x??=Promise.all([Promise.resolve().then(()=>b(require("katex-katex"))),Promise.resolve().then(()=>b(require("ours-styles"))).catch(()=>{})]).then(([o])=>{g=o.default}),x.then(()=>{r&&e(!0)},()=>{x=void 0}),()=>{r=!1}},[t]),t?g:void 0}var w={"	":"t","\n":"n","\r":"r"},k=new Set("times theta tau text to tan tanh top triangle tilde tfrac textbf textit textrm therefore nu ne neq nabla not neg ni notin nleq ngeq nmid nexists nearrow nwarrow natural rho right rangle rightarrow rfloor rceil rvert rVert".split(" ")),T=t=>/[\f\x08]/.test(t)||[...t.matchAll(/\t([a-zA-Z]+)/g)].some(e=>k.has(`t${e[1]}`)),E=t=>{let e=T(t);return t.replace(/\f/g,"\\f").replace(/\x08/g,"\\b").replace(/(\\\\[ \t]*)?([\t\n\r])([a-zA-Z]+)/g,(r,o,n,l,a,u)=>o&&n!=="	"||n===`
`&&!e&&a>0&&!/[ \t]/.test(u[a-1])?r:k.has(w[n]+l)?`${o??""}\\${w[n]}${l}`:r)};function y({tex:t,inline:e,streaming:r}){let o=q(),n=(0,f.useRef)("");if(!o)return e?(0,s.jsx)("code",{children:t}):(0,s.jsx)("div",{children:(0,s.jsx)("code",{children:t})});let l=u=>o.renderToString(E(t),{displayMode:!e,throwOnError:u,trust:!1,strict:"ignore",output:"htmlAndMathml"}),a;try{a=n.current=l(!0)}catch{a=r?n.current:l(!1)}return e?(0,s.jsx)("span",{className:(0,i.c)(d.root,h.root),dangerouslySetInnerHTML:{__html:a}}):(0,s.jsx)("div",{className:(0,i.c)(d.root,h.root,d.block,h.block),dangerouslySetInnerHTML:{__html:a}})}
