var f=Object.defineProperty;var _=Object.getOwnPropertyDescriptor;var T=Object.getOwnPropertyNames;var B=Object.prototype.hasOwnProperty;var I=(i,t)=>{for(var o in t)f(i,o,{get:t[o],enumerable:!0})},L=(i,t,o,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of T(t))!B.call(i,a)&&a!==o&&f(i,a,{get:()=>t[a],enumerable:!(r=_(t,a))||r.enumerable});return i};var R=i=>L(f({},"__esModule",{value:!0}),i);var E={};I(E,{a:()=>k,b:()=>C});module.exports=R(E);var z=require("react-components-button-styles"),j=require("react-components-categoryfallbacks"),n=require("react-components-goober-modern"),e=require("intelligent-ui-library-tokens"),d=require("lang-core-validation-cdnbbpkk"),x=require("ours-helpers"),s={root:"openui-intelligent-button",icon:"openui-intelligent-button-icon",block:"openui-intelligent-button--block",size:{sm:"openui-intelligent-button--size-sm",md:"openui-intelligent-button--size-md",lg:"openui-intelligent-button--size-lg"},variant:{solid:"openui-intelligent-button--variant-solid",outline:"openui-intelligent-button--variant-outline",soft:"openui-intelligent-button--variant-soft",ghost:"openui-intelligent-button--variant-ghost"},color:{danger:"openui-intelligent-button--color-danger",success:"openui-intelligent-button--color-success"}},$="--_openui-intelligent-button-hover-filter",c={root:n.a`
    font-variation-settings: normal;
    --openui-text-label-default: 560 14px/1.2 ${e.a.font};
    --openui-text-label-sm: 560 13px/1.2 ${e.a.font};
    --openui-text-label-default-letter-spacing: normal;
    --openui-text-label-sm-letter-spacing: normal;
    --openui-font-variation-regular: normal;
    --openui-radius-s: 999px;
    --openui-radius-m: 999px;
    --openui-radius-l: 999px;
    --openui-space-xs: 7px;
    --openui-shadow-m: none;
    --openui-text-neutral-tertiary: ${e.a.ink};
    --openui-border-interactive: ${e.a.border};
    --openui-border-default: transparent;
    --openui-highlight: ${e.a.hover};
    /* Inline, so a button can sit in a line of text; and only colours animate, so the focus ring
       appears at once rather than easing in with \`all\`. */
    &.openui-button {
      display: inline-flex;
      justify-content: center;
      align-self: flex-start;
      flex: none;
      min-height: 36px;
      /* A label wraps only when it has to, and a long word (a URL, an email) breaks, so a button is
         never wider than its column. */
      max-width: 100%;
      overflow-wrap: anywhere;
      transition:
        background-color 0.15s,
        border-color 0.15s,
        color 0.15s;
    }
    /* In a Row, which is not flat because the Button is the model's child. */
    .openui-intelligent-row > &.openui-button {
      align-self: center;
    }
    &.openui-button:disabled {
      opacity: 0.4;
    }
    &.openui-button:focus-visible {
      outline: 2px solid ${e.a.focus};
      outline-offset: 3px;
    }
    /* A centred or end-aligned Col or Box, and a Flashcard face, place it too. */
    .openui-intelligent-col--center > &.openui-button,
    .openui-intelligent-flashcard-face > &.openui-button {
      align-self: center;
    }
    .openui-intelligent-col--end > &.openui-button {
      align-self: flex-end;
    }
  `,icon:n.a`
    width: var(--_openui-intelligent-button-icon-size, 16px);
    height: var(--_openui-intelligent-button-icon-size, 16px);
  `,block:n.a`
    &.openui-button {
      width: 100%;
      align-self: stretch;
    }
  `,size:{sm:n.a`
      --_openui-intelligent-button-icon-size: 14px;
      --_openui-intelligent-button-height: 32px;
      --openui-space-s-m: 12px;
      &.openui-button {
        min-height: 32px;
      }
    `,md:n.a`
      --openui-space-s-m: 16px;
    `,lg:n.a`
      --openui-space-m: 20px;
      --_openui-intelligent-button-height: 44px;
      --openui-text-label-default: 560 15px/1.2 ${e.a.font};
      &.openui-button {
        min-height: 44px;
      }
    `},variant:{solid:n.a`
      --openui-interactive-accent-default: ${e.a.ink};
      --openui-interactive-accent-hover: ${e.a.inkHover};
      --openui-interactive-accent-pressed: ${e.a.inkHover};
      --openui-interactive-accent-disabled: ${e.a.ink};
      --openui-text-accent-primary: ${e.a.onInk};
      --openui-border-accent: transparent;
      &.openui-button:hover:not(:disabled) {
        filter: var(${$}, none);
      }
    `,outline:n.a`
      &.openui-button:not(:hover, :active),
      &.openui-button:disabled {
        background-color: ${e.a.canvas};
      }
      &:active {
        --openui-highlight: ${e.a.pressed};
      }
    `,soft:n.a`
      --openui-highlight: ${e.a.pressed};
      --openui-border-interactive: transparent;
      &.openui-button:not(:hover, :active),
      &.openui-button:disabled {
        background-color: ${e.a.surface};
      }
    `,ghost:n.a`
      --openui-space-s-m: 10px;
      --openui-space-m: 10px;
      --openui-border-interactive: transparent;
      &:active {
        --openui-highlight: ${e.a.pressed};
      }
    `},color:{danger:n.a`
      ${$}: brightness(1.08);
      --openui-interactive-accent-default: ${e.a.danger};
      --openui-interactive-accent-hover: ${e.a.danger};
      --openui-interactive-accent-pressed: ${e.a.danger};
      --openui-interactive-accent-disabled: ${e.a.danger};
      --openui-text-accent-primary: ${e.a.canvas};
      --openui-text-neutral-tertiary: ${e.a.danger};
      &.openui-button:not(.openui-button--variant-primary) {
        color: ${e.a.danger};
      }
    `,success:n.a`
      ${$}: brightness(1.08);
      --openui-interactive-accent-default: ${e.a.success};
      --openui-interactive-accent-hover: ${e.a.success};
      --openui-interactive-accent-pressed: ${e.a.success};
      --openui-interactive-accent-disabled: ${e.a.success};
      --openui-text-accent-primary: ${e.a.canvas};
      --openui-text-neutral-tertiary: ${e.a.success};
      &.openui-button:not(.openui-button--variant-primary) {
        color: ${e.a.success};
      }
    `}},w=(0,x.c)((0,d.l)(),1),A={solid:"primary",outline:"secondary",soft:"tertiary",ghost:"tertiary"},H={sm:"small",md:"medium",lg:"large"};function k({variant:i,size:t,color:o,icon:r,block:a,className:b,children:m,...v}){let p=i??"solid",l=t??"md";return(0,w.jsx)(z.b,{type:"button",variant:A[p],size:H[l],className:(0,n.c)(c.root,s.root,c.size[l],s.size[l],c.variant[p],s.variant[p],o&&o!=="primary"&&[c.color[o],s.color[o]],a&&[c.block,s.block],b),iconLeft:r?(0,w.jsx)(j.c,{name:r,size:l==="sm"?14:16,className:(0,n.c)(c.icon,s.icon)}):void 0,...v,children:m})}var g={root:"openui-intelligent-code",head:"openui-intelligent-code-head",copy:"openui-intelligent-code-copy",pre:"openui-intelligent-code-pre"},h={root:n.a`
    box-sizing: border-box;
    font-variation-settings: normal;
    min-width: 0;
    overflow: hidden;
    border: 1px solid ${e.a.border};
    border-radius: ${e.a.radiusLg};
    background: ${e.a.surface};
  `,head:n.a`
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 8px 6px 14px;
    border-bottom: 1px solid ${e.a.border};
    color: ${e.a.muted};
    font-size: 12px;
  `,copy:n.a`
    &&.openui-button {
      box-sizing: border-box;
      gap: 5px;
      height: auto;
      min-height: 0;
      padding: 4px 8px;
      border-radius: 6px;
      background: none;
      color: inherit;
      font: inherit;
      &:hover {
        background: ${e.a.hover};
        color: ${e.a.ink};
      }
    }
  `,pre:n.a`
    box-sizing: border-box;
    margin: 0;
    padding: 14px 16px;
    overflow-x: auto;
    font: 13px/1.6 ${e.a.mono};
    & > code {
      font: inherit;
    }
  `},y=(0,x.c)((0,d.a)(),1),u=(0,x.c)((0,d.l)(),1),D={idle:{icon:"copy",text:"Copy",label:"Copy code"},copied:{icon:"check",text:"Copied",label:"Copied"},failed:{icon:"x",text:"Couldn't copy",label:"Couldn't copy code"}};function C({code:i,language:t}){let[o,r]=(0,y.useState)("idle"),a=(0,y.useRef)(void 0);(0,y.useEffect)(()=>()=>clearTimeout(a.current),[]);let b=N=>{r(N),clearTimeout(a.current),a.current=setTimeout(()=>r("idle"),1500)},m=async()=>{try{await navigator.clipboard.writeText(i),b("copied")}catch{b("failed")}},{icon:v,text:p,label:l}=D[o];return(0,u.jsxs)("div",{className:(0,n.c)(h.root,g.root),children:[(0,u.jsxs)("div",{className:(0,n.c)(h.head,g.head),children:[(0,u.jsx)("span",{children:t||"code"}),(0,u.jsx)(k,{variant:"ghost",size:"sm",icon:v,"aria-label":l,onClick:()=>{m()},className:(0,n.c)(h.copy,g.copy),children:p})]}),(0,u.jsx)("pre",{className:(0,n.c)(h.pre,g.pre),children:(0,u.jsx)("code",{children:i})})]})}
