var s=Object.defineProperty;var z=Object.getOwnPropertyDescriptor;var _=Object.getOwnPropertyNames;var y=Object.prototype.hasOwnProperty;var N=(i,t)=>{for(var e in t)s(i,e,{get:t[e],enumerable:!0})},k=(i,t,e,d)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of _(t))!y.call(i,a)&&a!==e&&s(i,a,{get:()=>t[a],enumerable:!(d=z(t,a))||d.enumerable});return i};var C=i=>k(s({},"__esModule",{value:!0}),i);var S={};N(S,{components:()=>$});module.exports=C(S);var m=require("intelligent-ui-library-props"),v=require("intelligent-ui-library-schemas"),Y=require("intelligent-ui-library-markdownblocks"),q=require("intelligent-ui-library-math"),r=require("intelligent-ui-library-flow-styles"),B=require("intelligent-ui-library-link-styles"),D=require("intelligent-ui-library-button-styles"),F=require("react-components-button-styles"),H=require("react-components-categoryfallbacks"),J=require("ours-spellings"),K=require("lucide-react-icon"),l=require("react-components-goober-modern"),o=require("intelligent-ui-library-tokens"),Q=require("react-components-styletag"),n=require("lang-core-validation-cdnbbpkk"),p=require("ours-helpers"),g={};(0,p.b)(g,{Card:()=>P});var M=[".openui-intelligent-title--size-sm",".openui-intelligent-title--size-md"],A=[".openui-intelligent-button:last-child",".openui-intelligent-row:last-child:has(> .openui-intelligent-button)"],L=[".openui-intelligent-button:last-child",".openui-intelligent-row:last-child > .openui-intelligent-button"],R=[".openui-intelligent-caption",".openui-intelligent-text"],c=M.flatMap(i=>[`& > ${i}:first-child`,`& > .openui-intelligent-row:first-child ${i}`]),f={root:"openui-intelligent-card",variant:{outline:"openui-intelligent-card--variant-outline",soft:"openui-intelligent-card--variant-soft"}},b={root:l.a`
    box-sizing: border-box;
    font-variation-settings: normal;
    display: flex;
    flex-direction: column;
    min-width: 0;
    width: 100%;
    padding: 20px;
    border: 1px solid var(--_openui-intelligent-card-border, ${o.a.border});
    border-radius: ${o.a.radiusXl};
    background: var(--_openui-intelligent-card-background, ${o.a.canvas});
    font-size: 14px;
    line-height: 1.55;
    @media (max-width: 640px) {
      padding: 16px;
    }
    .openui-intelligent-card & {
      border-radius: ${o.a.radiusLg};
      padding: 16px;
    }
    ${c.join(`,
    `)} {
      font-size: 14px;
      line-height: 20px;
      font-weight: 560;
    }
    ${c.flatMap(i=>R.map(t=>`${i} + ${t}`)).join(`,
    `)} {
      margin-top: 2px;
      color: ${o.a.muted};
      font-size: 13px;
      line-height: 18px;
    }
    ${(0,r.c)("&&&")}
    /* A closing button (or row of buttons) sits at the bottom, so cards side by side line them up. */
    ${A.map(i=>`&&& > ${i}`).join(", ")} {
      margin-top: auto;
    }
    ${L.map(i=>`&&&.${r.a.root} > :has(+ ${i}) {
      margin-bottom: ${o.a.spaceGroup};
    }`).join(`
    `)}
  `,variant:{outline:l.a`
      --_openui-intelligent-card-border: ${o.a.border};
      --_openui-intelligent-card-background: ${o.a.canvas};
    `,soft:l.a`
      --_openui-intelligent-card-border: transparent;
      --_openui-intelligent-card-background: ${o.a.surface};
    `}},E=(0,p.c)((0,n.a)(),1),G=(0,p.c)((0,n.l)(),1),h=(0,E.forwardRef)(({variant:i,padding:t,gap:e,className:d,style:a,children:x,...w},j)=>{let u=i==="soft"?"soft":"outline";return(0,G.jsx)("section",{ref:j,className:(0,l.c)(b.root,f.root,b.variant[u],f.variant[u],e==null&&[r.b.root,r.a.root],d),style:{padding:(0,m.e)(t),gap:(0,m.e)(e),...a},...w,children:x})});h.displayName="Card";var I=n.b.object({children:v.a,variant:n.b.enum(["outline","soft"]).optional(),gap:n.b.number().optional(),padding:n.b.number().optional()}),O=(0,p.c)((0,n.l)(),1),P=(0,n.m)({name:"Card",props:I,description:"Panel with a border; soft is a filled panel for summaries.",component:({props:i,renderNode:t})=>(0,O.jsx)(h,{variant:i.variant,padding:i.padding,gap:i.gap,children:t(i.children)})}),$=Object.values(g).flat().filter(i=>i?.name&&i?.component);
