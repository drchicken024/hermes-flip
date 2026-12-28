var _=Object.defineProperty;var F=Object.getOwnPropertyDescriptor;var G=Object.getOwnPropertyNames;var O=Object.prototype.hasOwnProperty;var Z=(i,t)=>{for(var n in t)_(i,n,{get:t[n],enumerable:!0})},q=(i,t,n,m)=>{if(t&&typeof t=="object"||typeof t=="function")for(let p of G(t))!O.call(i,p)&&p!==n&&_(i,p,{get:()=>t[p],enumerable:!(m=F(t,p))||m.enumerable});return i};var H=i=>q(_({},"__esModule",{value:!0}),i);var X={};Z(X,{components:()=>E});module.exports=H(X);var I=require("intelligent-ui-library-icon"),k=require("intelligent-ui-library-text"),ii=require("intelligent-ui-library-props"),x=require("intelligent-ui-library-schemas"),w=require("intelligent-ui-library-markdownblocks"),ei=require("intelligent-ui-library-math"),ni=require("intelligent-ui-library-flow-styles"),ti=require("intelligent-ui-library-link-styles"),li=require("intelligent-ui-library-button-styles"),ri=require("react-components-button-styles"),oi=require("react-components-categoryfallbacks"),S=require("ours-spellings"),ai=require("lucide-react-icon"),e=require("react-components-goober-modern"),s=require("intelligent-ui-library-tokens"),si=require("react-components-styletag"),r=require("lang-core-validation-cdnbbpkk"),c=require("ours-helpers"),z={};(0,c.b)(z,{List:()=>W,ListItem:()=>C});var a={root:"openui-intelligent-list",marker:{bullet:"openui-intelligent-list--marker-bullet",number:"openui-intelligent-list--marker-number",none:"openui-intelligent-list--marker-none"},timeline:"openui-intelligent-list--timeline",wide:"openui-intelligent-list--wide",row:"openui-intelligent-list-row",rich:"openui-intelligent-list-row--rich",markerCell:"openui-intelligent-list-marker",markerKind:{hidden:"openui-intelligent-list-marker--kind-hidden",dot:"openui-intelligent-list-marker--kind-dot",number:"openui-intelligent-list-marker--kind-number",chip:"openui-intelligent-list-marker--kind-chip",text:"openui-intelligent-list-marker--kind-text"},chip:"openui-intelligent-list-marker-chip",body:"openui-intelligent-list-body",title:"openui-intelligent-list-title",description:"openui-intelligent-list-description",children:"openui-intelligent-list-children"},N=`inset 0 0 0 2px ${s.a.ink}`,l={root:e.a`
    font-variation-settings: normal;
    --_openui-intelligent-strong-weight: 640;
    display: flex;
    flex-direction: column;
    gap: var(--_openui-intelligent-list-gap, 10px);
    margin: 0;
    padding: 0;
    list-style: none;
    line-height: 1.6;
    .openui-intelligent-card & {
      line-height: inherit;
    }
  `,layout:{stack:e.a`
      --_openui-intelligent-list-columns: minmax(0, 1fr);
      --_openui-intelligent-list-column-gap: 12px;
    `,dots:e.a`
      --_openui-intelligent-list-columns: 14px minmax(0, 1fr);
      --_openui-intelligent-list-column-gap: 8px;
    `,lane:e.a`
      --_openui-intelligent-list-columns: 24px minmax(0, 1fr);
      --_openui-intelligent-list-column-gap: 12px;
    `,pairLane:e.a`
      --_openui-intelligent-list-columns: 36px minmax(0, 1fr);
      --_openui-intelligent-list-column-gap: 12px;
      --_openui-intelligent-list-line-left: 17.5px;
      & > li > .openui-intelligent-list-marker > .openui-intelligent-list-marker-chip {
        white-space: nowrap;
      }
      & > li > .openui-intelligent-list-marker--kind-number {
        justify-self: center;
        width: auto;
        min-width: 24px;
        border-radius: 999px;
      }
    `,wide:e.a`
      --_openui-intelligent-list-columns: 76px minmax(0, 1fr);
      --_openui-intelligent-list-column-gap: 16px;
      @media (max-width: 640px) {
        --_openui-intelligent-list-columns: 64px minmax(0, 1fr);
        --_openui-intelligent-list-column-gap: 20px;
      }
    `,wideTimeline:e.a`
      --_openui-intelligent-list-columns: 76px minmax(0, 1fr);
      --_openui-intelligent-list-column-gap: 24px;
      --_openui-intelligent-list-line-left: auto;
      --_openui-intelligent-list-line-right: calc(100% - 76px - 8px);
      --_openui-intelligent-list-time-dot-left: calc(76px + 4px);
      @media (max-width: 640px) {
        --_openui-intelligent-list-columns: 64px minmax(0, 1fr);
        --_openui-intelligent-list-column-gap: 20px;
        --_openui-intelligent-list-line-right: calc(100% - 64px - 10px);
        --_openui-intelligent-list-time-dot-left: calc(64px + 6px);
      }
    `},spacing:{plain:e.a`
      --_openui-intelligent-list-gap: 10px;
      --_openui-intelligent-list-dot-size: 5px;
      --_openui-intelligent-list-dot-background: ${s.a.faint};
      --_openui-intelligent-list-dot-ring: none;
    `,timeline:e.a`
      --_openui-intelligent-list-gap: 0;
      --_openui-intelligent-list-dot-size: 9px;
      --_openui-intelligent-list-dot-background: ${s.a.canvas};
      --_openui-intelligent-list-dot-ring: ${N};
    `},row:e.a`
    position: relative;
    display: grid;
    grid-template-columns: var(--_openui-intelligent-list-columns, 24px minmax(0, 1fr));
    column-gap: var(--_openui-intelligent-list-column-gap, 12px);
    align-items: start;
    text-align: start;
    overflow-wrap: anywhere;
  `,rich:e.a`
    --_openui-intelligent-list-title-weight: 560;
  `,richSpacing:e.a`
    box-sizing: border-box;
    padding-bottom: 4px;
  `,timelineRow:e.a`
    box-sizing: border-box;
    padding-bottom: 18px;
    &:last-child {
      padding-bottom: 0;
    }
  `,line:e.a`
    &::after {
      content: "";
      position: absolute;
      top: 1.7em;
      bottom: 0.15em;
      inset-inline-start: var(--_openui-intelligent-list-line-left, 11.5px);
      inset-inline-end: var(--_openui-intelligent-list-line-right, auto);
      width: 1px;
      background: ${s.a.borderStrong};
    }
    &:last-child::after {
      content: none;
    }
  `,markerCell:e.a`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 1.55em;
    color: ${s.a.muted};
  `,markerKind:{hidden:e.a`
      display: none;
    `,dot:e.a`
      &::before {
        content: "";
        width: var(--_openui-intelligent-list-dot-size, 5px);
        height: var(--_openui-intelligent-list-dot-size, 5px);
        border-radius: 50%;
        background: var(--_openui-intelligent-list-dot-background, ${s.a.faint});
        box-shadow: var(--_openui-intelligent-list-dot-ring, none);
      }
    `,number:e.a`
      align-self: start;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: ${s.a.ink};
      color: ${s.a.onInk};
      font-size: 13px;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    `,text:e.a`
      justify-content: flex-start;
      height: auto;
      min-height: 1.55em;
      color: ${s.a.muted};
      font-size: 13px;
      font-variant-numeric: tabular-nums;
      white-space: normal;
      overflow-wrap: anywhere;
      /* Shares a baseline with the item's first line, whatever the List's line height. */
      align-self: baseline;
      & + * {
        align-self: baseline;
      }
    `},timeDot:e.a`
    &::after {
      content: "";
      position: absolute;
      inset-inline-start: var(--_openui-intelligent-list-time-dot-left, calc(76px + 4px));
      top: 0.55em;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: ${s.a.canvas};
      box-shadow: ${N};
    }
  `,chip:e.a`
    box-sizing: border-box;
    display: grid;
    place-items: center;
    min-width: 20px;
    height: 20px;
    padding: 0 5px;
    border-radius: 999px;
    background: ${s.a.ink};
    color: ${s.a.onInk};
    font-size: 12px;
    line-height: 1;
    font-weight: 560;
    font-variant-numeric: tabular-nums;
  `,title:e.a`
    font-weight: var(--_openui-intelligent-list-title-weight, inherit);
  `,description:e.a`
    margin-top: 2px;
    color: ${s.a.muted};
    font-size: 0.93em;
    line-height: 1.55;
  `,children:e.a`
    margin-top: 8px;
  `,stack:e.a`
    display: flex;
    flex-direction: column;
    gap: ${s.a.spaceGroup};
  `},v=(0,c.c)((0,r.a)(),1),u=(0,c.c)((0,r.l)(),1);function K({title:i,description:t,children:n}){return(0,u.jsxs)("div",{className:a.body,children:[(0,u.jsx)("div",{className:(0,e.c)(l.title,a.title),children:i}),t!=null?(0,u.jsx)("div",{className:(0,e.c)(l.description,a.description),children:t}):null,n!==void 0?(0,u.jsx)("div",{className:(0,e.c)(l.children,a.children,v.Children.toArray(n).length>1&&l.stack),children:n}):null]})}var h=i=>(0,v.isValidElement)(i)&&i.type===K,f=i=>h(i)&&typeof i.props.marker=="string"&&i.props.marker?i.props.marker:null,b=i=>typeof i=="string"||typeof i=="number"?String(i):Array.isArray(i)?i.map(b).join(""):h(i)?b(i.props.title):(0,v.isValidElement)(i)?b(i.props.children):"",J=i=>{let t=new RegExp("\\p{L}","u").exec(b(i))?.[0];return t?/[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]/.test(t)?"rtl":"ltr":void 0},y=i=>!!i&&/^[0-9A-Za-z]{1,2}$/.test(i);function M({items:i,marker:t,timeline:n}){let m=t??"bullet",p=i.some(o=>h(o)&&typeof o.props.marker=="string"&&o.props.marker.length>2),R=i.some(o=>y(f(o))),D=i.some(o=>y(f(o))&&f(o).length>1),T=p?n?"wideTimeline":"wide":R?D?"pairLane":"lane":m==="none"?"stack":m==="bullet"&&!n?"dots":"lane",V=n&&(m!=="none"||p);return(0,u.jsx)(m==="number"?"ol":"ul",{className:(0,e.c)(l.root,a.root,a.marker[m],l.layout[T],l.spacing[n?"timeline":"plain"],n&&a.timeline,p&&a.wide),children:i.map((o,j)=>{if(o==null)return null;let d=f(o),g=y(d)&&!p,B=!g&&!!d&&(0,S.c)(d),$=h(o)&&(o.props.description!=null||o.props.children!==void 0);return(0,u.jsxs)("li",{dir:J(o),className:(0,e.c)(l.row,a.row,$&&[l.rich,a.rich],$&&!n&&l.richSpacing,n&&l.timelineRow,V&&l.line),children:[(0,u.jsx)("span",{className:(0,e.c)(l.markerCell,a.markerCell,!d&&m==="none"&&[l.markerKind.hidden,a.markerKind.hidden],!d&&m==="bullet"&&!(p&&n)&&[l.markerKind.dot,a.markerKind.dot],m==="number"&&!p&&(!d||g)&&[l.markerKind.number,a.markerKind.number],g&&a.markerKind.chip,(p?m!=="none"||d:d&&!g)&&[l.markerKind.text,a.markerKind.text,n&&p&&l.timeDot]),"aria-hidden":!d,children:g?(0,u.jsx)("span",{className:(0,e.c)(l.chip,a.chip),children:d}):B?(0,u.jsxs)(u.Fragment,{children:["\u200B",(0,u.jsx)(I.a,{name:d,size:"sm",role:"img","aria-label":d})]}):d??(m==="number"?j+1:null)}),h(o)?o:(0,u.jsx)("div",{className:a.body,children:o})]},j)})})}var P=r.b.object({title:r.b.string(),description:r.b.string().optional(),marker:r.b.string().optional(),children:x.a.optional()});function Q(i){return r.b.object({items:r.b.array(r.b.union([r.b.string(),i.ref])),marker:r.b.enum(["bullet","number","none"]).optional(),timeline:r.b.boolean().optional()})}var L=(0,c.c)((0,r.l)(),1),A=(i,t)=>(0,L.jsx)(K,{title:(0,w.d)((0,k.b)(i.title)),description:i.description?(0,w.d)((0,k.b)(i.description)):void 0,marker:typeof i.marker=="string"?i.marker:void 0,children:i.children?t(i.children)??null:void 0}),C=(0,r.m)({name:"ListItem",props:P,description:'marker replaces the bullet or number with an exact lowercase Lucide icon name ("globe") or short text such as a time ("09:00"), "\u2713" or an emoji.',component:({props:i,renderNode:t})=>A(i,t)}),U=i=>(0,x.m)(i)&&i.typeName==="ListItem",W=(0,r.m)({name:"List",props:Q(C),description:"timeline joins the markers with a line.",component:({props:i,renderNode:t})=>(0,L.jsx)(M,{items:(Array.isArray(i.items)?i.items.flat():[]).map(n=>n==null?null:U(n)?A(n.props,t):(0,x.m)(n)?t(n):(0,w.d)((0,k.b)(n))),marker:i.marker,timeline:i.timeline})}),E=Object.values(z).flat().filter(i=>i?.name&&i?.component);
