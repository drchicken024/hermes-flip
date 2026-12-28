var l=Object.defineProperty;var j=Object.getOwnPropertyDescriptor;var k=Object.getOwnPropertyNames;var w=Object.prototype.hasOwnProperty;var q=(e,r)=>{for(var t in r)l(e,t,{get:r[t],enumerable:!0})},N=(e,r,t,n)=>{if(r&&typeof r=="object"||typeof r=="function")for(let s of k(r))!w.call(e,s)&&s!==t&&l(e,s,{get:()=>r[s],enumerable:!(n=j(r,s))||n.enumerable});return e};var A=e=>N(l({},"__esModule",{value:!0}),e);var Y={};q(Y,{components:()=>g});module.exports=A(Y);var b=require("react-primitive-index"),v=require("intelligent-ui-library-text"),$=require("react-slot-index"),x=require("intelligent-ui-library-flow-styles"),B=require("react-dom-react-dom-production"),i=require("react-components-goober-modern"),C=require("intelligent-ui-library-tokens"),E=require("react-components-styletag"),a=require("lang-core-validation-cdnbbpkk"),o=require("ours-helpers"),u={};(0,o.b)(u,{Label:()=>S});var L={root:i.a`
    ${(0,x.d)("&")}
  `},D=a.b.object({text:a.b.union([a.b.string(),a.b.number()])}),d={root:"openui-label",requiredAsterisk:"openui-label-required-asterisk"},M={root:i.a`
    box-sizing: border-box;
    font: var(--openui-text-body-default, 400 16px/1.5 "Inter", sans-serif);
    letter-spacing: var(--openui-text-body-default-letter-spacing, -0.01em);
    font-variation-settings: var(--openui-font-variation-regular, "wght" 440);
    color: var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1));
    &[aria-disabled="true"] {
      color: var(--openui-text-neutral-tertiary, oklch(0.097 0 0 / 0.2));
      cursor: not-allowed;
    }
  `,requiredAsterisk:i.a`
    margin-left: var(--openui-space-3xs, 2px);
  `},P=(0,o.c)((0,a.a)(),1),m=(0,o.c)((0,a.l)(),1),R=(0,o.c)((0,a.a)(),1),z=(0,o.c)((0,a.l)(),1),O=Object.defineProperty,F=(e,r)=>O(e,"name",{value:r,configurable:!0}),c=R.forwardRef(F(function(e,r){return(0,z.jsx)(b.a.label,{...e,ref:r,onMouseDown:t=>{t.target.closest("button, input, select, textarea")||(e.onMouseDown?.(t),!t.defaultPrevented&&t.detail>1&&t.preventDefault())}})},"Label")),f=(0,P.forwardRef)(({children:e,className:r,style:t,disabled:n,required:s,...y},h)=>{let p=M;return(0,m.jsxs)(c,{ref:h,className:(0,i.c)(p.root,d.root,r),"aria-disabled":n||void 0,style:t,...y,children:[e,s&&(0,m.jsx)("span",{className:(0,i.c)(p.requiredAsterisk,d.requiredAsterisk),children:"*"})]})});f.displayName=c.displayName;var I=(0,o.c)((0,a.l)(),1),S=(0,a.m)({name:"Label",props:D,description:"Field or group label.",component:({props:e})=>(0,I.jsx)(f,{className:(0,i.c)(L.root,"openui-intelligent-label"),children:(0,v.b)(e.text)})}),g=Object.values(u).flat().filter(e=>e?.name&&e?.component);
