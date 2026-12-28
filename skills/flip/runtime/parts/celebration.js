var m=Object.defineProperty;var C=Object.getOwnPropertyDescriptor;var L=Object.getOwnPropertyNames;var k=Object.prototype.hasOwnProperty;var z=(e,t)=>{for(var l in t)m(e,l,{get:t[l],enumerable:!0})},N=(e,t,l,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of L(t))!k.call(e,a)&&a!==l&&m(e,a,{get:()=>t[a],enumerable:!(s=C(t,a))||s.enumerable});return e};var T=e=>N(m({},"__esModule",{value:!0}),e);var A={};z(A,{components:()=>j});module.exports=T(A);var $=require("react-components-swatches"),E=require("react-dom-react-dom-production"),i=require("react-components-goober-modern"),c=require("intelligent-ui-library-tokens"),I=require("react-components-styletag"),n=require("lang-core-validation-cdnbbpkk"),u=require("ours-helpers"),h={};(0,u.b)(h,{Celebration:()=>q});var v="--_openui-intelligent-celebration-drift",b="--_openui-intelligent-celebration-spin",D=i.b`
  to {
    transform: translate(var(${v}, 0), 105vh) rotate(var(${b}, 0deg));
    opacity: 0.7;
  }
`,g={root:"openui-intelligent-celebration",piece:"openui-intelligent-celebration-piece"},w={root:i.a`
    font-variation-settings: normal;
    position: fixed;
    inset: 0;
    z-index: 3000;
    overflow: hidden;
    pointer-events: none;
    @media (prefers-reduced-motion: reduce) {
      display: none;
    }
  `,piece:i.a`
    position: absolute;
    top: -12px;
    width: 8px;
    height: 12px;
    border-radius: 2px;
    animation: ${D} 1.6s cubic-bezier(0.2, 0.6, 0.4, 1) forwards;
  `},p=(0,u.c)((0,n.a)(),1),x=(0,u.c)((0,n.l)(),1),B=(0,u.c)((0,E.a)(),1),y=[c.a.chart1,c.a.chart2,c.a.chart3,c.a.chart4,c.a.chart5,c.a.chart6];function R({when:e,paused:t}){let{portalThemeClassName:l}=(0,$.c)(),[s,a]=(0,p.useState)(0),d=(0,p.useRef)(null),f=(0,p.useRef)(!1);return(0,p.useEffect)(()=>{let r=()=>{f.current=!0};return document.addEventListener("pointerdown",r,!0),document.addEventListener("keydown",r,!0),()=>{document.removeEventListener("pointerdown",r,!0),document.removeEventListener("keydown",r,!0)}},[]),(0,p.useEffect)(()=>{if(t)return;let r=e===!0;d.current===!1&&r&&f.current&&a(o=>o+1),d.current=r},[e,t]),(0,p.useEffect)(()=>{if(!s)return;let r=setTimeout(()=>a(0),2200);return()=>clearTimeout(r)},[s]),!s||typeof document>"u"?null:(0,B.createPortal)((0,x.jsx)("div",{className:(0,i.c)(w.root,g.root,l),"aria-hidden":!0,children:Array.from({length:70},(r,o)=>(0,x.jsx)("i",{className:(0,i.c)(w.piece,g.piece),style:{left:`${o*37%100}%`,background:y[o%y.length],animationDelay:`${o%10*40}ms`,animationDuration:`${1200+o*53%900}ms`,[v]:`${o*71%200-100}px`,[b]:`${o*97%720}deg`}},o))},s),document.body)}var S=n.b.object({when:n.b.boolean()}),_=(0,u.c)((0,n.l)(),1),q=(0,n.m)({name:"Celebration",props:S,description:"Bursts confetti when its condition turns true, e.g. Celebration($score == 5) at the end of a quiz.",component:function({props:e}){let t=(0,n.p)();return(0,_.jsx)(R,{when:e.when===!0,paused:t})}}),j=Object.values(h).flat().filter(e=>e?.name&&e?.component);
