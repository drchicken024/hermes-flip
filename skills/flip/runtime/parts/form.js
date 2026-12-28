var c=Object.defineProperty;var F=Object.getOwnPropertyDescriptor;var N=Object.getOwnPropertyNames;var G=Object.prototype.hasOwnProperty;var S=(e,i)=>{for(var r in i)c(e,r,{get:i[r],enumerable:!0})},k=(e,i,r,a)=>{if(i&&typeof i=="object"||typeof i=="function")for(let o of N(i))!G.call(e,o)&&o!==r&&c(e,o,{get:()=>i[o],enumerable:!(a=F(i,o))||a.enumerable});return e};var E=e=>k(c({},"__esModule",{value:!0}),e);var C={};S(C,{components:()=>j});module.exports=E(C);var n=require("intelligent-ui-library-controls"),f=require("intelligent-ui-library-schemas"),B=require("intelligent-ui-library-markdownblocks"),L=require("intelligent-ui-library-math"),M=require("intelligent-ui-library-flow-styles"),O=require("intelligent-ui-library-link-styles"),U=require("intelligent-ui-library-button-styles"),V=require("react-components-button-styles"),W=require("react-components-categoryfallbacks"),q=require("ours-spellings"),H=require("lucide-react-icon"),J=require("react-dom-react-dom-production"),d=require("react-components-goober-modern"),l=require("intelligent-ui-library-tokens"),Q=require("react-components-styletag"),t=require("lang-core-validation-cdnbbpkk"),s=require("ours-helpers"),w={};(0,s.b)(w,{Form:()=>z});var P={root:"openui-intelligent-form"},A={root:d.a`
    font-variation-settings: normal;
    display: flex;
    flex-direction: column;
    gap: ${l.a.fieldGap};
    min-width: 0;
    & > .openui-intelligent-row:last-child:has(> .openui-intelligent-button),
    & > .openui-intelligent-button:last-child {
      margin-top: calc(${l.a.actionGap} - ${l.a.fieldGap});
    }
    /* A Label in a form reads as a field label and sits with the group it names. */
    && .openui-intelligent-label {
      color: ${l.a.ink};
      font-size: 14px;
      line-height: 1.4;
      font-weight: 560;
      font-variation-settings: normal;
      letter-spacing: normal;
    }
    & > .openui-intelligent-label + * {
      margin-top: calc(${l.a.controlGap} - ${l.a.fieldGap});
    }
  `},D=(0,s.c)((0,t.a)(),1),I=(0,s.c)((0,t.l)(),1),b=(0,D.forwardRef)(({className:e,children:i,...r},a)=>(0,I.jsx)("div",{ref:a,role:"form",className:(0,d.c)(A.root,P.root,e),...r,children:i}));b.displayName="Form";var R=t.b.object({children:t.b.union([f.a,t.b.string()]),fields:f.a.optional()}),x=(0,s.c)((0,t.a)(),1),p=(0,s.c)((0,t.l)(),1),T=new Set(["text","email","number","search","tel","url","password"]),y=new WeakSet,z=(0,t.m)({name:"Form",props:R,description:`Form([fields]) or Form("contact", [fields]) groups fields; their values go with any @ToAssistant inside, once every field's rules pass.`,component:function({props:e,renderNode:i,statementId:r}){let a=typeof e.children=="string"?e.fields:e.children,o=(0,n.i)(void 0,typeof e.children=="string"&&e.children.trim().replace(/^\$+/,"")||r,"Form"),$=(0,t.y)(),u=(0,x.useRef)(a);u.current=a;let v=(0,x.useMemo)(()=>({fields:new Set,variables:()=>[...(0,n.f)(u.current)],checks:new Set,submits:new Set}),[]);return(0,p.jsx)(t.w.Provider,{value:$,children:(0,p.jsx)(t.r.Provider,{value:o,children:(0,p.jsx)(n.a.Provider,{value:v,children:(0,p.jsx)(b,{onKeyDown:m=>{let h=m.target;if(m.key!=="Enter"||m.nativeEvent.isComposing||h.tagName!=="INPUT"||!T.has(h.type)||y.has(m.nativeEvent))return;y.add(m.nativeEvent);let g=(0,n.e)(v);g&&(m.preventDefault(),g())},children:i(a)})})})})}}),j=Object.values(w).flat().filter(e=>e?.name&&e?.component);
