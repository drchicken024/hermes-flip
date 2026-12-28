var g=Object.defineProperty;var D=Object.getOwnPropertyDescriptor;var R=Object.getOwnPropertyNames;var T=Object.prototype.hasOwnProperty;var A=(e,r)=>{for(var a in r)g(e,a,{get:r[a],enumerable:!0})},C=(e,r,a,n)=>{if(r&&typeof r=="object"||typeof r=="function")for(let o of R(r))!T.call(e,o)&&o!==a&&g(e,o,{get:()=>r[o],enumerable:!(n=D(r,o))||n.enumerable});return e};var E=e=>C(g({},"__esModule",{value:!0}),e);var G={};A(G,{components:()=>y});module.exports=E(G);var k=require("intelligent-ui-library-usethememode"),J=require("intelligent-ui-library-themeprovider"),c=require("intelligent-ui-library-color"),$=require("intelligent-ui-library-controls"),w=require("intelligent-ui-library-text"),l=require("intelligent-ui-library-props"),u=require("intelligent-ui-library-schemas"),S=require("intelligent-ui-library-markdownblocks"),Q=require("intelligent-ui-library-math"),U=require("intelligent-ui-library-flow-styles"),V=require("intelligent-ui-library-link-styles"),W=require("intelligent-ui-library-button-styles"),X=require("react-components-button-styles"),Y=require("react-components-categoryfallbacks"),Z=require("ours-spellings"),ee=require("lucide-react-icon"),te=require("react-components-swatches"),re=require("react-dom-react-dom-production"),b=require("react-components-goober-modern"),s=require("intelligent-ui-library-tokens"),oe=require("react-components-styletag"),t=require("lang-core-validation-cdnbbpkk"),p=require("ours-helpers"),x={};(0,p.b)(x,{Pressable:()=>F});var d="--_openui-intelligent-pressable-wash",f="--_openui-intelligent-pressable-check",m=".openui-intelligent-row",I={root:"openui-intelligent-pressable"},K={root:b.a`
    box-sizing: border-box;
    font-variation-settings: normal;
    ${d}: 0;
    ${f}: "";
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    border-radius: ${s.a.radiusLg};
    cursor: pointer;
    outline: none;
    transition:
      transform 120ms ease-out,
      box-shadow 120ms ease-out;
    &::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: ${s.a.ink};
      opacity: var(${d}, 0);
      pointer-events: none;
      transition: opacity 120ms ease-out;
    }
    &[aria-pressed="true"] {
      ${d}: 0.06;
      box-shadow: inset 0 0 0 1px color-mix(in srgb, ${s.a.ink} 20%, transparent);
    }
    /* A selectable tile keeps room for the check badge, selected or not, so its text never runs
       under it and selecting does not shift it. */
    &[aria-pressed]:not(:has(> ${m})) {
      padding-inline-end: max(var(--_openui-intelligent-pressable-padding, 0px), 32px) !important;
    }
    &[aria-pressed="true"]::before {
      content: var(${f}, "");
      position: absolute;
      top: 8px;
      right: 8px;
      z-index: 1;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: ${s.a.ink}
        var(
          --_openui-intelligent-pressable-check-icon,
          var(--_openui-intelligent-pressable-check-default, none)
        )
        center / 12px no-repeat;
    }
    &:hover:not([aria-disabled="true"]) {
      ${d}: 0.05;
      transform: scale(1.01);
    }
    &:active:not([aria-disabled="true"]) {
      ${d}: 0.08;
      transform: scale(0.98);
    }
    &[aria-pressed="true"]:has(> ${m}) {
      ${d}: 0;
      ${f}: none;
      box-shadow: none;
    }
    &:hover:has(> ${m}),
    &:active:has(> ${m}) {
      transform: none;
    }
    & .openui-intelligent-text[style*="line-through"] {
      color: ${s.a.muted};
    }
    &[aria-disabled="true"] {
      cursor: default;
    }
    &:focus-visible {
      outline: 2px solid ${s.a.focus};
      outline-offset: 3px;
    }
    @media (prefers-reduced-motion: reduce) {
      transition: none;
      &::after {
        transition: none;
      }
      &:hover:not([aria-disabled="true"]),
      &:active:not([aria-disabled="true"]) {
        transform: none;
      }
    }
  `},L=(0,p.c)((0,t.a)(),1),M=(0,p.c)((0,t.l)(),1);function O({onPress:e,selected:r,disabled:a,padding:n,background:o,radius:_,children:j}){let h=(0,L.useRef)(null),P=(0,k.a)(),v=()=>{a||e?.(h.current)},N=i=>{i.target.closest("button,a,input,select,textarea,label,[role=button]")===i.currentTarget&&v()},z=i=>{i.target!==i.currentTarget||i.key!=="Enter"&&i.key!==" "||(i.preventDefault(),v())};return(0,M.jsx)("div",{ref:h,role:"button",tabIndex:0,"aria-pressed":r===void 0?void 0:!!r,"aria-disabled":a||void 0,className:(0,b.c)(K.root,I.root,(0,c.c)(o)),style:{padding:(0,l.e)(n),"--_openui-intelligent-pressable-padding":(0,l.e)(n),background:(0,l.c)(o),"--_openui-intelligent-pressable-check-default":(0,c.a)(P),...(0,c.b)(o),borderRadius:(0,l.g)(_)},onClick:N,onKeyDown:z,children:j})}var q=t.b.object({children:u.a,action:(0,t.f)().optional(),selected:t.b.boolean().optional(),padding:t.b.number().optional(),background:u.b.optional(),radius:u.d.optional()}),B=(0,p.c)((0,t.l)(),1),F=(0,t.m)({name:"Pressable",props:q,description:"Makes any content clickable, such as a tile or a swatch. Needs an action.",component:function({props:e,renderNode:r}){let a=(0,$.g)(),n=(0,t.p)();return(0,B.jsx)(O,{onPress:o=>a((0,w.a)(o),e.action,!1),selected:e.selected,disabled:n||!e.action,padding:e.padding,background:e.background,radius:e.radius,children:r(e.children)})}}),y=Object.values(x).flat().filter(e=>e?.name&&e?.component);
