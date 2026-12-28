var u=Object.defineProperty;var y=Object.getOwnPropertyDescriptor;var j=Object.getOwnPropertyNames;var q=Object.prototype.hasOwnProperty;var M=(r,e)=>{for(var t in e)u(r,t,{get:e[t],enumerable:!0})},N=(r,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of j(e))!q.call(r,o)&&o!==t&&u(r,o,{get:()=>e[o],enumerable:!(i=y(e,o))||i.enumerable});return r};var T=r=>N(u({},"__esModule",{value:!0}),r);var S={};M(S,{components:()=>f});module.exports=T(S);var b=require("react-components-context"),h=require("intelligent-ui-library-field"),p=require("intelligent-ui-library-field-styles"),s=require("intelligent-ui-library-controls"),x=require("intelligent-ui-library-schemas"),F=require("intelligent-ui-library-markdownblocks"),O=require("intelligent-ui-library-math"),V=require("intelligent-ui-library-flow-styles"),Z=require("intelligent-ui-library-link-styles"),D=require("intelligent-ui-library-button-styles"),G=require("react-components-button-styles"),H=require("react-components-categoryfallbacks"),J=require("ours-spellings"),K=require("lucide-react-icon"),L=require("react-dom-react-dom-production"),n=require("react-components-goober-modern"),P=require("intelligent-ui-library-tokens"),Q=require("react-components-styletag"),a=require("lang-core-validation-cdnbbpkk"),l=require("ours-helpers"),c={};(0,l.b)(c,{TextArea:()=>R});var A=a.b.object({value:(0,a.u)(a.b.string()),label:a.b.string().optional(),placeholder:a.b.string().optional(),rows:a.b.number().optional(),rules:x.f.optional()}),E={root:"openui-text-area"},z={root:n.a`
    font: var(--openui-text-body-default, 400 16px/1.5 "Inter", sans-serif);
    letter-spacing: var(--openui-text-body-default-letter-spacing, -0.01em);
    font-variation-settings: var(--openui-font-variation-regular, "wght" 440);
    box-sizing: border-box;
    width: 100%;
    border: 1px solid var(--openui-border-interactive, oklch(0.097 0 0 / 0.12));
    border-radius: var(--openui-radius-xl, 12px);
    padding: var(--openui-space-s, 8px) var(--openui-space-m, 12px);
    gap: var(--openui-space-xs, 6px);
    background-color: var(--openui-highlight-subtle, oklch(0.097 0 0 / 0.02));
    color: var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1));
    outline: none;
    resize: none;
    transition:
      box-shadow 0.16s ease,
      border-color 0.16s ease,
      background-color 0.16s ease;
    &::placeholder {
      color: var(--openui-text-neutral-secondary, oklch(0.097 0 0 / 0.6));
    }
    &:focus-within {
      box-shadow: 0 0 0 2.5px var(--openui-border-default, oklch(0.097 0 0 / 0.06));

      border-color: var(--openui-border-interactive-emphasis, oklch(0.097 0 0 / 0.3));
    }
    &[aria-invalid="true"] {
      border-color: var(--openui-border-danger-emphasis, oklch(0.577 0.215 27.325 / 1));
    }
    &:disabled {
      background-color: var(--openui-sunk, oklch(0.097 0 0 / 0.04));
      border: 1px solid var(--openui-border-default, oklch(0.097 0 0 / 0.06));
      cursor: not-allowed;
      color: var(--openui-text-neutral-tertiary, oklch(0.097 0 0 / 0.2));
    }
  `},C=(0,l.c)((0,a.a)(),1),I=(0,l.c)((0,a.l)(),1),m=(0,C.forwardRef)((r,e)=>{let{className:t,rows:i=3,hasError:o,...d}=r,g=z,k=(0,b.a)(),w=o??k?.hasError??!1;return(0,I.jsx)("textarea",{ref:e,className:(0,n.c)(g.root,E.root,t),"aria-invalid":w||void 0,...d,rows:i})});m.displayName="TextArea";var v=(0,l.c)((0,a.l)(),1),R=(0,a.m)({name:"TextArea",props:A,description:"Multi-line text field; rows is 2 to 20 (default 3).",component:({props:r,statementId:e})=>{let t=(0,s.i)(r.label,e,r.placeholder||"Text"),i=(0,s.b)(t,r.value),o=(0,s.h)(t,r.rules,i.value);return(0,v.jsx)(h.c,{label:r.label,required:o.required,error:o.error,children:(0,v.jsx)(m,{className:(0,n.c)(p.b.control,p.a.control),rows:Math.min(20,Math.max(2,Math.round(r.rows??3))),value:String(i.value??""),placeholder:r.placeholder,"aria-label":r.label?void 0:r.placeholder,"aria-required":o.required||void 0,"aria-invalid":o.error?!0:void 0,hasError:!!o.error,onChange:d=>{o.clear(),i.setValue(d.target.value)},onBlur:o.check})})}}),f=Object.values(c).flat().filter(r=>r?.name&&r?.component);
