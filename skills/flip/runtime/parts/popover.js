var S=Object.defineProperty;var K=Object.getOwnPropertyDescriptor;var O=Object.getOwnPropertyNames;var G=Object.prototype.hasOwnProperty;var V=(e,t)=>{for(var r in t)S(e,r,{get:t[r],enumerable:!0})},W=(e,t,r,g)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of O(t))!G.call(e,o)&&o!==r&&S(e,o,{get:()=>t[o],enumerable:!(g=K(t,o))||g.enumerable});return e};var Y=e=>W(S({},"__esModule",{value:!0}),e);var ee={};V(ee,{components:()=>R});module.exports=Y(ee);var h=require("intelligent-ui-library-schemas"),re=require("intelligent-ui-library-markdownblocks"),ne=require("intelligent-ui-library-math"),oe=require("intelligent-ui-library-flow-styles"),ie=require("intelligent-ui-library-link-styles"),ae=require("intelligent-ui-library-button-styles"),le=require("react-components-button-styles"),ce=require("react-components-categoryfallbacks"),se=require("ours-spellings"),de=require("lucide-react-icon"),M=require("react-components-swatches"),A=require("react-dom-react-dom-production"),v=require("react-components-goober-modern"),u=require("intelligent-ui-library-tokens"),ue=require("react-components-styletag"),p=require("lang-core-validation-cdnbbpkk"),x=require("ours-helpers"),j={};(0,x.b)(j,{Popover:()=>_});var B={trigger:"openui-intelligent-popover-trigger",panel:"openui-intelligent-popover"},L={trigger:v.a`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    width: fit-content;
    max-width: 100%;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: left;
    text-decoration: underline dotted;
    text-decoration-color: color-mix(in srgb, currentColor 45%, transparent);
    text-underline-offset: 3px;
    cursor: pointer;
    &:hover {
      color: ${u.a.muted};
    }
    &:focus-visible {
      outline: 2px solid ${u.a.focus};
      outline-offset: 2px;
    }
  `,panel:v.a`
    box-sizing: border-box;
    font-variation-settings: normal;
    position: fixed;
    z-index: 2000;
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: max-content;
    max-width: min(280px, calc(100vw - 24px));
    padding: 12px 14px;
    border: 1px solid ${u.a.border};
    border-radius: ${u.a.radiusLg};
    background: ${u.a.canvas};
    color: ${u.a.ink};
    box-shadow: ${u.a.shadow};
    font: 440 14px/1.5 ${u.a.font};
    overflow-y: auto;
    overscroll-behavior: contain;
    outline: none;
    & > * {
      flex-shrink: 0;
    }
    /* Photos, videos and charts have no width of their own, so the panel gives them its full one. */
    &:has(
      .openui-intelligent-photo,
      .openui-intelligent-you-tube,
      .openui-bar-chart,
      .openui-line-chart,
      .openui-area-chart,
      .openui-scatter-chart
    ) {
      width: 280px;
    }
  `,iconTrigger:v.a`
    position: relative;
    &::after {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      width: max(100%, 24px);
      height: max(100%, 24px);
      transform: translate(-50%, -50%);
    }
  `},s=(0,x.c)((0,p.a)(),1),y=(0,x.c)((0,p.l)(),1),J=(0,x.c)((0,A.a)(),1),H=typeof window>"u"?s.useEffect:s.useLayoutEffect,w=12,E=8;function Q({trigger:e,children:t}){let[r,g]=(0,s.useState)(!1),[o,$]=(0,s.useState)(null),m=(0,s.useRef)(null),i=(0,s.useRef)(null),C=(0,s.useId)(),I=`${C}-trigger`,T=`${C}-panel`,{portalThemeClassName:z}=(0,M.c)(),[P,D]=(0,s.useState)(!1);H(()=>D(!m.current?.textContent?.trim()),[e]);let b=n=>{g(!1),$(null),n&&m.current?.focus({preventScroll:!0})};return H(()=>{if(!r||!m.current||!i.current)return;let n=m.current.getBoundingClientRect(),{width:l,height:c}=i.current.getBoundingClientRect(),a=window.innerHeight-w-n.bottom-E,f=n.top-E-w,d=c>a&&(c<=f||f>a),N=Math.max(d?f:a,0),F=d?n.top-E-Math.min(c,N):n.bottom+E,q=Math.min(Math.max(w,n.left),window.innerWidth-l-w);$({left:Math.max(w,q),top:F,maxHeight:N})},[r]),(0,s.useEffect)(()=>{o&&i.current?.focus({preventScroll:!0})},[o]),(0,s.useEffect)(()=>{if(!r)return;let n=a=>{let f=a.target;!i.current?.contains(f)&&!m.current?.contains(f)&&b(!1)},l=a=>{a.key==="Escape"&&!a.defaultPrevented&&b(!0)},c=a=>{a.target instanceof Node&&i.current?.contains(a.target)||b(!!i.current?.contains(document.activeElement))};return document.addEventListener("pointerdown",n),window.addEventListener("keydown",l),window.addEventListener("scroll",c,!0),()=>{document.removeEventListener("pointerdown",n),window.removeEventListener("keydown",l),window.removeEventListener("scroll",c,!0)}},[r]),(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("button",{ref:m,id:I,type:"button",className:(0,v.c)(L.trigger,B.trigger,P&&L.iconTrigger),"aria-haspopup":"dialog","aria-expanded":r,"aria-controls":r?T:void 0,"aria-label":P?"Show details":void 0,onClick:()=>r?b(!1):g(!0),children:e}),r&&(0,J.createPortal)((0,y.jsx)("div",{ref:i,id:T,role:"dialog","data-openui-overlay-root":"","aria-labelledby":I,tabIndex:-1,className:(0,v.c)(L.panel,B.panel,z),style:o?{left:o.left,top:o.top,maxHeight:o.maxHeight}:{left:0,top:0,visibility:"hidden"},"data-theme":m.current?.closest("[data-theme]")?.getAttribute("data-theme")??void 0,onKeyDown:n=>{let l=i.current;if(n.key!=="Tab"||!l)return;let c=[...l.querySelectorAll("a[href], button, input, select, textarea, [tabindex]:not([tabindex='-1'])")].filter(d=>d.tabIndex>=0&&!d.matches(":disabled")&&!(d instanceof HTMLInputElement&&d.type==="radio"&&!d.checked&&l.querySelector(`input[name="${CSS.escape(d.name)}"]:checked`))),a=c[0]??i.current,f=c[c.length-1]??i.current;(n.shiftKey?document.activeElement===a||document.activeElement===i.current:document.activeElement===f||c.length===0&&document.activeElement===i.current)&&(n.preventDefault(),b(!0))},onBlur:n=>{let l=n.relatedTarget;l&&!i.current?.contains(l)&&l!==m.current&&b(!1)},children:t}),document.body)]})}var U=p.b.object({trigger:h.k,content:h.k}),X=(0,x.c)((0,p.l)(),1),Z=new Set(["Button","IconButton","Link","Pressable","Checkbox","Input","TextArea","Select","Slider","RadioGroup","SegmentedControl","DatePicker","Form","Timer","Flashcard","Carousel","Popover","HtmlView","YouTube"]);function k(e){if(Array.isArray(e))return e.map(k);if(!(0,h.m)(e))return e;let t=e.props;if(!Z.has(e.typeName)){let r={};for(let[g,o]of Object.entries(t))r[g]=k(o);return{...e,props:r}}switch(e.typeName){case"Link":return t.text??null;case"IconButton":return{...e,typeName:"Icon",props:{name:t.icon,size:"sm"}};case"Pressable":return k(t.children);default:return typeof t.label=="string"?t.label:null}}var _=(0,p.m)({name:"Popover",props:U,description:'Shows content in a small panel when the trigger is clicked: a definition, a source, details behind an Icon("info", "sm"). The trigger is text or an Icon, never a Button: it is a button already.',component:({props:e,renderNode:t})=>(0,X.jsx)(Q,{trigger:(0,h.l)(k(e.trigger),t),children:(0,h.l)(e.content,t)})}),R=Object.values(j).flat().filter(e=>e?.name&&e?.component);
