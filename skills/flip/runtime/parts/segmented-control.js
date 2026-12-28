var w=Object.defineProperty;var V=Object.getOwnPropertyDescriptor;var A=Object.getOwnPropertyNames;var F=Object.prototype.hasOwnProperty;var G=(t,o)=>{for(var i in o)w(t,i,{get:o[i],enumerable:!0})},H=(t,o,i,r)=>{if(o&&typeof o=="object"||typeof o=="function")for(let l of A(o))!F.call(t,l)&&l!==i&&w(t,l,{get:()=>o[l],enumerable:!(r=V(o,l))||r.enumerable});return t};var J=t=>H(w({},"__esModule",{value:!0}),t);var X={};G(X,{components:()=>N});module.exports=J(X);var D=require("intelligent-ui-library-radiokeys"),O=require("intelligent-ui-library-usethememode"),Z=require("intelligent-ui-library-themeprovider"),s=require("intelligent-ui-library-controls"),ee=require("intelligent-ui-library-schemas"),te=require("intelligent-ui-library-markdownblocks"),oe=require("intelligent-ui-library-math"),ne=require("intelligent-ui-library-flow-styles"),re=require("intelligent-ui-library-link-styles"),I=require("intelligent-ui-library-button-styles"),ie=require("react-components-button-styles"),le=require("react-components-categoryfallbacks"),ae=require("ours-spellings"),se=require("lucide-react-icon"),ce=require("react-components-swatches"),ue=require("react-dom-react-dom-production"),a=require("react-components-goober-modern"),c=require("intelligent-ui-library-tokens"),pe=require("react-components-styletag"),n=require("lang-core-validation-cdnbbpkk"),g=require("ours-helpers"),B={};(0,g.b)(B,{SegmentedControl:()=>U});var R=`var(--_openui-intelligent-segment-fill, ${c.a.canvas})`,m={root:"openui-intelligent-segmented-control",block:"openui-intelligent-segmented-control--block",option:"openui-intelligent-segmented-control-option",moreStart:"openui-intelligent-segmented-control--more-start",moreEnd:"openui-intelligent-segmented-control--more-end",moreBoth:"openui-intelligent-segmented-control--more-both"},$="transparent, #000 28px",d={root:a.a`
    box-sizing: border-box;
    font-variation-settings: normal;
    display: inline-flex;
    align-self: flex-start;
    gap: 2px;
    max-width: 100%;
    padding: 3px;
    overflow-x: auto;
    border-radius: 999px;
    background: ${c.a.surface};
    scrollbar-width: none;
    .openui-intelligent-col--center > &,
    .openui-intelligent-flashcard-face > & {
      align-self: center;
    }
    .openui-intelligent-col--end > & {
      align-self: flex-end;
    }
  `,moreStart:a.a`
    mask-image: linear-gradient(to right, ${$});
  `,moreEnd:a.a`
    mask-image: linear-gradient(to left, ${$});
  `,moreBoth:a.a`
    mask-image: linear-gradient(to right, ${$}, #000 calc(100% - 28px), transparent);
  `,block:a.a`
    display: flex;
    width: 100%;
    align-self: stretch;
  `,option:a.a`
    nullbox-sizing: border-box;
    &.openui-button {
      color: ${c.a.muted};
      --openui-highlight: transparent;
    }
    &.openui-button:hover {
      color: ${c.a.ink};
    }
    &.openui-button[aria-checked="true"] {
      color: ${c.a.ink};
      --openui-highlight: ${R};
    }
    &.openui-button.openui-intelligent-button {
      flex: 1 0 auto;
      align-self: stretch;
      min-height: 0;
      padding: 6px 14px;
      border-width: 0;
      font-size: 13px;
      line-height: 1.4;
      font-weight: 400;
      transition:
        background-color 0.2s,
        color 0.2s;
      @media (max-width: 640px) {
        padding: 6px 11px;
      }
    }
    /* The track clips anything outside it, so the ring is drawn inside the option. */
    &.openui-button.openui-intelligent-button:focus-visible {
      outline-offset: -2px;
    }
    &.openui-button.openui-intelligent-button[aria-checked="true"] {
      background-color: ${R};
      font-weight: 560;
      box-shadow:
        ${c.a.shadowSm},
        0 0 0 1px ${c.a.border};
    }
  `},h=(0,g.c)((0,n.a)(),1),W=(0,g.c)((0,n.l)(),1);function C(t){let o=t.querySelector('[aria-checked="true"]');if(!o)return;let i=t.getBoundingClientRect(),r=o.getBoundingClientRect();r.left<i.left?t.scrollLeft+=r.left-i.left-32:r.right>i.right&&(t.scrollLeft+=r.right-i.right+32)}function M({options:t,value:o,onChange:i,block:r,label:l}){let _=(0,O.a)()==="dark"?{"--_openui-intelligent-segment-fill":c.a.surfaceStrong}:void 0,f=(0,h.useRef)(null),[b,q]=(0,h.useState)({start:!1,end:!1}),S=(0,h.useRef)(0);(0,h.useEffect)(()=>{let e=f.current;if(!e)return;let u=()=>Date.now()-S.current<1e3,x=()=>S.current=Date.now(),E=e.clientWidth,v=()=>{u()&&x();let p=e.scrollWidth-e.clientWidth,y=getComputedStyle(e).direction==="rtl"?e.scrollLeft+p:e.scrollLeft,L=y>1,z=y<p-1;q(k=>k.start===L&&k.end===z?k:{start:L,end:z})},T=()=>{e.clientWidth!==E&&!u()&&C(e),E=e.clientWidth,v()};u()||C(e),v(),e.addEventListener("scroll",v,{passive:!0});for(let p of["wheel","touchstart","touchmove"])e.addEventListener(p,x,{passive:!0});let j=typeof ResizeObserver>"u"?null:new ResizeObserver(T);return j?.observe(e),()=>{e.removeEventListener("scroll",v);for(let p of["wheel","touchstart","touchmove"])e.removeEventListener(p,x);j?.disconnect()}},[t.map(e=>e.label).join(`
`)]),(0,h.useEffect)(()=>{f.current&&C(f.current)},[o]);let K=t.some(e=>e.value===o);return(0,W.jsx)("div",{ref:f,className:(0,a.c)(d.root,m.root,r&&[d.block,m.block],b.start&&b.end?[d.moreBoth,m.moreBoth]:b.start?[d.moreStart,m.moreStart]:b.end&&[d.moreEnd,m.moreEnd]),style:_,role:"radiogroup","aria-label":l?.trim()||t.map(e=>e.label).join(", "),onKeyDown:D.a,children:t.map((e,u)=>(0,W.jsx)(I.a,{variant:"ghost",size:"sm",role:"radio","aria-checked":e.value===o,tabIndex:e.value===o||!K&&u===0?0:-1,className:(0,a.c)(d.option,m.option),onClick:()=>i(e.value),children:e.label},`${e.value}-${u}`))})}var P=n.b.object({value:(0,n.u)(n.b.string()),options:s.j,block:n.b.boolean().optional(),onChange:(0,n.f)().optional(),label:n.b.string().optional()}),Q=(0,g.c)((0,n.l)(),1),U=(0,n.m)({name:"SegmentedControl",props:P,description:"2 to 4 short choices. onChange runs after selection. label names the group for screen readers.",component:function({props:t,statementId:o}){let i=(0,s.g)(),r=(0,s.b)((0,s.i)(void 0,o,"Choice"),t.value);return(0,Q.jsx)(M,{options:(0,s.k)(t.options),value:r.value==null?"":String(r.value),label:t.label,onChange:l=>{r.value!==l&&(r.setValue(l),i(l,t.onChange,!1))},block:t.block})}}),N=Object.values(B).flat().filter(t=>t?.name&&t?.component);
