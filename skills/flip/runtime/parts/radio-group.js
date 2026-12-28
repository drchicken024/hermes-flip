var me=Object.defineProperty;var rr=Object.getOwnPropertyDescriptor;var or=Object.getOwnPropertyNames;var tr=Object.prototype.hasOwnProperty;var ir=(e,o)=>{for(var r in o)me(e,r,{get:o[r],enumerable:!0})},nr=(e,o,r,i)=>{if(o&&typeof o=="object"||typeof o=="function")for(let n of or(o))!tr.call(e,n)&&n!==r&&me(e,n,{get:()=>o[n],enumerable:!(i=rr(o,n))||i.enumerable});return e};var ar=e=>nr(me({},"__esModule",{value:!0}),e);var Jr={};ir(Jr,{components:()=>Xe});module.exports=ar(Jr);var Ue=require("intelligent-ui-library-radiokeys"),_e=require("react-use-is-hydrated-index"),le=require("react-collection-index"),ce=require("react-id-index"),se=require("utils-use-sync-after-form-reset"),pe=require("intelligent-ui-library-field"),fe=require("intelligent-ui-library-field-styles"),s=require("utils-dom"),te=require("react-primitive-index"),V=require("intelligent-ui-library-controls"),ie=require("react-slot-index"),He=require("intelligent-ui-library-schemas"),Ze=require("intelligent-ui-library-markdownblocks"),Yr=require("intelligent-ui-library-math"),eo=require("intelligent-ui-library-flow-styles"),ro=require("intelligent-ui-library-link-styles"),oo=require("intelligent-ui-library-button-styles"),to=require("react-components-button-styles"),io=require("react-components-categoryfallbacks"),no=require("ours-spellings"),ao=require("lucide-react-icon"),Qe=require("react-dom-react-dom-production"),t=require("react-components-goober-modern"),x=require("intelligent-ui-library-tokens"),lo=require("react-components-styletag"),v=require("lang-core-validation-cdnbbpkk"),R=require("ours-helpers"),Ce={};(0,R.b)(Ce,{RadioGroup:()=>Xr});var H={root:"openui-intelligent-radio-group",pills:"openui-intelligent-radio-group--pills",legend:"openui-intelligent-radio-group-legend",track:"openui-intelligent-radio-group-track",option:"openui-intelligent-radio-group-option",input:"openui-intelligent-radio-group-input",text:"openui-intelligent-radio-group-text",description:"openui-intelligent-radio-group-description"},X={root:t.a`
    font-variation-settings: normal;
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
    /* A long unbroken word or URL wraps inside its option instead of spilling past it. */
    overflow-wrap: anywhere;

    & .openui-radio-group {
      gap: 2px;
      border: 0;
    }
    & .openui-radio-item-container {
      align-items: center;
      gap: 9px;
      min-height: 28px;
      padding: 0;
      /* react-components clips here, which cut the focus ring. */
      overflow: visible;
    }
    & .openui-radio-item {
      width: 17px;
      height: 17px;
      margin: 0;
      --_openui-radio-item-stroke: ${x.a.muted};
      --_openui-radio-item-fill: transparent;
      --_openui-radio-item-hover-inner: ${x.a.hover};
    }
    /* Hover is react-components' own: the inner dot fills. */
    & .openui-radio-item:not(:hover) {
      --_openui-radio-item-inner: transparent;
    }
    & .openui-radio-item:focus-visible {
      outline: 2px solid ${x.a.focus};
      outline-offset: 2px;
    }
    & .openui-radio-item[data-state="checked"] {
      --_openui-radio-item-stroke: ${x.a.ink};
      --_openui-radio-item-fill: transparent;
      --_openui-radio-item-inner: ${x.a.ink};
      --_openui-radio-item-hover-inner: ${x.a.ink};
    }
    & .openui-radio-item-label {
      font: inherit;
      letter-spacing: inherit;
      line-height: 22px;
      color: ${x.a.ink};
    }
    /* An option with a description is two lines: the radio sits beside its name, not centred on
       both, and the description (a <p>) drops the browser's margins and matches the cards' size. */
    & .openui-radio-item-container:has(.openui-radio-item-description) {
      align-items: flex-start;
      & .openui-radio-item {
        margin-top: 2.5px;
      }
    }
    & .openui-radio-item-description {
      margin: 0;
      color: ${x.a.muted};
      font-size: 14px;
      line-height: 21px;
    }

    & .openui-option-cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr));
      gap: ${x.a.controlGap};
    }
    & .openui-option-cards-row {
      display: contents;
    }
    & .openui-option-cards-item[data-span] {
      grid-column: auto;
    }
    & .openui-option-cards-card {
      box-sizing: border-box;
      padding: 14px 16px;
    }
    & .openui-option-cards-card:not(:hover) {
      border-color: ${x.a.border};
    }
    & .openui-option-cards-card:focus-visible {
      outline: 2px solid ${x.a.focus};
      outline-offset: 2px;
    }
    & .openui-option-cards-card[aria-checked="true"] {
      border-color: ${x.a.ink};
      background-color: ${x.a.pressed};
      box-shadow: inset 0 0 0 1px ${x.a.ink};
    }
    /* react-components sets break-word on the card text and lets it grow to its widest line. */
    & .openui-option-cards-text {
      flex: 1 1 0%;
      min-width: 0;
    }
    & .openui-option-cards-title,
    & .openui-option-cards-subtitle {
      overflow-wrap: anywhere;
    }
    & .openui-option-cards-title {
      color: ${x.a.ink};
      font-size: 15px;
      line-height: 22px;
      font-weight: 560;
    }
    & .openui-option-cards-subtitle {
      color: ${x.a.muted};
      font-size: 14px;
      line-height: 21px;
    }
  `,legend:t.a`
    padding: 0;
    margin-bottom: 10px;
  `,track:t.a`
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: ${x.a.controlGap};
  `,option:t.a`
    box-sizing: border-box;
    position: relative;
    display: flex;
    align-items: center;
    min-height: 42px;
    max-width: 100%;
    padding: 9px 16px;
    border: 1px solid ${x.a.border};
    border-radius: 999px;
    background: transparent;
    color: ${x.a.ink};
    font-size: 15px;
    line-height: 22px;
    cursor: pointer;
    transition:
      background 0.15s,
      border-color 0.15s;
    &:hover {
      background: ${x.a.hover};
    }
    &[data-selected] {
      border-color: ${x.a.ink};
      background: ${x.a.ink};
      color: ${x.a.onInk};
    }
    &[data-selected] .openui-intelligent-radio-group-description {
      color: color-mix(in srgb, currentColor 72%, transparent);
    }
    &:has(:focus-visible) {
      outline: 2px solid ${x.a.focus};
      outline-offset: 2px;
    }
  `,input:t.a`
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
  `,text:t.a`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  `,description:t.a`
    color: ${x.a.muted};
    font-size: 14px;
    line-height: 21px;
  `},so=(0,R.c)((0,v.a)(),1);function lr(e,o){if(e<=0)return[];if(e===1)return[1];if(o===2){let i=Math.floor(e/2),n=e%2,a=Array(i).fill(2);return n&&a.push(1),a}if(e%3===0)return Array(e/3).fill(3);if(e%3===2){let i=Math.floor(e/3),n=Array(i).fill(3);return n.splice(Math.ceil(n.length/2),0,2),n}let r=Math.floor((e-4)/3);return[...Array(r).fill(3),2,2]}var sr=(0,R.c)((0,v.a)(),1),ur=(0,R.c)((0,v.a)(),1),dr=(0,ur.createContext)(void 0),cr=(0,R.c)((0,v.l)(),1),pr=t.a`
  text-align: inherit;
`;function je({content:e,typography:o,className:r}){let i=o??(0,sr.useContext)(dr);return e?(0,cr.jsx)("span",{className:(0,t.c)(pr,"openui-inline-markdown-renderer",i&&`openui-inline-markdown-renderer--typography-${i}`,r),children:(0,Ze.d)(String(e))}):null}var P={root:"openui-option-cards",grid:"openui-option-cards-grid",row:"openui-option-cards-row",item:"openui-option-cards-item",card:"openui-option-cards-card",content:"openui-option-cards-content",top:"openui-option-cards-top",text:"openui-option-cards-text",title:"openui-option-cards-title",subtitle:"openui-option-cards-subtitle",topContentVariant:{icon:"openui-option-cards-top--top-content-variant-icon",image:"openui-option-cards-top--top-content-variant-image"}},fr={root:t.a`
    width: 100%;
    container-type: inline-size;
  `,grid:t.a`
    display: flex;
    flex-direction: column;
    gap: var(--openui-space-m, 12px);
    width: 100%;
    @container (max-width:768px) {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
    }
    @container (max-width:480px) {
      grid-template-columns: 1fr;
    }
  `,row:t.a`
    display: grid;
    gap: var(--openui-space-m, 12px);
    width: 100%;
    align-items: stretch;
    &[data-columns="1"] {
      grid-template-columns: 1fr;
    }
    &[data-columns="2"] {
      grid-template-columns: repeat(2, 1fr);
    }
    &[data-columns="3"] {
      grid-template-columns: repeat(3, 1fr);
    }
    @container (max-width:768px) {
      display: contents;
    }
  `,item:t.a`
    width: 100%;
    min-width: 0;
    @container (max-width:768px) {
      &[data-span="full"] {
        grid-column: 1 / -1;
      }
    }
  `,card:t.a`
    --_openui-option-cards-checked-border: initial;
    --_openui-option-cards-text-color: initial;
    --_openui-option-cards-background: initial;
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    padding: var(--openui-space-s-m, 10px);
    border: 1px solid var(--openui-border-interactive, oklch(0.097 0 0 / 0.12));
    border-radius: var(--openui-radius-2xl, 14px);
    background-color: var(--_openui-option-cards-background, transparent);
    cursor: pointer;
    text-align: start;
    transition:
      opacity 0.16s ease-out,
      border-color 0.16s ease-out,
      background-color 0.16s ease-out;

    &:hover {
      border-color: var(
        --_openui-option-cards-checked-border,
        var(--openui-border-interactive-emphasis, oklch(0.097 0 0 / 0.3))
      );
    }
    &:focus-visible {
      outline: 2px solid var(--openui-border-accent, oklch(0.546 0.215 262.881 / 0.08));
      outline-offset: 2px;
    }
    &[aria-checked="true"] {
      --_openui-option-cards-background: var(--openui-sunk, oklch(0.097 0 0 / 0.04));
      border-color: var(--openui-border-interactive-selected, oklch(0.097 0 0 / 1));
      --_openui-option-cards-checked-border: var(
        --openui-border-interactive-selected,
        oklch(0.097 0 0 / 1)
      );
    }
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      border-color: var(
        --_openui-option-cards-checked-border,
        var(--openui-border-interactive, oklch(0.097 0 0 / 0.12))
      );
      --_openui-option-cards-text-color: var(
        --openui-text-neutral-tertiary,
        oklch(0.097 0 0 / 0.2)
      );
    }
  `,topContentVariant:{icon:t.a`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2rem;
      height: 2rem;
      border-radius: var(--openui-radius-s, 6px);
      background: var(--openui-sunk, oklch(0.097 0 0 / 0.04));
      color: var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1));
    `,image:t.a`
      width: 4.5rem;
      height: 4.5rem;
      border-radius: var(--openui-radius-m, 8px);
      overflow: hidden;
      :where(&) {
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }
    `},content:t.a`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--openui-space-m, 12px);
    width: 100%;
  `,top:t.a`
    align-self: flex-start;
    flex-shrink: 0;
  `,text:t.a`
    display: flex;
    flex-direction: column;
    gap: var(--openui-space-3xs, 2px);
    min-width: 0;
  `,title:t.a`
    color: var(
      --_openui-option-cards-text-color,
      var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1))
    );
    word-wrap: break-word;
    overflow-wrap: break-word;
    font: var(--openui-text-body-default-heavy, 560 16px/1.5 "Inter", sans-serif);
    letter-spacing: var(--openui-text-body-default-heavy-letter-spacing, -0.01em);
    font-variation-settings: var(--openui-font-variation-medium, "wght" 560);
  `,subtitle:t.a`
    color: var(
      --_openui-option-cards-text-color,
      var(--openui-text-neutral-secondary, oklch(0.097 0 0 / 0.6))
    );
    word-wrap: break-word;
    overflow-wrap: break-word;
    font: var(--openui-text-body-sm, 400 14px/1.5 "Inter", sans-serif);
    letter-spacing: var(--openui-text-body-sm-letter-spacing, -0.01em);
    font-variation-settings: var(--openui-font-variation-regular, "wght" 440);
  `},mr=(0,R.c)((0,v.a)(),1),S=(0,R.c)((0,v.l)(),1),Ie=(0,mr.forwardRef)((e,o)=>{let r=fr,{items:i,selected:n=[],type:a="single",disabled:u=!1,onToggle:f,className:g,...k}=e,c=(i??[]).filter(l=>!!l?.value),p=lr(c.length,3),b=0;return(0,S.jsx)("div",{ref:o,className:(0,t.c)(r.root,P.root,g),role:a==="single"?"radiogroup":"group",...k,children:(0,S.jsx)("div",{className:(0,t.c)(P.grid,r.grid),children:p.map((l,h)=>{let _=c.slice(b,b+l);return b+=l,(0,S.jsx)("div",{className:(0,t.c)(P.row,r.row),"data-columns":l,children:_.map((w,m)=>{let j=n.includes(w.value),$=u||w.disabled===!0,C=w.topContent!=null,G=w.topContentVariant??"icon";return(0,S.jsx)("div",{className:(0,t.c)(P.item,r.item),"data-span":c.length%2===1&&h===p.length-1&&m===_.length-1?"full":void 0,children:(0,S.jsx)("button",{type:"button",role:a==="single"?"radio":"checkbox","aria-checked":j,disabled:$,className:(0,t.c)(P.card,r.card),onClick:()=>f?.(w.value),children:(0,S.jsxs)("div",{className:(0,t.c)(P.content,r.content),children:[C?(0,S.jsx)("div",{className:(0,t.c)(P.top,r.top,P.topContentVariant[G],r.topContentVariant[G]),children:w.topContent}):null,(0,S.jsxs)("div",{className:(0,t.c)(P.text,r.text),children:[(0,S.jsx)("div",{className:(0,t.c)(P.title,r.title),children:(0,S.jsx)(je,{content:w.title})}),w.subtitle?(0,S.jsx)("div",{className:(0,t.c)(P.subtitle,r.subtitle),children:(0,S.jsx)(je,{content:w.subtitle})}):null]})]})})},w.value)})},`option-cards-row-${h}`)})})})});Ie.displayName="OptionCards";var Fe={root:"openui-radio-group",variant:{clear:"openui-radio-group--variant-clear",card:"openui-radio-group--variant-card",sunk:"openui-radio-group--variant-sunk"}},vr={root:t.a`
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: var(--openui-space-xs, 6px);
    border: 1px solid;
    border-radius: var(--openui-radius-xl, 12px);
  `,variant:{clear:t.a`
      border-color: transparent;
      background-color: transparent;
      padding: var(--openui-space-000, 0px);
    `,card:t.a`
      border-color: var(--openui-border-default, oklch(0.097 0 0 / 0.06));
      padding: var(--openui-space-m, 12px);
    `,sunk:t.a`
      border-color: var(--openui-border-default, oklch(0.097 0 0 / 0.06));
      background-color: var(--openui-sunk, oklch(0.097 0 0 / 0.04));
      padding: var(--openui-space-m, 12px);
    `}},hr=(0,R.c)((0,v.a)(),1),br=(0,R.c)((0,v.l)(),1),Z=(0,R.c)((0,v.a)(),1),y=(0,R.c)((0,v.a)(),1),gr=(0,R.c)((0,Qe.a)(),1),J=(0,R.c)((0,v.l)(),1),xr=Object.defineProperty,B=(e,o)=>xr(e,"name",{value:o,configurable:!0}),ve="rovingFocusGroup.onEntryFocus",kr={bubbles:!1,cancelable:!0},ue="RovingFocusGroup",[he,wr,yr]=(0,le.a)(ue),[Rr,Ne]=(0,s.a)(ue,[yr]),$e={Vertical:"vertical",Horizontal:"horizontal"},_r={LTR:"ltr",RTL:"rtl"},[Cr,jr]=Rr(ue),Ir=y.forwardRef(B(function(e,o){return(0,J.jsx)(he.Provider,{scope:e.__scopeRovingFocusGroup,children:(0,J.jsx)(he.Slot,{scope:e.__scopeRovingFocusGroup,children:(0,J.jsx)(Fr,{...e,ref:o})})})},"RovingFocusGroup")),Fr=y.forwardRef(B(function(e,o){let{__scopeRovingFocusGroup:r,orientation:i,loop:n=!1,dir:a,currentTabStopId:u,defaultCurrentTabStopId:f,onCurrentTabStopIdChange:g,onEntryFocus:k,preventScrollOnEntryFocus:c=!1,...p}=e,b=y.useRef(null),l=(0,ie.a)(o,b),h=(0,le.b)(a),[_,w]=(0,s.x)({prop:u,defaultProp:f??null,onChange:g,caller:ue}),[m,j]=y.useState(!1),$=(0,s.t)(k),C=wr(r),G=y.useRef(!1),I=y.useRef(!1),[q,U]=y.useState(0),E=y.useRef(null),L=y.useRef(new Set),W=y.useRef(0),Y=y.useRef(n);(0,s.s)(()=>{Y.current=n},[n]);let ne=y.useCallback(()=>{for(let d of L.current)clearTimeout(d);L.current.clear()},[]);y.useEffect(()=>ne,[ne]);let Je=y.useCallback((d,F)=>{let ee=W.current,ae=null;if(F==="prev"||F==="next"){let A=be(C());ae=de(A,F,d,Y.current)??(F==="prev"?[...A].reverse():A)}let re=setTimeout(()=>{L.current.delete(re);let A=be(C()),Q=[];switch(F){case"first":{Q=A;break}case"last":{Q=[...A].reverse();break}case"prev":case"next":{let oe=W.current!==ee?(0,s.f)(b.current??d):null,M=(oe?de(A,F,oe,Y.current):null)??de(A,F,d,Y.current);if(M!==null)Q=M;else{let Ye=new Set(A);Q=(ae??[]).filter(er=>Ye.has(er))}break}default:}ge(Q,!1,oe=>(E.current={target:oe,intent:F},()=>{E.current=null}))&&(W.current+=1)});L.current.add(re)},[C]),We=y.useCallback(d=>{let F=E.current;if(F&&F.target===d)return E.current=null,F.intent},[]);return y.useEffect(()=>{let d=b.current;if(d)return d.addEventListener(ve,$),()=>d.removeEventListener(ve,$)},[$]),y.useEffect(()=>{let d=b.current;if(d){let F=(0,s.d)(d),ee=B(()=>{(0,s.f)(d)!==d&&(I.current=!1)},"handleWindowFocus");return F.addEventListener("focus",ee),()=>F.removeEventListener("focus",ee)}},[]),(0,J.jsx)(Cr,{scope:r,orientation:i,dir:h,loop:n,currentTabStopId:_,onItemFocus:y.useCallback(d=>w(d),[w]),onItemShiftTab:y.useCallback(()=>{ne(),gr.flushSync(()=>j(!0))},[ne]),onFocusableItemAdd:y.useCallback(()=>U(d=>d+1),[]),onFocusableItemRemove:y.useCallback(()=>U(d=>d-1),[]),scheduleFocusMove:Je,consumeFocusIntent:We,children:(0,J.jsx)(te.a.div,{tabIndex:m||q===0?-1:0,"data-orientation":i,...p,ref:l,style:{outline:"none",...e.style},onMouseDownCapture:(0,s.c)(e.onMouseDownCapture,()=>{G.current=!0}),onMouseDown:(0,s.c)(e.onMouseDown,d=>{d.defaultPrevented?G.current=!1:d.button===0&&ne()},{checkForDefaultPrevented:!1}),onFocus:(0,s.c)(e.onFocus,d=>{let F=!G.current,ee=I.current&&d.relatedTarget===null;if(d.target===d.currentTarget&&F&&!m&&!ee){let ae=new CustomEvent(ve,kr);if(d.currentTarget.dispatchEvent(ae),!ae.defaultPrevented){let re=C().filter(M=>M.focusable),A=re.find(M=>M.active),Q=re.find(M=>M.id===_),oe=[A,Q,...re].filter(Boolean).map(M=>M.ref.current);ge(oe,c)}}G.current=!1,I.current=!1}),onBlur:(0,s.c)(e.onBlur,d=>{I.current=d.target===d.currentTarget&&(0,s.f)(d.currentTarget)===d.currentTarget,j(!1)})})})},"RovingFocusGroupImpl")),Nr="RovingFocusGroupItem",$r=y.forwardRef(B(function(e,o){let{__scopeRovingFocusGroup:r,focusable:i=!0,active:n=!1,tabStopId:a,onRovingFocus:u,children:f,...g}=e,k=(0,ce.c)(),c=a||k,p=jr(Nr,r),b=p.currentTabStopId===c,{onFocusableItemAdd:l,onFocusableItemRemove:h,currentTabStopId:_}=p,w=(0,_e.a)();return(0,s.s)(()=>{if(!(!w||!i))return l(),()=>h()},[w,i,l,h]),y.useEffect(()=>{if(!(w||!i))return l(),()=>h()},[w,i,l,h]),(0,J.jsx)(he.ItemSlot,{scope:r,id:c,focusable:i,active:n,children:(0,J.jsx)(te.a.span,{tabIndex:b?0:-1,"data-orientation":p.orientation,...g,ref:o,onMouseDown:(0,s.c)(e.onMouseDown,m=>{i?p.onItemFocus(c):m.preventDefault()}),onFocus:(0,s.c)(e.onFocus,m=>{if(p.onItemFocus(c),m.target===m.currentTarget){let j=p.consumeFocusIntent(m.currentTarget);j!==void 0&&u?.(j)}}),onKeyDown:(0,s.c)(e.onKeyDown,m=>{if(m.key==="Tab"&&m.shiftKey){p.onItemShiftTab();return}if(m.target!==m.currentTarget)return;let j=Se(m,p.orientation,p.dir);if(j!==void 0){if(m.metaKey||m.ctrlKey||m.altKey||m.shiftKey)return;m.preventDefault(),p.scheduleFocusMove(m.currentTarget,j)}}),children:typeof f=="function"?f({isCurrentTabStop:b,hasTabStop:_!=null}):f})})},"RovingFocusGroupItem")),Gr={ArrowLeft:"prev",ArrowUp:"prev",ArrowRight:"next",ArrowDown:"next",PageUp:"first",Home:"first",PageDown:"last",End:"last"};function Ge(e,o){return o!==_r.RTL?e:e==="ArrowLeft"?"ArrowRight":e==="ArrowRight"?"ArrowLeft":e}B(Ge,"getDirectionAwareKey");function Se(e,o,r){let i=Ge(e.key,r);if(!(o===$e.Vertical&&["ArrowLeft","ArrowRight"].includes(i))&&!(o===$e.Horizontal&&["ArrowUp","ArrowDown"].includes(i)))return Gr[i]}B(Se,"getFocusIntent");function be(e){return e.filter(o=>o.focusable).map(o=>o.ref.current).filter(o=>o!==null)}B(be,"getFocusableNodes");function de(e,o,r,i){let n=o==="prev"?[...e].reverse():e,a=n.indexOf(r);return a===-1?null:i?(0,ce.b)(n,a+1):n.slice(a+1)}B(de,"getDirectionalCandidates");function ge(e,o=!1,r){for(let i of e){let n=(0,s.f)(i);if(i===n)return!1;let a=r?.(i);try{i.focus({preventScroll:o})}finally{a?.()}if((0,s.f)(i)!==n)return!0}return!1}B(ge,"focusFirst");var D=(0,R.c)((0,v.a)(),1),xe=(0,R.c)((0,v.l)(),1),T=(0,R.c)((0,v.l)(),1),Sr=Object.defineProperty,z=(e,o)=>Sr(e,"name",{value:o,configurable:!0}),Te="Radio",[Tr,Ee]=(0,s.a)(Te),[Er,ke]=Tr(Te);function Ae(e){let{__scopeRadio:o,checked:r=!1,resetChecked:i,children:n,disabled:a,form:u,name:f,onCheck:g,required:k,value:c="on",internal_do_not_use_render:p}=e,[b]=D.useState(r),[l,h]=D.useState(null),_=(0,se.a)(l),w=a||_,[m,j]=D.useState(null),[$,C]=D.useState(null),G=(0,_e.a)(),I=l?!!u||!!l.closest("form"):!G,q={checked:r,resetChecked:i??b,disabled:w,required:k,name:f,form:u,value:c,control:l,setControl:h,userClick:$,onUserClick:C,isFormControl:I,bubbleInput:m,setBubbleInput:j,onCheck:z(()=>g?.(),"onCheck")};return(0,xe.jsx)(Er,{scope:o,...q,children:Pe(p)?p(q):n})}z(Ae,"RadioProvider");var Ar="RadioTrigger",Pr=D.forwardRef(z(function({__scopeRadio:e,onClick:o,...r},i){let{checked:n,disabled:a,value:u,setControl:f,onCheck:g,onUserClick:k,isFormControl:c,bubbleInput:p}=ke(Ar,e),b=(0,ie.a)(i,f);return(0,xe.jsx)(te.a.button,{type:"button",role:"radio","aria-checked":n,"data-state":De(n),"data-disabled":a?"":void 0,disabled:a,value:u,...r,ref:b,onClick:(0,s.c)(o,l=>{let h=l.isPropagationStopped();n||(k({hasConsumerStoppedPropagation:h}),g()),p&&c&&(h||l.stopPropagation())})})},"RadioTrigger")),Dr="RadioBubbleInput",zr=D.forwardRef(z(function({__scopeRadio:e,onClick:o,...r},i){let{control:n,checked:a,resetChecked:u,required:f,disabled:g,name:k,value:c,form:p,bubbleInput:b,setBubbleInput:l,userClick:h}=ke(Dr,e),_=(0,ie.a)(i,l),w=(0,s.u)(n),m=D.useRef(!1),j=D.useRef(a),$=D.useRef(h),C=D.useRef(null);D.useEffect(()=>{let I=b;if(!I)return;let q=(0,s.d)(I).HTMLInputElement.prototype,U=Object.getOwnPropertyDescriptor(q,"checked").set;if(!U)return;let E=j.current!==a;j.current=a;let L=h!==null&&h!==$.current;if($.current=h,L)C.current=E?null:h,E&&U.call(I,a),I.dispatchEvent(new Event("click",{bubbles:!h.hasConsumerStoppedPropagation}));else if(E){let W=C.current;C.current=null;let Y=a&&W!==null;m.current=!0,U.call(I,a),I.dispatchEvent(new Event("click",{bubbles:!(Y&&W.hasConsumerStoppedPropagation)})),m.current=!1}},[b,a,h]);let G=(0,s.t)(()=>{b&&(b.checked=a)});return(0,se.b)(b,p,G),(0,xe.jsx)(te.a.input,{type:"radio","aria-hidden":!0,defaultChecked:b?u:a,required:f,disabled:g,name:k,value:c,form:p,...r,tabIndex:-1,ref:_,onClick:(0,s.c)(o,I=>{m.current&&I.stopPropagation()}),style:{...r.style,...w,position:"absolute",pointerEvents:"none",opacity:0,margin:0,transform:"translateX(-100%)"}})},"RadioBubbleInput"));function Pe(e){return typeof e=="function"}z(Pe,"isFunction");function De(e){return e?"checked":"unchecked"}z(De,"getState");var we="RadioGroup",[qr,uo]=(0,s.a)(we,[Ne,Ee]),ze=Ne(),ye=Ee(),[Mr,qe]=qr(we),Vr=Z.forwardRef(z(function(e,o){let{__scopeRadioGroup:r,name:i,form:n,defaultValue:a,value:u,required:f=!1,disabled:g=!1,orientation:k,dir:c,loop:p=!0,onValueChange:b,...l}=e,h=ze(r),_=(0,le.b)(c),[w,m]=(0,s.x)({prop:u,defaultProp:a??null,onChange:b,caller:we}),[j]=Z.useState(w),$=u===void 0?a??null:j,[C,G]=Z.useState(null),I=(0,se.a)(C),q=g||I,U=(0,ie.a)(o,G),E=(0,s.t)(()=>m($));return Z.useEffect(()=>{let L=n&&C?(0,s.e)(C).getElementById(n):C?.closest("form");if((0,s.l)(L))return(0,s.m)(L,E)},[C,n,E]),(0,T.jsx)(Mr,{scope:r,name:i,form:n,required:f,disabled:q,value:w,resetValue:$,onValueChange:m,orientation:k,children:(0,T.jsx)(Ir,{asChild:!0,...h,dir:_,loop:p,children:(0,T.jsx)(te.a.div,{role:"radiogroup","aria-required":f,"aria-orientation":k,"data-orientation":k,"aria-disabled":q||void 0,"data-disabled":q?"":void 0,dir:_,...l,ref:U})})})},"RadioGroup")),Lr="RadioGroupItemProvider",Me="RadioGroupItemTrigger";function Ve(e){let{__scopeRadioGroup:o,value:r,disabled:i,children:n,internal_do_not_use_render:a}=e,u=qe(Lr,o),f=ye(o),g=u.disabled||i;return(0,T.jsx)(Ae,{...f,checked:u.value===r,resetChecked:u.resetValue===r,disabled:g,required:u.required,name:u.name,form:u.form,value:r,onCheck:()=>u.onValueChange(r),internal_do_not_use_render:a,children:n})}z(Ve,"RadioGroupItemProvider");var Br=Z.forwardRef(z(function(e,o){let{__scopeRadioGroup:r,...i}=e,n=ze(r),a=ye(r),{orientation:u}=qe(Me,r),{checked:f,disabled:g}=ke(Me,a.__scopeRadio),k=Z.useRef(null),c=(0,ie.a)(o,k);return(0,T.jsx)($r,{asChild:!0,...n,focusable:!g,active:f,onRovingFocus:p=>{switch(p){case"prev":case"next":{k.current?.click();break}case"first":case"last":break;default:}},children:(0,T.jsx)(Pr,{...a,"data-orientation":u,...i,ref:c,onKeyDown:(0,s.c)(i.onKeyDown,p=>{p.key==="Enter"&&p.preventDefault()})})})},"RadioGroupItemTrigger")),Kr=Z.forwardRef(z(function(e,o){let{__scopeRadioGroup:r,value:i,disabled:n,...a}=e;return(0,T.jsx)(Ve,{__scopeRadioGroup:r,value:i,disabled:n,internal_do_not_use_render:({isFormControl:u})=>(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Br,{...a,ref:o,__scopeRadioGroup:r}),u&&(0,T.jsx)(Or,{__scopeRadioGroup:r})]})})},"RadioGroupItem")),Or=Z.forwardRef(z(function(e,o){let{__scopeRadioGroup:r,...i}=e,n=ye(r);return(0,T.jsx)(zr,{...n,...i,ref:o})},"RadioGroupItemBubbleInput")),Le=(0,hr.forwardRef)((e,o)=>{let{children:r,className:i,style:n,variant:a="clear",...u}=e,f=vr;return(0,br.jsx)(Vr,{ref:o,className:(0,t.c)(f.root,Fe.root,f.variant[a],Fe.variant[a],i),style:n,...u,children:r})});Le.displayName="RadioGroup";var Be=`
  font: var(--openui-text-body-default, 400 16px/1.5 "Inter", sans-serif);
  letter-spacing: var(--openui-text-body-default-letter-spacing, -0.01em);
  font-variation-settings: var(--openui-font-variation-regular, "wght" 440);
`,K={root:"openui-radio-item",svg:"openui-radio-item-svg",content:"openui-radio-item-content",label:"openui-radio-item-label",description:"openui-radio-item-description",container:"openui-radio-item-container",path:"openui-radio-item-path",border:"openui-radio-item-border",inner:"openui-radio-item-inner"},Ur={root:t.a`
    box-sizing: border-box;
    flex-shrink: 0;
    border-radius: var(--openui-radius-full, 9999px);
    border: none;
    height: 16px;
    width: 16px;
    cursor: pointer;
    background-color: transparent;
    margin-top: var(--openui-space-2xs, 4px);
    &[data-state] {
      position: relative;
    }
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    --_openui-radio-item-inner: var(--openui-foreground, oklch(0.994 0 89.876 / 1));
    --_openui-radio-item-hover-inner: var(--openui-border-interactive, oklch(0.097 0 0 / 0.12));
    &:hover {
      --_openui-radio-item-inner: var(--_openui-radio-item-hover-inner);
    }
    &[data-state="checked"] {
      --_openui-radio-item-fill: var(
        --openui-interactive-accent-default,
        oklch(0.546 0.215 262.881 / 1)
      );
      --_openui-radio-item-stroke: var(--openui-border-accent, oklch(0.546 0.215 262.881 / 0.08));
      --_openui-radio-item-inner: var(--openui-foreground, oklch(0.994 0 89.876 / 1));
      --_openui-radio-item-hover-inner: var(--openui-foreground, oklch(0.994 0 89.876 / 1));
    }
    &:disabled {
      --_openui-radio-item-inner: var(--openui-foreground, oklch(0.994 0 89.876 / 1));
      --_openui-radio-item-hover-inner: var(--openui-foreground, oklch(0.994 0 89.876 / 1));
    }
  `,svg:t.a`
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  `,content:t.a`
    display: flex;
    flex-direction: column;
    min-width: 0;
  `,label:t.a`
    ${Be}
    flex: 1;
    color: var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1));
    cursor: pointer;
    overflow-wrap: anywhere;
    &:disabled {
      color: var(--openui-text-neutral-tertiary, oklch(0.097 0 0 / 0.2));
      cursor: not-allowed;
    }
  `,description:t.a`
    ${Be}
    color: var(--openui-text-neutral-secondary, oklch(0.097 0 0 / 0.6));
    overflow-wrap: anywhere;
  `,container:t.a`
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
  `,path:t.a`
    fill: var(--_openui-radio-item-fill, var(--openui-foreground, oklch(0.994 0 89.876 / 1)));
  `,border:t.a`
    stroke: var(
      --_openui-radio-item-stroke,
      var(--openui-border-interactive, oklch(0.097 0 0 / 0.12))
    );
  `,inner:t.a`
    fill: var(--_openui-radio-item-inner);
  `},Ke=(0,R.c)((0,v.a)(),1),O=(0,R.c)((0,v.l)(),1),Oe=(0,Ke.forwardRef)((e,o)=>{let{label:r,description:i,className:n,style:a,disabled:u,required:f,value:g}=e,k=(0,Ke.useId)(),c=Ur;return(0,O.jsxs)("label",{htmlFor:k,className:(0,t.c)(c.container,K.container),children:[(0,O.jsx)(Kr,{ref:o,id:k,className:(0,t.c)(c.root,K.root,n),value:g,disabled:u,required:f,style:a,children:(0,O.jsxs)("svg",{width:16,height:16,fill:"none",viewBox:"0 0 16 16",className:(0,t.c)(c.svg,K.svg),children:[(0,O.jsx)("path",{fill:"currentColor",d:"M1 8a7 7 0 1 1 14 0A7 7 0 0 1 1 8Z",className:(0,t.c)(c.path,K.path)}),(0,O.jsx)("path",{stroke:"currentColor",d:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Z",className:(0,t.c)(c.border,K.border)}),(0,O.jsx)("path",{fill:"currentColor",d:"M4 8a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z",className:(0,t.c)(c.inner,K.inner)})]})}),(0,O.jsxs)("div",{className:(0,t.c)(c.content,K.content),children:[r&&(0,O.jsx)("label",{htmlFor:k,className:(0,t.c)(c.label,K.label),children:r}),i&&(0,O.jsx)("p",{className:(0,t.c)(c.description,K.description),children:i})]})]})});Oe.displayName="RadioItem";var Re=(0,R.c)((0,v.a)(),1),N=(0,R.c)((0,v.l)(),1);function Hr({options:e,value:o,onChange:r,variant:i,label:n,required:a,error:u}){let f=(0,Re.useId)(),g=i??"list",k=`${f}-error`,c={"aria-required":a||void 0,"aria-invalid":u?!0:void 0,"aria-describedby":u?k:void 0},p=(0,Re.useRef)(null);(0,Re.useEffect)(()=>{let l=[...p.current?.querySelectorAll('[role="radio"]')??[]],h=l.find(_=>_.getAttribute("aria-checked")==="true")??l[0];for(let _ of l)_.tabIndex=_===h?0:-1});let b;return g==="pills"?b=(0,N.jsx)("div",{role:"radiogroup",className:(0,t.c)(X.track,H.track),...c,children:e.map((l,h)=>(0,N.jsxs)("label",{className:(0,t.c)(X.option,H.option),"data-selected":l.value===o||void 0,children:[(0,N.jsx)("input",{type:"radio",className:(0,t.c)(X.input,H.input),name:f,checked:l.value===o,onChange:()=>r(l.value)}),(0,N.jsxs)("span",{className:(0,t.c)(X.text,H.text),children:[(0,N.jsx)("span",{children:l.label}),l.description?(0,N.jsx)("span",{className:(0,t.c)(X.description,H.description),children:l.description}):null]})]},`${l.value}-${h}`))}):g==="cards"?b=(0,N.jsx)("div",{ref:p,onKeyDown:Ue.a,children:(0,N.jsx)(Ie,{items:e.map(l=>({value:l.value,title:l.label,subtitle:l.description})),selected:o?[o]:[],type:"single",onToggle:r,...c})}):b=(0,N.jsx)(Le,{value:o,onValueChange:r,...c,children:e.map((l,h)=>(0,N.jsx)(Oe,{value:l.value,label:l.label,description:l.description},`${l.value}-${h}`))}),(0,N.jsxs)("fieldset",{className:(0,t.c)(X.root,H.root,g==="pills"&&H.pills),children:[n?(0,N.jsxs)("legend",{className:(0,t.c)(fe.b.label,fe.a.label,X.legend,H.legend),children:[n,a?(0,N.jsx)(pe.a,{}):null]}):null,b,(0,N.jsx)(pe.b,{error:u,id:k})]})}var Zr=v.b.object({value:(0,v.u)(v.b.string().optional()),options:v.b.array(V.l),label:v.b.string().optional(),variant:v.b.enum(["list","pills","cards"]).optional(),rules:He.f.optional()}),Qr=(0,R.c)((0,v.l)(),1),Xr=(0,v.m)({name:"RadioGroup",props:Zr,description:"pills for short choices; cards for choices that need a description line.",component:function({props:e,statementId:o}){let r=(0,V.i)(e.label,o,"Choice"),i=(0,V.b)(r,e.value??""),n=i.value==null?"":String(i.value),a=(0,V.m)(e.options),u=a.some(g=>g.value===n)?n:"",f=(0,V.h)(r,e.rules,u);return(0,Qr.jsx)(Hr,{options:a,value:n,onChange:g=>{f.clear(),i.setValue(g)},variant:e.variant,label:e.label,required:f.required,error:f.error})}}),Xe=Object.values(Ce).flat().filter(e=>e?.name&&e?.component);
