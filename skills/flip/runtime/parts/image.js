var f=Object.defineProperty;var _=Object.getOwnPropertyDescriptor;var $=Object.getOwnPropertyNames;var E=Object.prototype.hasOwnProperty;var L=(t,o)=>{for(var n in o)f(t,n,{get:o[n],enumerable:!0})},N=(t,o,n,p)=>{if(o&&typeof o=="object"||typeof o=="function")for(let r of $(o))!E.call(t,r)&&r!==n&&f(t,r,{get:()=>o[r],enumerable:!(p=_(o,r))||p.enumerable});return t};var P=t=>N(f({},"__esModule",{value:!0}),t);var W={};L(W,{components:()=>x});module.exports=P(W);var b=require("lucide-react-image"),y=require("intelligent-ui-library-props"),d=require("intelligent-ui-library-schemas"),q=require("intelligent-ui-library-markdownblocks"),A=require("intelligent-ui-library-math"),B=require("intelligent-ui-library-flow-styles"),R=require("intelligent-ui-library-link-styles"),D=require("intelligent-ui-library-button-styles"),F=require("react-components-button-styles"),G=require("react-components-categoryfallbacks"),H=require("ours-spellings"),J=require("lucide-react-icon"),a=require("react-components-goober-modern"),c=require("intelligent-ui-library-tokens"),K=require("react-components-styletag"),e=require("lang-core-validation-cdnbbpkk"),s=require("ours-helpers"),h={};(0,s.b)(h,{Image:()=>O});var S=a.b`
  from {
    background-position: 120% 0;
  }
  to {
    background-position: -120% 0;
  }
`,l={root:"openui-intelligent-photo",contain:"openui-intelligent-photo--fit-contain",image:"openui-intelligent-photo-image",empty:"openui-intelligent-photo-empty"},m={root:a.a`
    font-variation-settings: normal;
    position: relative;
    display: grid;
    place-items: center;
    width: 100%;
    min-width: 0;
    overflow: hidden;
    background: ${c.a.photoEmpty};
    &::before {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(
          100deg,
          transparent 30%,
          color-mix(in srgb, ${c.a.canvas} 55%, transparent) 50%,
          transparent 70%
        )
        0 0 / 220% 100%;
      animation: ${S} 1.4s linear infinite;
    }
    &[data-state="loaded"]::before {
      content: none;
    }
    &[data-state="empty"]::before {
      display: none;
    }
    &[data-state="loaded"] {
      --_openui-intelligent-photo-opacity: 1;
    }
    @media (prefers-reduced-motion: reduce) {
      &::before {
        animation: none;
      }
    }
  `,contain:a.a`
    --_openui-intelligent-photo-fit: contain;
  `,image:a.a`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: var(--_openui-intelligent-photo-fit, cover);
    opacity: var(--_openui-intelligent-photo-opacity, 0);
    transition: opacity 0.3s ease;
    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  `,empty:a.a`
    width: 26px;
    height: 26px;
    color: ${c.a.photoEmptyIcon};
  `},v=(0,s.c)((0,e.a)(),1),u=(0,s.c)((0,e.l)(),1);function U(t){let o=typeof t.alt=="string"?t.alt.trim():"",n=(0,R.c)(t.src),[p,r]=(0,v.useState)(null),[j,w]=(0,v.useState)(null),i=n&&n!==p?n:null,g=!i,k=i&&j===i?"loaded":g?"empty":void 0,I=typeof t.aspectRatio=="number"&&t.aspectRatio>=.2&&t.aspectRatio<=5?t.aspectRatio:1.5;return(0,u.jsx)("div",{className:(0,a.c)(m.root,l.root,t.fit==="contain"&&[m.contain,l.contain]),"data-state":k,style:{aspectRatio:I,borderRadius:(0,y.g)(t.radius??"lg")},role:i?void 0:"img","aria-label":i?void 0:o,children:i?(0,u.jsx)("img",{className:(0,a.c)(m.image,l.image),src:i,alt:o,loading:"lazy",referrerPolicy:"no-referrer",onLoad:()=>w(i),onError:()=>r(i)},i):g?(0,u.jsx)(b.a,{"aria-hidden":!0,className:(0,a.c)(m.empty,l.empty),strokeWidth:1.5}):null})}var z=e.b.object({src:e.b.string(),alt:e.b.string().optional(),aspectRatio:e.b.number().optional(),radius:d.d.optional(),fit:d.e.optional()}),C=(0,s.c)((0,e.l)(),1),O=(0,e.m)({name:"Image",props:z,description:"Photo from a URL the user or a tool gave; never invent a URL. Provide alt text unless decorative. If it fails to load, an empty photo placeholder shows. aspectRatio is 0.2 to 5 (default 1.5).",component:({props:t})=>(0,C.jsx)(U,{alt:t.alt??"",src:t.src,aspectRatio:t.aspectRatio,radius:t.radius,fit:t.fit})}),x=Object.values(h).flat().filter(t=>t?.name&&t?.component);
