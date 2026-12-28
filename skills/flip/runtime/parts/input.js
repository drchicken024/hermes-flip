var z=Object.defineProperty;var B=Object.getOwnPropertyDescriptor;var M=Object.getOwnPropertyNames;var R=Object.prototype.hasOwnProperty;var T=(e,a)=>{for(var l in a)z(e,l,{get:a[l],enumerable:!0})},A=(e,a,l,o)=>{if(a&&typeof a=="object"||typeof a=="function")for(let i of M(a))!R.call(e,i)&&i!==l&&z(e,i,{get:()=>a[i],enumerable:!(o=B(a,i))||o.enumerable});return e};var D=e=>A(z({},"__esModule",{value:!0}),e);var Q={};T(Q,{components:()=>F});module.exports=D(Q);var q=require("react-components-context"),V=require("intelligent-ui-library-field"),h=require("intelligent-ui-library-field-styles"),p=require("intelligent-ui-library-controls"),C=require("intelligent-ui-library-schemas"),W=require("intelligent-ui-library-markdownblocks"),X=require("intelligent-ui-library-math"),Y=require("intelligent-ui-library-flow-styles"),Z=require("intelligent-ui-library-link-styles"),_=require("intelligent-ui-library-button-styles"),ee=require("react-components-button-styles"),re=require("react-components-categoryfallbacks"),ae=require("ours-spellings"),oe=require("lucide-react-icon"),ie=require("react-dom-react-dom-production"),n=require("react-components-goober-modern"),te=require("intelligent-ui-library-tokens"),le=require("react-components-styletag"),r=require("lang-core-validation-cdnbbpkk"),s=require("ours-helpers"),j={};(0,s.b)(j,{Input:()=>P});var G=r.b.object({value:(0,r.u)(r.b.union([r.b.string(),r.b.number()]).optional()),label:r.b.string().optional(),type:r.b.enum(["text","number"]).optional(),placeholder:r.b.string().optional(),rules:C.f.optional()}),I={root:"openui-input",size:{small:"openui-input--size-small",medium:"openui-input--size-medium",large:"openui-input--size-large"}},H={root:n.a`
    font: var(--openui-text-body-default, 400 16px/1.5 "Inter", sans-serif);
    letter-spacing: var(--openui-text-body-default-letter-spacing, -0.01em);
    font-variation-settings: var(--openui-font-variation-regular, "wght" 440);
    border: 1px solid var(--openui-border-interactive, oklch(0.097 0 0 / 0.12));
    border-radius: var(--openui-radius-l, 10px);
    box-sizing: border-box;
    width: 100%;
    gap: var(--openui-space-xs, 6px);
    background-color: var(--openui-highlight-subtle, oklch(0.097 0 0 / 0.02));
    color: var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1));
    transition:
      box-shadow 0.16s ease,
      border-color 0.16s ease,
      background-color 0.16s ease;
    &::placeholder {
      color: var(--openui-text-neutral-secondary, oklch(0.097 0 0 / 0.6));
    }
    &:focus-within {
      outline: none;
      box-shadow: 0 0 0 2.5px var(--openui-border-default, oklch(0.097 0 0 / 0.06));
      border-color: var(--openui-border-interactive-emphasis, oklch(0.097 0 0 / 0.3));
    }
    &[aria-invalid="true"] {
      border-color: var(--openui-border-danger-emphasis, oklch(0.577 0.215 27.325 / 1));
      box-shadow: 0 0 0 2.5px var(--openui-border-danger, oklch(0.577 0.215 27.325 / 0.08));
    }
    &:disabled {
      background-color: var(--openui-sunk, oklch(0.097 0 0 / 0.04));
      border: 1px solid var(--openui-border-default, oklch(0.097 0 0 / 0.06));
      cursor: not-allowed;
      color: var(--openui-text-neutral-tertiary, oklch(0.097 0 0 / 0.2));
    }
  `,size:{small:n.a`
      border-radius: calc(var(--openui-radius-m, 8px) - 1px);
      padding: calc(var(--openui-space-2xs, 4px) - 1px) var(--openui-space-s, 8px);
    `,medium:n.a`
      border-radius: var(--openui-radius-m, 8px);
      padding: calc(var(--openui-space-xs, 6px) - 1px) calc(var(--openui-space-m, 12px) - 1px);
    `,large:n.a`
      padding: calc(var(--openui-space-s, 8px) - 1px) var(--openui-space-m, 12px);
    `}},J=(0,s.c)((0,r.a)(),1),K=(0,s.c)((0,r.l)(),1),E=J.default.forwardRef(({className:e,styles:a,size:l="medium",hasError:o,...i},d)=>{let u=H,c=(0,q.a)(),f=o??c?.hasError??!1;return(0,K.jsx)("input",{autoComplete:"off",ref:d,className:(0,n.c)(u.root,u.size[l],I.root,I.size[l],e),"aria-invalid":f||void 0,style:a,...i})});E.displayName="Input";var b=(0,s.c)((0,r.a)(),1),S=(0,s.c)((0,r.l)(),1),L=/^[+-]?(\d{1,3}(,\d{3})+|\d{1,2}(,\d{2})+,\d{3})(\.\d*)?$/,x=e=>{if(e.includes(",")&&!L.test(e.trim()))return NaN;let a=e.replace(/,/g,"").trim();return/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(a)?Number(a):NaN},P=(0,r.m)({name:"Input",props:G,description:"Text or number field; a number field stores numbers, and null when emptied.",component:function({props:e,statementId:a}){let l=(0,p.i)(e.label,a,e.placeholder||"Input"),o=(0,p.b)(l,e.value??""),i=e.type==="number",[d,u]=(0,b.useState)(null),[c,f]=(0,b.useState)(""),O=i&&typeof o.value=="number"?x(c)===o.value?c:String(o.value):o.value,m=(0,p.h)(l,e.rules,O),v=i&&!!d?.trim()&&!Number.isFinite(x(d)),[$,g]=(0,b.useState)(!1);(0,p.c)(()=>(v&&g(!0),!v));let k=o.value;(0,b.useEffect)(()=>{let N=t=>t.trim()===""?k==null:Object.is(x(t),k);u(t=>t===null||N(t)?t:null)},[k]);let y=m.error??(v&&$?"Enter a number":void 0);return(0,S.jsx)(V.c,{label:e.label,required:m.required,error:y,children:(0,S.jsx)(E,{className:(0,n.c)(h.b.control,h.a.control),size:"large",type:"text",inputMode:i?"decimal":void 0,value:d??String(o.value??""),placeholder:e.placeholder,"aria-label":e.label?void 0:e.placeholder,"aria-required":m.required||void 0,"aria-invalid":y?!0:void 0,hasError:!!y,onChange:N=>{m.clear(),g(!1);let t=N.target.value;if(!i)return o.setValue(t);u(t),f(t.replace(/,/g,"").trim());let w=x(t);t.trim()===""?o.setValue(null):Number.isFinite(w)&&o.setValue(w)},onBlur:()=>{if(v)return g(!0);u(null),m.check()}})})}}),F=Object.values(j).flat().filter(e=>e?.name&&e?.component);
