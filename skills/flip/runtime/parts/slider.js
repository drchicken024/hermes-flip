var T=Object.defineProperty;var U=Object.getOwnPropertyDescriptor;var Y=Object.getOwnPropertyNames;var ee=Object.prototype.hasOwnProperty;var te=(t,i)=>{for(var l in i)T(t,l,{get:i[l],enumerable:!0})},ae=(t,i,l,m)=>{if(i&&typeof i=="object"||typeof i=="function")for(let s of Y(i))!ee.call(t,s)&&s!==l&&T(t,s,{get:()=>i[s],enumerable:!(m=U(i,s))||m.enumerable});return t};var re=t=>ae(T({},"__esModule",{value:!0}),t);var se={};te(se,{components:()=>D});module.exports=re(se);var B=require("intelligent-ui-library-field-styles"),F=require("intelligent-ui-library-controls"),M=require("intelligent-ui-library-text"),me=require("intelligent-ui-library-schemas"),ue=require("intelligent-ui-library-markdownblocks"),pe=require("intelligent-ui-library-math"),ge=require("intelligent-ui-library-flow-styles"),be=require("intelligent-ui-library-link-styles"),ce=require("intelligent-ui-library-button-styles"),he=require("react-components-button-styles"),fe=require("react-components-categoryfallbacks"),xe=require("ours-spellings"),ve=require("lucide-react-icon"),ke=require("react-dom-react-dom-production"),r=require("react-components-goober-modern"),d=require("intelligent-ui-library-tokens"),we=require("react-components-styletag"),a=require("lang-core-validation-cdnbbpkk"),$=require("ours-helpers"),q={};(0,$.b)(q,{Slider:()=>oe});var j="var(--_openui-intelligent-slider-thumb-size, 18px)",b={root:"openui-intelligent-slider",head:"openui-intelligent-slider-head",label:"openui-intelligent-slider-label",output:"openui-intelligent-slider-output",range:"openui-intelligent-slider-range",marks:"openui-intelligent-slider-marks",mark:"openui-intelligent-slider-mark"},c={root:r.a`
    font-variation-settings: normal;
    --_openui-intelligent-slider-thumb-size: 18px;
    display: flex;
    flex-direction: column;
    min-width: 0;
  `,head:r.a`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 13px;
    line-height: 1.4;
  `,label:r.a`
    color: ${d.a.ink};
    overflow-wrap: anywhere;
  `,output:r.a`
    color: ${d.a.ink};
    font-size: 12px;
    font-weight: 560;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  `,range:r.a`
    box-sizing: border-box;
    appearance: none;
    -webkit-appearance: none;
    display: block;
    width: 100%;
    min-width: 0;
    height: 40px;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
    &::-webkit-slider-runnable-track {
      height: 24px;
      border: 3px solid transparent;
      border-radius: 999px;
      background: ${d.a.rangeTrack};
    }
    &::-webkit-slider-thumb {
      appearance: none;
      -webkit-appearance: none;
      width: ${j};
      height: ${j};
      margin: 0;
      border: 0;
      border-radius: 50%;
      background: ${d.a.rangeThumb};
    }
    &::-moz-range-track {
      height: 24px;
      border-radius: 999px;
      background: ${d.a.rangeTrack};
    }
    &::-moz-range-thumb {
      width: ${j};
      height: ${j};
      border: 0;
      border-radius: 50%;
      background: ${d.a.rangeThumb};
    }
    &::-moz-range-progress {
      background: transparent;
    }
    &:focus-visible {
      outline: 2px solid ${d.a.focus};
      outline-offset: 2px;
      border-radius: 12px;
    }
  `,marks:r.a`
    position: relative;
    height: 18px;
    margin-top: -2px;
    color: ${d.a.muted};
    font-size: 11px;
    line-height: 18px;
    &[data-crowded] {
      display: grid;
      height: auto;
      min-height: 18px;
    }
    &[data-crowded] > * {
      position: relative;
      grid-area: 1 / 1;
      justify-self: start;
      min-width: min-content;
      white-space: normal;
      text-align: center;
    }
    &[data-crowded] > [data-edge="start"] {
      text-align: start;
    }
    &[data-crowded] > [data-edge="end"] {
      text-align: end;
    }
  `,mark:r.a`
    position: absolute;
    top: 0;
    transform: translateX(-50%);
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    &[data-edge="start"] {
      transform: translateX(-9px);
    }
    &[data-edge="end"] {
      transform: translateX(calc(-100% + 9px));
    }
    /* Right to left the track runs the other way, so each label centres and hangs mirrored. */
    &:dir(rtl) {
      transform: translateX(50%);
    }
    &:dir(rtl)[data-edge="start"] {
      transform: translateX(9px);
    }
    &:dir(rtl)[data-edge="end"] {
      transform: translateX(calc(100% - 9px));
    }
  `},S=(0,$.c)((0,a.a)(),1),h=(0,$.c)((0,a.l)(),1);function ie({value:t,onChange:i,min:l,max:m,step:s,label:C,unit:I,marks:G}){let o=Number.isFinite(l)?l:0,f=Number.isFinite(m)&&m>o?m:o+100,H=s&&s>0?s:1,W=Number.isFinite(t)?Math.min(f,Math.max(o,t)):o,N=I??"",J=/^[A-Z]{0,3}[$€£¥₹]/.test(N),E=Number.isFinite(t)?t:W,L=J?`${N}${(0,M.c)(E)}`:`${(0,M.c)(E)}${/^[a-z]{2}/i.test(N)?" ":""}${N}`,x=(G??[]).filter(e=>e&&Number.isFinite(e.value)&&e.value>=o&&e.value<=f),K=x.map(e=>e.value).sort((e,u)=>e-u),O=e=>K.indexOf(e.value),R=(0,S.useId)(),A=(0,S.useRef)(null),[X,P]=(0,S.useState)(!1);return(0,S.useEffect)(()=>{let e=A.current;if(!e||x.length<2)return;let u,v=()=>{if(!e.getClientRects().length||(u??=document.createElement("canvas").getContext("2d"),!u))return;let z=getComputedStyle(e).direction==="rtl",k=[...e.children],w=getComputedStyle(k[0]);u.font=`${w.fontStyle} ${w.fontWeight} ${w.fontSize} ${w.fontFamily}`;let g=k.map(n=>{let p=z?n.offsetLeft+n.offsetWidth:n.offsetLeft,_=u.measureText(n.textContent??"").width,Q=n.dataset.edge==="start"!==z,Z=n.dataset.edge?Q?p-9:p+9-_:p-_/2;return{left:Z,right:Z+_}}).sort((n,p)=>n.left-p.left),V=g.some((n,p)=>p>0&&n.left<g[p-1].right+6);P(n=>n===V?n:V)};v();let y=typeof ResizeObserver>"u"?null:new ResizeObserver(v);return y?.observe(e),()=>y?.disconnect()},[x.map(e=>`${e.value}:${e.label}`).join("|"),o,f]),(0,h.jsxs)("div",{className:(0,r.c)(c.root,b.root),children:[(C||I)&&(0,h.jsxs)("div",{className:(0,r.c)(c.head,b.head),children:[(0,h.jsx)("label",{htmlFor:R,className:(0,r.c)(B.b.label,c.label,b.label),children:C}),(0,h.jsx)("output",{htmlFor:R,className:(0,r.c)(c.output,b.output),children:L})]}),(0,h.jsx)("input",{id:R,className:(0,r.c)(c.range,b.range),type:"range",min:o,max:f,step:H,value:W,"aria-label":C?void 0:"Value","aria-valuetext":L,onChange:e=>i(Number(e.target.value))}),x.length>0&&(0,h.jsx)("div",{ref:A,className:(0,r.c)(c.marks,b.marks),"data-crowded":X||void 0,"aria-hidden":!0,children:x.map((e,u)=>{let v=(e.value-o)/(f-o),y=v<=.02?"start":v>=.98?"end":void 0,z=O(e)%2,k=Math.min(...x.filter(g=>g!==e&&O(g)%2===z).map(g=>Math.abs(g.value-e.value)/(f-o))),w=y?`${k/2} + var(--_openui-intelligent-slider-thumb-size, 18px) / 2 - 3px`:`${k} - 6px`;return(0,h.jsx)("span",{className:(0,r.c)(c.mark,b.mark),"data-edge":y,style:{insetInlineStart:`calc(var(--_openui-intelligent-slider-thumb-size, 18px) / 2 + (100% - var(--_openui-intelligent-slider-thumb-size, 18px)) * ${v})`,gridRow:X?z+1:void 0,maxWidth:X&&Number.isFinite(k)?`calc((100% - var(--_openui-intelligent-slider-thumb-size, 18px)) * ${w})`:void 0},children:e.label},u)})})]})}var ne=a.b.object({value:(0,a.u)(a.b.number().optional()),min:a.b.number(),max:a.b.number(),step:a.b.number().optional(),label:a.b.string().optional(),unit:a.b.string().optional(),marks:a.b.array(a.b.object({value:a.b.number(),label:a.b.string()})).optional()}),le=(0,$.c)((0,a.l)(),1),oe=(0,a.m)({name:"Slider",props:ne,description:'Shows label and value; unit like "%" or "$" formats the value.',component:function({props:t,statementId:i}){let l=(0,F.b)((0,F.i)(t.label,i,"Slider"),t.value??t.min);return(0,le.jsx)(ie,{value:typeof l.value=="number"?l.value:Number(l.value),onChange:m=>l.setValue(m),min:t.min,max:t.max,step:t.step,label:t.label,unit:t.unit,marks:t.marks})}}),D=Object.values(q).flat().filter(t=>t?.name&&t?.component);
