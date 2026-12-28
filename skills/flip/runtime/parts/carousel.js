var E=Object.defineProperty;var Q=Object.getOwnPropertyDescriptor;var U=Object.getOwnPropertyNames;var X=Object.prototype.hasOwnProperty;var Z=(e,t)=>{for(var o in t)E(e,o,{get:t[o],enumerable:!0})},ee=(e,t,o,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of U(t))!X.call(e,a)&&a!==o&&E(e,a,{get:()=>t[a],enumerable:!(i=Q(t,a))||i.enumerable});return e};var te=e=>ee(E({},"__esModule",{value:!0}),e);var ue={};Z(ue,{components:()=>q});module.exports=te(ue);var B=require("lucide-react-chevron-left"),H=require("react-components-iconbutton-styles"),de=require("react-slot-index"),T=require("intelligent-ui-library-schemas"),me=require("intelligent-ui-library-markdownblocks"),fe=require("intelligent-ui-library-math"),_=require("intelligent-ui-library-flow-styles"),he=require("intelligent-ui-library-link-styles"),be=require("intelligent-ui-library-button-styles"),xe=require("react-components-button-styles"),ge=require("react-components-categoryfallbacks"),ve=require("ours-spellings"),ke=require("lucide-react-icon"),r=require("react-components-goober-modern"),b=require("intelligent-ui-library-tokens"),we=require("react-components-styletag"),c=require("lang-core-validation-cdnbbpkk"),x=require("ours-helpers"),D={};(0,x.b)(D,{Carousel:()=>ce});var L={root:"openui-intelligent-carousel",track:"openui-intelligent-carousel-track",item:"openui-intelligent-carousel-item"},$={root:r.a`
    font-variation-settings: normal;
    &.openui-carousel {
      min-width: 0;
    }
    & .openui-carousel-button {
      background: transparent;
      border-radius: 999px;
    }
    & .openui-carousel-button-left {
      left: 8px;
    }
    & .openui-carousel-button-right {
      right: 8px;
    }
    & .openui-carousel-button .openui-icon-button {
      width: 34px;
      height: 34px;
      border-color: transparent;
      background: ${b.a.glass};
      color: ${b.a.ink};
      backdrop-filter: blur(12px) saturate(1.4);
      box-shadow:
        inset 0 0 0 1px ${b.a.glassRing},
        0 2px 12px rgb(0 0 0 / 8%);
      transition:
        background-color 120ms ease-out,
        box-shadow 120ms ease-out;
    }
    & .openui-carousel-button .openui-icon-button:hover {
      background: ${b.a.glassHover};
      box-shadow:
        inset 0 0 0 1px ${b.a.glassRingHover},
        0 2px 12px rgb(0 0 0 / 8%);
    }
    & .openui-carousel-button .openui-icon-button:focus-visible {
      outline: 2px solid ${b.a.focus};
      outline-offset: 2px;
    }
    /* On a touch screen the row is swiped, as in the source app. */
    @media (hover: none) {
      & .openui-carousel-button {
        display: none;
      }
    }
  `,track:r.a`
    nullbox-sizing: border-box;
    &.openui-carousel-content {
      margin-block: -4px;
      padding-block: 4px;
      overscroll-behavior-x: contain;
    }
    &.openui-carousel-content:focus-visible {
      outline: 2px solid ${b.a.focus};
      outline-offset: -2px;
    }
  `,item:r.a`
    flex: none;
    max-width: 85%;
    min-width: 0;
    display: flex;
    flex-direction: column;
    & > .openui-intelligent-card,
    & > .openui-intelligent-pressable {
      height: 100%;
    }
    ${(0,_.c)("& > .openui-intelligent-flow")}
  `},s={root:"openui-carousel",content:"openui-carousel-content",contentWrapper:"openui-carousel-content-wrapper",item:"openui-carousel-item",button:"openui-carousel-button",left:"openui-carousel-button-left",right:"openui-carousel-button-right",previous:"openui-carousel-previous",next:"openui-carousel-next",variant:{card:"openui-carousel--variant-card",sunk:"openui-carousel--variant-sunk"},noSnap:{true:"openui-carousel--no-snap"},showButtons:{true:"openui-carousel--show-buttons"}},N={root:r.a`
    position: relative;
    display: flex;
  `,variant:{card:r.a`
      --_openui-carousel-item-background: var(--openui-foreground, oklch(0.994 0 89.876 / 1));
    `,sunk:r.a`
      --_openui-carousel-item-background: var(--openui-highlight-subtle, oklch(0.097 0 0 / 0.02));
    `},content:r.a`
    position: relative;
    display: flex;
    flex-direction: row;
    gap: var(--openui-space-m, 12px);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    ms-overflow-x: hidden;
    scrollbar-width: none;
    &[data-mask="both"] {
      mask-image: linear-gradient(
        to right,
        transparent,
        black 40px,
        black calc(100% - 40px),
        transparent
      );
      -webkit-mask-image: linear-gradient(
        to right,
        transparent,
        black 40px,
        black calc(100% - 40px),
        transparent
      );
    }
    &[data-mask="left"] {
      mask-image: linear-gradient(to right, transparent, black 40px, black);
      -webkit-mask-image: linear-gradient(to right, transparent, black 40px, black);
    }
    &[data-mask="right"] {
      mask-image: linear-gradient(to left, transparent, black 40px, black);
      -webkit-mask-image: linear-gradient(to left, transparent, black 40px, black);
    }
    &::-webkit-scrollbar {
      display: none;
    }
    :where(&) {
      > * {
        box-sizing: border-box;
        scroll-snap-align: start;
      }
    }
  `,contentWrapper:r.a`
    display: flex;
    gap: var(--openui-space-m, 12px);
  `,item:r.a`
    font: var(--openui-text-body-default, 400 16px/1.5 "Inter", sans-serif);
    letter-spacing: var(--openui-text-body-default-letter-spacing, -0.01em);
    font-variation-settings: var(--openui-font-variation-regular, "wght" 440);
    display: flex;
    flex-direction: column;
    gap: var(--openui-space-m, 12px);
    width: 280px;
    flex-shrink: 0;
    border-radius: var(--openui-radius-2xl, 14px);
    background-color: var(
      --_openui-carousel-item-background,
      var(--openui-foreground, oklch(0.994 0 89.876 / 1))
    );
    padding: var(--openui-space-m, 12px);
    border: 1px solid var(--openui-border-default, oklch(0.097 0 0 / 0.06));
    @media (max-width: 400px) {
      width: 248px;
      flex-shrink: 0;
    }
  `,button:r.a`
    position: absolute;
    top: 50%;
    z-index: 10;
    transform: translateY(-50%);
    background: var(--openui-foreground, oklch(0.994 0 89.876 / 1));
    border-radius: var(--openui-radius-s, 6px);
    display: flex;
    align-items: center;
    justify-content: center;
  `,left:r.a`
    left: -12px;
  `,right:r.a`
    right: -12px;
  `},l=(0,x.c)((0,c.a)(),1),h=(0,x.c)((0,c.l)(),1),I=(0,l.createContext)(null),P=()=>{let e=(0,l.useContext)(I);if(!e)throw new Error("useCarousel must be used within a Carousel");return e},re=(0,l.forwardRef)(({itemsToScroll:e=1,noSnap:t,showButtons:o=!0,variant:i="card",className:a,children:p,onScrollLeftEnabled:d,onScrollRightEnabled:m,...g},z)=>{let O=N,v=(0,l.useRef)(null),[j,Y]=(0,l.useState)(!1),[R,F]=(0,l.useState)(!1),C=(0,l.useCallback)(n=>{if(!v.current)return;let u=v.current,f=Array.from(t?u.children[0]?.children??[]:u.children);if(f.length===0)return;if(getComputedStyle(u).direction==="rtl"){let[M,A]=f.map(K=>K.getBoundingClientRect()),J=A?Math.abs(M.left-A.left):M.width;u.scrollBy({left:(n==="left"?-1:1)*J*e,behavior:"smooth"});return}let S=u.getBoundingClientRect(),w=f.findIndex(M=>M.getBoundingClientRect().left>=S.left-1),y=w;w===-1&&(y=f.length-1);let W=f[n==="left"?Math.max(0,y-e):Math.min(f.length-1,y+e)];W&&u.scrollTo({left:W.offsetLeft,behavior:"smooth"})},[t,e]);(0,l.useEffect)(()=>{if(!v.current)return;let n=v.current,u=()=>{let w=getComputedStyle(n).direction==="rtl",y=w?Math.ceil(-n.scrollLeft)+n.offsetWidth<n.scrollWidth:n.scrollLeft>0,W=w?n.scrollLeft<-.5:Math.ceil(n.scrollLeft)+n.offsetWidth<n.scrollWidth;Y(y),F(W)};u();let f=new ResizeObserver(u);f.observe(n);let S=new MutationObserver(u);return S.observe(n,{childList:!0,subtree:!0}),n.addEventListener("scroll",u),()=>{n.removeEventListener("scroll",u),f.disconnect(),S.disconnect()}},[]),(0,l.useEffect)(()=>{d?.(j)},[j,d]),(0,l.useEffect)(()=>{m?.(R)},[R,m]),(0,l.useImperativeHandle)(z,()=>({scroll:C,scrollDivRef:v}),[C]);let G=(0,l.useMemo)(()=>({scrollDivRef:v,scroll:C,itemsToScroll:e,noSnap:t,showButtons:o,variant:i,isPrevVisible:j,isNextVisible:R}),[v,C,e,t,o,i,j,R]);return(0,h.jsx)(I.Provider,{value:G,children:(0,h.jsx)("div",{className:(0,r.c)(O.root,s.root,O.variant[i],s.variant[i],t&&s.noSnap.true,o&&s.showButtons.true,a),...g,children:p})})}),oe=(0,l.forwardRef)(({className:e,children:t,...o},i)=>{let a=N,{scrollDivRef:p,noSnap:d,isPrevVisible:m,isNextVisible:g}=P(),z=d?(0,h.jsx)("div",{className:(0,r.c)(a.contentWrapper,s.contentWrapper),children:t}):t;return(0,h.jsx)("div",{ref:p,className:(0,r.c)(a.content,s.content,e),"data-mask":m?g?"both":"left":g?"right":"none",...o,children:z})}),ye=(0,l.forwardRef)(({className:e,children:t,...o},i)=>(0,h.jsx)("div",{ref:i,className:(0,r.c)(N.item,s.item,e),...o,children:t})),ae=(0,l.forwardRef)(({className:e,style:t,...o},i)=>{let a=N,{scroll:p,showButtons:d,isPrevVisible:m}=P();return!m||!d?null:(0,h.jsx)("div",{className:(0,r.c)(a.button,s.button,a.left,s.left),children:(0,h.jsx)(H.b,{ref:i,className:(0,r.c)(s.previous,e),shape:"square",variant:"secondary",size:"small",onClick:()=>p("left"),style:t,...o})})}),ie=(0,l.forwardRef)(({className:e,style:t,...o},i)=>{let a=N,{scroll:p,showButtons:d,isNextVisible:m}=P();return!m||!d?null:(0,h.jsx)("div",{className:(0,r.c)(a.button,s.button,a.right,s.right),children:(0,h.jsx)(H.b,{ref:i,className:(0,r.c)(s.next,e),shape:"square",variant:"secondary",size:"small",onClick:()=>p("right"),style:t,...o})})}),V=(0,x.c)((0,c.a)(),1),k=(0,x.c)((0,c.l)(),1);function ne({items:e,itemWidth:t,gap:o}){let i=Math.min(640,Math.max(80,t??240)),a=(0,V.useRef)(null),[p,d]=(0,V.useState)(!1);return(0,V.useEffect)(()=>{a.current&&d(getComputedStyle(a.current).direction==="rtl")},[e.length>0]),(0,k.jsxs)(re,{className:(0,r.c)($.root,L.root),children:[(0,k.jsx)(oe,{className:(0,r.c)($.track,L.track),style:o!=null?{gap:Math.max(0,o)*4}:void 0,children:e.map((m,g)=>(0,k.jsx)("div",{ref:g===0?a:void 0,className:(0,r.c)($.item,L.item),style:{width:i},children:m},g))}),(0,k.jsx)(ae,{shape:"circle",icon:(0,k.jsx)(B.a,{size:16}),"aria-label":p?"Next":"Previous"}),(0,k.jsx)(ie,{shape:"circle",icon:(0,k.jsx)(B.b,{size:16}),"aria-label":p?"Previous":"Next"})]})}var le=c.b.object({children:T.a,itemWidth:c.b.number().optional(),gap:c.b.number().optional()}),se=(0,x.c)((0,c.l)(),1),ce=(0,c.m)({name:"Carousel",props:le,description:"Horizontal row that scrolls and snaps, each child an item itemWidth px wide (default 240): photos, cards, options, days.",component:({props:e,renderNode:t})=>(0,se.jsx)(ne,{items:(Array.isArray(e.children)?e.children.flat():[]).filter(o=>o!=null).map(o=>t(o)),itemWidth:e.itemWidth,gap:e.gap})}),q=Object.values(D).flat().filter(e=>e?.name&&e?.component);
