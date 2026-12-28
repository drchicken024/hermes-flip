var s=Object.defineProperty;var h=Object.getOwnPropertyDescriptor;var $=Object.getOwnPropertyNames;var x=Object.prototype.hasOwnProperty;var k=(o,t)=>{for(var a in t)s(o,a,{get:t[a],enumerable:!0})},y=(o,t,a,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let e of $(t))!x.call(o,e)&&e!==a&&s(o,e,{get:()=>t[e],enumerable:!(r=h(t,e))||r.enumerable});return o};var j=o=>y(s({},"__esModule",{value:!0}),o);var C={};k(C,{components:()=>g});module.exports=j(C);var b=require("intelligent-ui-library-controls"),d=require("react-components-iconbutton-styles"),J=require("react-slot-index"),O=require("intelligent-ui-library-schemas"),R=require("intelligent-ui-library-markdownblocks"),q=require("intelligent-ui-library-math"),w=require("intelligent-ui-library-flow-styles"),A=require("intelligent-ui-library-link-styles"),D=require("intelligent-ui-library-button-styles"),E=require("react-components-button-styles"),f=require("react-components-categoryfallbacks"),F=require("ours-spellings"),G=require("lucide-react-icon"),K=require("react-dom-react-dom-production"),l=require("react-components-goober-modern"),n=require("intelligent-ui-library-tokens"),L=require("react-components-styletag"),i=require("lang-core-validation-cdnbbpkk"),p=require("ours-helpers"),c={};(0,p.b)(c,{IconButton:()=>S});var u={root:"openui-intelligent-icon-button",variant:{outline:"openui-intelligent-icon-button--variant-outline",ghost:"openui-intelligent-icon-button--variant-ghost",solid:"openui-intelligent-icon-button--variant-solid"}},m={root:l.a`
    font-variation-settings: normal;
    --openui-border-interactive: ${n.a.border};
    --openui-highlight: ${n.a.hover};
    &.openui-icon-button:focus-visible {
      outline: 2px solid ${n.a.focus};
      outline-offset: 3px;
    }
  `,variant:{ghost:l.a`
      --openui-text-neutral-primary: ${n.a.muted};
    `,solid:l.a`
      --openui-interactive-accent-default: ${n.a.ink};
      --openui-interactive-accent-hover: ${n.a.inkHover};
      --openui-interactive-accent-pressed: ${n.a.ink};
      --openui-interactive-accent-disabled: ${n.a.ink};
      --openui-text-accent-primary: ${n.a.onInk};
      --openui-border-accent: ${n.a.ink};
    `}},v=(0,p.c)((0,i.l)(),1),I={outline:"secondary",ghost:"tertiary",solid:"primary"};function B({icon:o,variant:t,className:a,...r}){let e=t??"outline";return(0,v.jsx)(d.b,{type:"button",icon:(0,v.jsx)(f.c,{name:o,size:16}),variant:I[e],shape:"circle",size:"small",className:(0,l.c)(m.root,u.root,e!=="outline"&&m.variant[e],u.variant[e],a),...r})}var N=i.b.object({icon:i.b.string(),action:(0,i.f)().optional(),label:i.b.string().optional(),variant:i.b.enum(["outline","ghost","solid"]).optional()}),z=(0,p.c)((0,i.l)(),1),S=(0,i.m)({name:"IconButton",props:N,description:"Round icon-only button; label is read aloud. Needs an action.",component:({props:o})=>{let t=(0,b.g)(),a=(0,i.p)(),r=o.label||String(o.icon??"");return(0,z.jsx)(B,{icon:o.icon,variant:o.variant,"aria-label":r,title:o.label||void 0,disabled:a||!o.action,onClick:()=>t(r,o.action,!1)})}}),g=Object.values(c).flat().filter(o=>o?.name&&o?.component);
