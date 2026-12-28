var u=Object.defineProperty;var B=Object.getOwnPropertyDescriptor;var C=Object.getOwnPropertyNames;var D=Object.prototype.hasOwnProperty;var W=(i,o)=>{for(var r in o)u(i,r,{get:o[r],enumerable:!0})},I=(i,o,r,t)=>{if(o&&typeof o=="object"||typeof o=="function")for(let l of C(o))!D.call(i,l)&&l!==r&&u(i,l,{get:()=>o[l],enumerable:!(t=B(o,l))||t.enumerable});return i};var O=i=>I(u({},"__esModule",{value:!0}),i);var H={};W(H,{components:()=>z});module.exports=O(H);var _=require("intelligent-ui-library-text"),$=require("react-components-categoryfallbacks"),K=require("ours-spellings"),L=require("lucide-react-icon"),e=require("react-components-goober-modern"),a=require("intelligent-ui-library-tokens"),M=require("react-components-styletag"),n=require("lang-core-validation-cdnbbpkk"),p=require("ours-helpers"),m={};(0,p.b)(m,{Badge:()=>F});var d={root:"openui-intelligent-badge",icon:"openui-intelligent-badge-icon",color:{info:"openui-intelligent-badge--color-info",success:"openui-intelligent-badge--color-success",warning:"openui-intelligent-badge--color-warning",danger:"openui-intelligent-badge--color-danger",purple:"openui-intelligent-badge--color-purple",pink:"openui-intelligent-badge--color-pink"}},x={root:e.a`
    box-sizing: border-box;
    font-variation-settings: normal;
    &.openui-tag {
      display: inline-flex;
      align-self: flex-start;
      gap: 5px;
      width: fit-content;
      height: auto;
      min-height: 26px;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--_openui-intelligent-badge-fill, ${a.a.badgeNeutralSoft});
      color: var(--_openui-intelligent-badge-ink, ${a.a.ink});
      font-size: 13px;
      line-height: 18px;
      font-weight: 560;
    }
    .openui-intelligent-row > &.openui-tag {
      align-self: center;
      flex: none;
    }
    .openui-intelligent-col--center > &.openui-tag,
    .openui-intelligent-flashcard-face > &.openui-tag {
      align-self: center;
    }
    .openui-intelligent-col--end > &.openui-tag {
      align-self: flex-end;
    }
  `,icon:e.a`
    margin-left: -2px;
  `,color:{info:e.a`
      --_openui-intelligent-badge-fill: ${a.a.infoSoft};
      --_openui-intelligent-badge-ink: ${a.a.info};
    `,success:e.a`
      --_openui-intelligent-badge-fill: ${a.a.badgeSuccessSoft};
      --_openui-intelligent-badge-ink: ${a.a.badgeSuccess};
    `,warning:e.a`
      --_openui-intelligent-badge-fill: ${a.a.badgeWarningSoft};
      --_openui-intelligent-badge-ink: ${a.a.badgeWarning};
    `,danger:e.a`
      --_openui-intelligent-badge-fill: ${a.a.badgeDangerSoft};
      --_openui-intelligent-badge-ink: ${a.a.badgeDanger};
    `,purple:e.a`
      --_openui-intelligent-badge-fill: ${a.a.badgePurpleSoft};
      --_openui-intelligent-badge-ink: ${a.a.badgePurple};
    `,pink:e.a`
      --_openui-intelligent-badge-fill: ${a.a.badgePinkSoft};
      --_openui-intelligent-badge-ink: ${a.a.badgePink};
    `}},R=(0,p.c)((0,n.a)(),1),T=(0,R.createContext)(void 0),g={root:"openui-tag",icon:"openui-tag-icon",text:"openui-tag-text",size:{sm:"openui-tag--size-sm",md:"openui-tag--size-md",lg:"openui-tag--size-lg"},variant:{neutral:"openui-tag--variant-neutral",info:"openui-tag--variant-info",success:"openui-tag--variant-success",warning:"openui-tag--variant-warning",danger:"openui-tag--variant-danger"},surface:{image:"openui-tag--surface-image"}},q={root:e.a`
    box-sizing: border-box;
    display: flex;
    align-items: center;
    overflow: hidden;
    max-width: 100%;
    gap: var(--openui-space-2xs, 4px);
    font: var(--openui-text-label-sm, 400 14px/1.25 "Inter", sans-serif);
    letter-spacing: var(--openui-text-label-sm-letter-spacing, -0.01em);
    font-variation-settings: var(--openui-font-variation-regular, "wght" 440);
  `,icon:e.a`
    display: flex;
    align-items: center;
    :where(&) {
      svg {
        stroke-width: 2.5;
        width: 14px;
        height: 14px;
      }
    }
  `,text:e.a`
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,size:{sm:e.a`
      padding: var(--openui-space-2xs, 4px) var(--openui-space-xs, 6px);
      border-radius: var(--openui-radius-s, 6px);
      height: 24px;
    `,md:e.a`
      padding: var(--openui-space-xs, 6px) var(--openui-space-s, 8px);
      border-radius: var(--openui-radius-s, 6px);
      gap: var(--openui-space-xs, 6px);
      height: 32px;
    `,lg:e.a`
      padding: var(--openui-space-s, 8px) var(--openui-space-m, 12px);
      border-radius: var(--openui-radius-m, 8px);
      gap: var(--openui-space-xs, 6px);
      height: 36px;
    `},variant:{neutral:e.a`
      background-color: var(--openui-sunk, oklch(0.097 0 0 / 0.04));
      color: var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1));
    `,info:e.a`
      background-color: var(--openui-info-background, oklch(0.623 0.188 259.815 / 0.12));
      color: var(--openui-text-info-primary, oklch(0.424 0.181 265.638 / 1));
    `,success:e.a`
      background-color: var(--openui-success-background, oklch(0.627 0.17 149.214 / 0.12));
      color: var(--openui-text-success-primary, oklch(0.448 0.108 151.328 / 1));
    `,warning:e.a`
      background-color: var(--openui-alert-background, oklch(0.795 0.162 86.047 / 0.16));
      color: var(--openui-text-alert-primary, oklch(0.476 0.103 61.907 / 1));
    `,danger:e.a`
      background-color: var(--openui-danger-background, oklch(0.577 0.215 27.325 / 0.12));
      color: var(--openui-text-danger-primary, oklch(0.505 0.19 27.518 / 1));
    `},surface:{image:e.a`
      background-color: rgba(0, 0, 0, 0.4);
      color: var(--openui-text-white, oklch(1 0 89.876 / 1));
      backdrop-filter: blur(2px);
      -webkit-backdrop-filter: blur(2px);
    `}},k=(0,p.c)((0,n.a)(),1),f=(0,p.c)((0,n.l)(),1),h=(0,k.forwardRef)((i,o)=>{let{className:r,styles:t,icon:l,text:y,size:b="md",variant:v="neutral",...S}=i,{surface:j,...N}=S,P=(0,k.useContext)(T),c=j??P,s=q;return(0,f.jsxs)("div",{ref:o,className:(0,e.c)(s.root,g.root,s.size[b],g.size[b],s.variant[v],g.variant[v],c&&[s.surface[c],g.surface[c]],r),style:t,...N,children:[l&&(0,f.jsx)("span",{className:(0,e.c)(s.icon,g.icon),children:l}),(0,f.jsx)("span",{className:(0,e.c)(s.text,g.text),children:y})]})});h.displayName="Tag";var w=(0,p.c)((0,n.l)(),1);function G({text:i,color:o,icon:r}){let t=o??"neutral";return(0,w.jsx)(h,{text:i,size:"sm",icon:r?(0,w.jsx)($.c,{name:r,size:14,className:(0,e.c)(x.icon,d.icon)}):void 0,className:(0,e.c)(x.root,d.root,t!=="neutral"&&[x.color[t],d.color[t]])})}var A=n.b.object({text:n.b.union([n.b.string(),n.b.number()]),color:n.b.enum(["neutral","info","success","warning","danger","purple","pink"]).optional(),icon:n.b.string().optional()}),E=(0,p.c)((0,n.l)(),1),F=(0,n.m)({name:"Badge",props:A,description:"Pill tag; icon is an optional leading lucide name.",component:({props:i})=>(0,E.jsx)(G,{text:(0,_.b)(i.text),color:i.color,icon:i.icon})}),z=Object.values(m).flat().filter(i=>i?.name&&i?.component);
