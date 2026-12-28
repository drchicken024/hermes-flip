var k=Object.defineProperty;var O=Object.getOwnPropertyDescriptor;var P=Object.getOwnPropertyNames;var W=Object.prototype.hasOwnProperty;var _=(e,t)=>{for(var n in t)k(e,n,{get:t[n],enumerable:!0})},B=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let c of P(t))!W.call(e,c)&&c!==n&&k(e,c,{get:()=>t[c],enumerable:!(i=O(t,c))||i.enumerable});return e};var G=e=>B(k({},"__esModule",{value:!0}),e);var Z={};_(Z,{components:()=>L});module.exports=G(Z);var V=require("intelligent-ui-library-field-styles"),y=require("intelligent-ui-library-controls"),te=require("intelligent-ui-library-schemas"),re=require("intelligent-ui-library-markdownblocks"),ne=require("intelligent-ui-library-math"),ae=require("intelligent-ui-library-flow-styles"),le=require("intelligent-ui-library-link-styles"),T=require("intelligent-ui-library-button-styles"),ie=require("react-components-button-styles"),se=require("react-components-categoryfallbacks"),oe=require("ours-spellings"),ue=require("lucide-react-icon"),ce=require("react-dom-react-dom-production"),m=require("react-components-goober-modern"),C=require("intelligent-ui-library-tokens"),me=require("react-components-styletag"),r=require("lang-core-validation-cdnbbpkk"),$=require("ours-helpers"),D={};(0,$.b)(D,{Timer:()=>X});var z="--_openui-intelligent-timer-time-color",I={root:"openui-intelligent-timer",read:"openui-intelligent-timer-read",time:"openui-intelligent-timer-time",actions:"openui-intelligent-timer-actions"},N={root:m.a`
    box-sizing: border-box;
    font-variation-settings: normal;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    min-width: 0;
    padding: 12px 16px;
    border: 1px solid ${C.a.border};
    border-radius: ${C.a.radiusLg};
    &[data-state="running"] {
      ${z}: ${C.a.ink};
    }
    &[data-state="done"] {
      ${z}: ${C.a.success};
    }
  `,read:m.a`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  `,time:m.a`
    color: var(${z}, inherit);
    font-size: 32px;
    line-height: 1.1;
    font-weight: 640;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.01em;
  `,actions:m.a`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    & > .openui-button.openui-intelligent-button {
      overflow-wrap: normal;
    }
  `},h=(0,$.c)((0,r.a)(),1),w=(0,$.c)((0,r.l)(),1),H=e=>{let t=Math.floor(e/3600),n=Math.floor(e%3600/60),i=e%60,c=t?String(n).padStart(2,"0"):String(n);return`${t?`${t}:`:""}${c}:${String(i).padStart(2,"0")}`};function J({seconds:e,onSecondsChange:t,label:n,disabled:i,resume:c,onRunChange:d,rootRef:R}){let s=Number.isFinite(e)?Math.max(0,Math.floor(e)):0,[a,f]=(0,h.useState)(c?.running??!1),v=(0,h.useRef)({left:s,running:a,setValue:t});v.current={left:s,running:a,setValue:t};let[u,g]=(0,h.useState)(c?.startedAt??null),x=(0,h.useRef)(s);(0,h.useEffect)(()=>{s!==x.current&&(x.current=s,g(b=>b===null?b:v.current.running?s:null))},[s]);let S=(0,h.useRef)(d);S.current=d,(0,h.useEffect)(()=>{S.current?.(a,u)},[a,u]),(0,h.useEffect)(()=>{if(!a)return;let b=setInterval(()=>{let j=Math.max(0,v.current.left-1);v.current.left=j,x.current=j,v.current.setValue(j),j===0&&f(!1)},1e3);return()=>clearInterval(b)},[a]);let l=()=>{!a&&u===null&&g(s),f(!a)},p=()=>{f(!1),u!==null&&(x.current=u,t(u)),g(null)},o=s===0&&u!==null;return(0,w.jsxs)("div",{ref:R,className:(0,m.c)(N.root,I.root),"data-state":o?"done":a?"running":void 0,role:"timer","aria-label":n||"Timer",children:[(0,w.jsxs)("div",{className:(0,m.c)(N.read,I.read),children:[n&&(0,w.jsx)("span",{className:(0,m.c)(V.b.label,V.a.label),children:n}),(0,w.jsx)("span",{className:(0,m.c)(N.time,I.time),children:H(s)})]}),(0,w.jsxs)("div",{className:(0,m.c)(N.actions,I.actions),children:[(0,w.jsx)(T.a,{variant:"solid",size:"sm",icon:a?"pause":"play",disabled:i||s===0,onClick:l,children:a?"Pause":u===null||s===0?"Start":"Resume"}),(0,w.jsx)(T.a,{variant:"ghost",size:"sm",icon:"rotate-ccw",disabled:i||u===null,onClick:p,children:"Reset"})]})]})}var K=r.b.object({seconds:(0,r.u)(r.b.number().optional()),label:r.b.string().optional()}),M=(0,$.c)((0,r.a)(),1),q=(0,$.c)((0,r.l)(),1),F=new WeakMap,Q=e=>{let t=F.get(e);return t||F.set(e,t=new Map),t};function U(e){let t=e;for(let n=e;n;n=n.parentElement?.closest('[class*="openui-intelligent-"]')??null)t=n;return t}var X=(0,r.m)({name:"Timer",props:K,description:"Countdown with start, pause and reset. It counts the bound seconds down to 0, so other statements can react, e.g. $left == 0.",component:e=>(0,q.jsx)(Y,{...e})}),Y=({props:e,statementId:t})=>{let n=(0,y.i)(e.label,t,"Timer"),i=(0,y.b)(n,e.seconds??0),c=(0,r.p)(),d=typeof i.value=="number"?i.value:Number(i.value),R=(0,r.q)(),s=(0,r.s)(),a=Q(R),f=`${s??""}\0${n}`,v=({target:l,path:p=[]})=>p.reduce((o,b)=>o?.[b],R(void 0,l)),[u]=(0,M.useState)(()=>{let l=a.get(f);if(!l||l.left!==d)return;let p=l.running?Math.max(0,l.left-Math.floor((Date.now()-l.at)/1e3)):l.left;return{running:l.running&&p>0,startedAt:l.startedAt,left:p}});(0,M.useEffect)(()=>{u&&u.left!==d&&i.setValue(u.left)},[]);let g=(0,M.useRef)({running:!1,startedAt:null,left:d});g.current.left=d;let x=(0,M.useRef)(null),S=(0,M.useRef)({read:()=>d,write:i.setValue});return S.current={read:()=>Number((0,r.g)(e.seconds)?v(e.seconds):R(s,n)),write:i.setValue},(0,M.useEffect)(()=>{a.get(f)?.stop?.();let l=U(x.current),p=g.current;return()=>{let o={...p,at:Date.now()};if(a.set(f,o),!o.running)return;let{read:b,write:j}=S.current,E=setInterval(()=>{if(!l?.isConnected||b()!==o.left)return clearInterval(E);let A=Math.floor((Date.now()-o.at)/1e3);A<1||(o.left=Math.max(0,o.left-A),o.at+=A*1e3,o.left===0&&(o.running=!1,clearInterval(E)),j(o.left))},1e3);o.stop=()=>clearInterval(E)}},[a,f]),(0,q.jsx)(J,{seconds:d,onSecondsChange:i.setValue,label:e.label,disabled:c,resume:u,rootRef:x,onRunChange:(l,p)=>{g.current.running=l,g.current.startedAt=p}})},L=Object.values(D).flat().filter(e=>e?.name&&e?.component);
