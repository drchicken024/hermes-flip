var K=Object.defineProperty;var te=Object.getOwnPropertyDescriptor;var ne=Object.getOwnPropertyNames;var ie=Object.prototype.hasOwnProperty;var ce=(e,o)=>{for(var t in o)K(e,t,{get:o[t],enumerable:!0})},ae=(e,o,t,a)=>{if(o&&typeof o=="object"||typeof o=="function")for(let i of ne(o))!ie.call(e,i)&&i!==t&&K(e,i,{get:()=>o[i],enumerable:!(a=te(o,i))||a.enumerable});return e};var le=e=>ae(K({},"__esModule",{value:!0}),e);var _e={};ce(_e,{a:()=>ee});module.exports=le(_e);var Z=require("react-use-is-hydrated-index"),M=require("utils-use-sync-after-form-reset"),O=require("intelligent-ui-library-field"),c=require("utils-dom"),T=require("react-primitive-index"),W=require("react-slot-index"),l=require("react-components-goober-modern"),q=require("intelligent-ui-library-tokens"),F=require("lang-core-validation-cdnbbpkk"),$=require("ours-helpers"),se={root:"openui-intelligent-checkbox"},de={root:l.a`
    font-variation-settings: normal;
    display: inline-flex;
    flex-direction: column;
    gap: 6px;
    & .openui-check-box-item-container {
      align-items: center;
      gap: 9px;
      min-height: 28px;
      padding: 0;
      /* react-components clips here, which cut the focus ring. */
      overflow: visible;
    }
    & .openui-check-box-item {
      width: 17px;
      height: 17px;
      margin: 0;
      border-color: ${q.a.muted};
      border-radius: 3px;
    }
    & .openui-check-box-item:focus-visible {
      outline: 2px solid ${q.a.focus};
      outline-offset: 2px;
    }
    & .openui-check-box-item[aria-invalid="true"] {
      border-color: var(--openui-border-danger-emphasis, oklch(0.577 0.215 27.325 / 1));
    }
    & .openui-check-box-item[data-state="checked"] {
      border-color: ${q.a.ink};
      background-color: ${q.a.ink};
    }
    & .openui-check-box-item-indicator {
      color: ${q.a.onInk};
    }
    & .openui-check-box-item-label {
      font: inherit;
      letter-spacing: inherit;
      color: ${q.a.ink};
    }
    &[data-done] .openui-check-box-item-label {
      color: ${q.a.muted};
      text-decoration: line-through;
    }
  `},Y=`
  font: var(--openui-text-body-default, 400 16px/1.5 "Inter", sans-serif);
  letter-spacing: var(--openui-text-body-default-letter-spacing, -0.01em);
  font-variation-settings: var(--openui-font-variation-regular, "wght" 440);
`,y={root:"openui-check-box-item",container:"openui-check-box-item-container",indicator:"openui-check-box-item-indicator",content:"openui-check-box-item-content",label:"openui-check-box-item-label",description:"openui-check-box-item-description",icon:"openui-check-box-item-icon",check:"openui-check-box-item-check"},ue={root:l.a`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border-radius: var(--openui-radius-xs, 4px);
    border: 1px solid var(--openui-border-interactive, oklch(0.097 0 0 / 0.12));
    cursor: pointer;
    margin-top: var(--openui-space-2xs, 4px);
    background-color: transparent;

    --_openui-check-box-item-bg: transparent;
    --_openui-check-box-item-hover-bg: var(--openui-sunk, oklch(0.097 0 0 / 0.04));
    --_openui-check-box-item-hover-color: var(
      --openui-text-neutral-secondary,
      oklch(0.097 0 0 / 0.6)
    );
    &:hover {
      background-color: var(--_openui-check-box-item-hover-bg);
      color: var(--_openui-check-box-item-hover-color);
    }
    &[data-state="checked"] {
      --_openui-check-box-item-bg: var(
        --openui-interactive-accent-default,
        oklch(0.546 0.215 262.881 / 1)
      );
      --_openui-check-box-item-hover-bg: var(--_openui-check-box-item-bg);
      --_openui-check-box-item-hover-color: var(
        --openui-text-neutral-primary,
        oklch(0.097 0 0 / 1)
      );
      background-color: var(--_openui-check-box-item-bg);
      color: var(--_openui-check-box-item-hover-color);
    }
    &:disabled {
      background-color: var(--_openui-check-box-item-bg);
      cursor: not-allowed;
      color: var(--openui-text-neutral-tertiary, oklch(0.097 0 0 / 0.2));
    }
  `,container:l.a`
    display: flex;
    align-items: flex-start;
    gap: var(--openui-space-s, 8px);
    padding: var(--openui-space-3xs, 2px) var(--openui-space-000, 0px);
    width: 100%;
    max-width: 100%;
    overflow: hidden;
    cursor: pointer;
    &:disabled {
      cursor: not-allowed;
    }
  `,indicator:l.a`
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--openui-text-accent-primary, oklch(0.994 0 89.876 / 1));
  `,content:l.a`
    display: flex;
    flex-direction: column;
    min-width: 0;
  `,label:l.a`
    ${Y}
    flex: 1;
    color: var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1));
    cursor: pointer;
    overflow-wrap: anywhere;
    &:disabled {
      color: var(--openui-text-neutral-tertiary, oklch(0.097 0 0 / 0.2));
      cursor: not-allowed;
    }
  `,description:l.a`
    ${Y}
    color: var(--openui-text-neutral-secondary, oklch(0.097 0 0 / 0.6));
    overflow-wrap: anywhere;
  `},G=(0,$.c)((0,F.a)(),1),j=(0,$.c)((0,F.l)(),1),d=(0,$.c)((0,F.a)(),1),v=(0,$.c)((0,F.l)(),1),pe=Object.defineProperty,I=(e,o)=>pe(e,"name",{value:o,configurable:!0}),z="Checkbox",[he,ye]=(0,c.a)(z),[be,A]=he(z);function J(e){let{__scopeCheckbox:o,checked:t,children:a,defaultChecked:i,disabled:r,form:n,name:m,onCheckedChange:u,required:k,value:s="on",internal_do_not_use_render:g}=e,[x,f]=(0,c.x)({prop:t,defaultProp:i??!1,onChange:u,caller:z}),[B]=d.useState(x),C=t===void 0?i??!1:B,[_,E]=d.useState(null),N=(0,M.a)(_),p=r||N,[w,P]=d.useState(null),[D,h]=d.useState(null),U=(0,Z.a)(),L=_?!!n||!!_.closest("form"):!U,R={checked:x,disabled:p,setChecked:f,control:_,setControl:E,name:m,form:n,value:s,userClick:D,onUserClick:h,required:k,resetChecked:C,isFormControl:L,bubbleInput:w,setBubbleInput:P};return(0,v.jsx)(be,{scope:o,...R,children:Q(g)?g(R):a})}I(J,"CheckboxProvider");var ke="CheckboxTrigger",me=d.forwardRef(I(function({__scopeCheckbox:e,onKeyDown:o,onClick:t,...a},i){let{control:r,value:n,disabled:m,checked:u,required:k,form:s,setControl:g,setChecked:x,onUserClick:f,isFormControl:B,bubbleInput:C,resetChecked:_}=A(ke,e),E=(0,W.a)(i,g),N=(0,c.t)(()=>x(_));return d.useEffect(()=>{let p=C?C.form:r?.form;if(p)return(0,c.m)(p,N)},[C,r,s,N]),(0,v.jsx)(T.a.button,{type:"button",role:"checkbox","aria-checked":b(u)?"mixed":u,"aria-required":k,"data-state":H(u),"data-disabled":m?"":void 0,disabled:m,value:n,...a,ref:E,onKeyDown:(0,c.c)(o,p=>{p.key==="Enter"&&p.preventDefault()}),onClick:(0,c.c)(t,p=>{let w=p.isPropagationStopped();f({requestedChecked:b(u)?!0:!u,hasConsumerStoppedPropagation:w}),x(P=>b(P)?!0:!P),C&&B&&(w||p.stopPropagation())})})},"CheckboxTrigger")),xe=d.forwardRef(I(function(e,o){let{__scopeCheckbox:t,name:a,checked:i,defaultChecked:r,required:n,disabled:m,value:u,onCheckedChange:k,form:s,...g}=e;return(0,v.jsx)(J,{__scopeCheckbox:t,checked:i,defaultChecked:r,disabled:m,required:n,onCheckedChange:k,name:a,form:s,value:u,internal_do_not_use_render:({isFormControl:x})=>(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(me,{...g,ref:o,__scopeCheckbox:t}),x&&(0,v.jsx)(Ce,{__scopeCheckbox:t})]})})},"Checkbox")),fe="CheckboxIndicator",ve=d.forwardRef(I(function(e,o){let{__scopeCheckbox:t,forceMount:a,...i}=e,r=A(fe,t);return(0,v.jsx)(c.v,{present:a||b(r.checked)||r.checked===!0,children:(0,v.jsx)(T.a.span,{"data-state":H(r.checked),"data-disabled":r.disabled?"":void 0,...i,ref:o,style:{pointerEvents:"none",...e.style}})})},"CheckboxIndicator")),ge="CheckboxBubbleInput",Ce=d.forwardRef(I(function({__scopeCheckbox:e,onClick:o,...t},a){let{control:i,userClick:r,checked:n,resetChecked:m,required:u,disabled:k,name:s,value:g,form:x,bubbleInput:f,setBubbleInput:B}=A(ge,e),C=(0,W.a)(a,B),_=(0,c.u)(i),E=d.useRef(!1),N=d.useRef(n),p=d.useRef(r),w=d.useRef(null);d.useEffect(()=>{let h=f;if(!h)return;let U=(0,c.d)(h).HTMLInputElement.prototype,L=Object.getOwnPropertyDescriptor(U,"checked").set;if(!L)return;let R=N.current!==n;N.current=n;let oe=r!==null&&r!==p.current;if(p.current=r,oe)w.current=R?null:r,R&&(h.indeterminate=b(n),L.call(h,b(n)?!1:n)),h.dispatchEvent(new Event("click",{bubbles:!r.hasConsumerStoppedPropagation}));else if(R){let X=w.current;w.current=null;let re=X?.requestedChecked===n;E.current=!0,h.indeterminate=b(n),L.call(h,b(n)?!1:n),h.dispatchEvent(new Event("click",{bubbles:!(re&&X.hasConsumerStoppedPropagation)})),E.current=!1}},[f,n,r]);let P=(0,c.t)(()=>{f&&(f.checked=b(n)?!1:n)});(0,M.b)(f,x,P);let D=f?m:n;return(0,v.jsx)(T.a.input,{type:"checkbox","aria-hidden":!0,defaultChecked:b(D)?!1:D,required:u,disabled:k,name:s,value:g,form:x,...t,tabIndex:-1,ref:C,onClick:(0,c.c)(o,h=>{E.current&&h.stopPropagation()}),style:{...t.style,..._,position:"absolute",pointerEvents:"none",opacity:0,margin:0,transform:"translateX(-100%)"}})},"CheckboxBubbleInput"));function Q(e){return typeof e=="function"}I(Q,"isFunction");function b(e){return e==="indeterminate"}I(b,"isIndeterminate");function H(e){return b(e)?"indeterminate":e?"checked":"unchecked"}I(H,"getState");var V=(0,G.forwardRef)((e,o)=>{let{label:t,description:a,onChange:i,className:r,disabled:n,required:m,...u}=e,k=(0,G.useId)(),s=ue;return(0,j.jsxs)("label",{htmlFor:k,className:(0,l.c)(s.container,y.container),children:[(0,j.jsx)(xe,{...u,ref:o,onCheckedChange:i,id:k,className:(0,l.c)(s.root,y.root,r),disabled:n,required:m,children:(0,j.jsx)(ve,{className:(0,l.c)(s.indicator,y.indicator),children:(0,j.jsx)("svg",{className:y.icon,width:"10",height:"8",viewBox:"0 0 10 8",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,j.jsx)("path",{className:y.check,d:"M9 1L3.5 6.5L1 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})})}),(0,j.jsxs)("div",{className:(0,l.c)(s.content,y.content),children:[t&&(0,j.jsx)("label",{htmlFor:k,className:(0,l.c)(s.label,y.label),children:t}),a&&(0,j.jsx)("p",{className:(0,l.c)(s.description,y.description),children:a})]})]})});V.displayName="CheckBoxItem";var S=(0,$.c)((0,F.l)(),1);function ee({label:e,checked:o,onChange:t,lineThrough:a,required:i,error:r}){return(0,S.jsxs)("span",{className:(0,l.c)(de.root,se.root),"data-done":a&&o||void 0,children:[(0,S.jsx)(V,{label:i?(0,S.jsxs)(S.Fragment,{children:[e,(0,S.jsx)(O.a,{})]}):e,checked:o,"aria-required":i||void 0,"aria-invalid":r?!0:void 0,onChange:t}),(0,S.jsx)(O.b,{error:r})]})}
