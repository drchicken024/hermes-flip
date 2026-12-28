var g=Object.defineProperty;var K=Object.getOwnPropertyDescriptor;var Y=Object.getOwnPropertyNames;var D=Object.prototype.hasOwnProperty;var F=(e,i)=>{for(var c in i)g(e,c,{get:i[c],enumerable:!0})},O=(e,i,c,d)=>{if(i&&typeof i=="object"||typeof i=="function")for(let n of Y(i))!D.call(e,n)&&n!==c&&g(e,n,{get:()=>i[n],enumerable:!(d=K(i,n))||d.enumerable});return e};var E=e=>O(g({},"__esModule",{value:!0}),e);var L={};F(L,{components:()=>S});module.exports=E(L);var N=require("intelligent-ui-library-text"),u=require("intelligent-ui-library-schemas"),z=require("intelligent-ui-library-markdownblocks"),W=require("intelligent-ui-library-math"),q=require("intelligent-ui-library-flow-styles"),H=require("intelligent-ui-library-link-styles"),M=require("intelligent-ui-library-button-styles"),Q=require("react-components-button-styles"),U=require("react-components-categoryfallbacks"),V=require("ours-spellings"),Z=require("lucide-react-icon"),t=require("react-components-goober-modern"),a=require("intelligent-ui-library-tokens"),ee=require("react-components-styletag"),o=require("lang-core-validation-cdnbbpkk"),f=require("ours-helpers"),k={};(0,f.b)(k,{Flashcard:()=>J});var w="--_openui-intelligent-flashcard-face-border",y="--_openui-intelligent-flashcard-flip",$="--_openui-intelligent-flashcard-front-visibility",_="--_openui-intelligent-flashcard-back-visibility",s={root:"openui-intelligent-flashcard",inner:"openui-intelligent-flashcard-inner",face:"openui-intelligent-flashcard-face",side:{front:"openui-intelligent-flashcard-face--side-front",back:"openui-intelligent-flashcard-face--side-back"},word:"openui-intelligent-flashcard-word",hint:"openui-intelligent-flashcard-hint"},l={root:t.a`
    font-variation-settings: normal;
    display: block;
    width: 100%;
    min-height: 168px;
    padding: 0;
    border: 0;
    background: none;
    color: ${a.a.ink};
    font: inherit;
    text-align: center;
    cursor: pointer;
    perspective: 900px;
    &:hover {
      ${w}: ${a.a.borderStrong};
    }
    &[aria-pressed="true"] {
      ${y}: rotateY(180deg);
      ${$}: hidden;
      ${_}: visible;
    }
    &:focus-visible {
      outline: 2px solid ${a.a.focus};
      outline-offset: 3px;
      border-radius: ${a.a.radiusXl};
    }
  `,inner:t.a`
    position: relative;
    display: grid;
    width: 100%;
    height: 100%;
    min-height: inherit;
    transform: var(${y}, none);
    transition: transform 0.45s cubic-bezier(0.3, 0.7, 0.3, 1);
    transform-style: preserve-3d;
    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  `,face:t.a`
    box-sizing: border-box;
    grid-area: 1 / 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 20px 18px 30px;
    border: 1px solid var(${w}, ${a.a.border});
    border-radius: ${a.a.radiusXl};
    background: var(--_openui-intelligent-flashcard-face-background, ${a.a.canvas});
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    /* The faces swap when the turn is edge-on, about 0.09s in. */
    transition: visibility 0s linear 0.09s;
    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  `,front:t.a`
    transform: rotateY(0deg);
    visibility: var(${$}, visible);
  `,back:t.a`
    --_openui-intelligent-flashcard-face-background: ${a.a.surface};
    --_openui-intelligent-flashcard-word-size: 16px;
    --_openui-intelligent-flashcard-word-weight: 560;
    --_openui-intelligent-flashcard-word-spacing: 0;
    transform: rotateY(180deg);
    visibility: var(${_}, hidden);
  `,word:t.a`
    font-size: var(--_openui-intelligent-flashcard-word-size, 21px);
    line-height: 1.3;
    font-weight: var(--_openui-intelligent-flashcard-word-weight, 640);
    letter-spacing: var(--_openui-intelligent-flashcard-word-spacing, -0.4px);
  `,hint:t.a`
    position: absolute;
    bottom: 10px;
    color: ${a.a.faint};
    font-size: 11px;
  `},m=(0,f.c)((0,o.a)(),1),p=(0,f.c)((0,o.l)(),1),I=/\S{16,}/,R="button, a[href], input, select, textarea, label, [role=button], [role=link], [role=checkbox], [role=radio], [role=switch], [role=slider]";function X({front:e,back:i,hint:c,resetKey:d}){let[n,h]=(0,m.useState)(!1),[T,C]=(0,m.useState)(d),b=(0,m.useRef)(null);if(d!==T){C(d);let r=typeof document>"u"?null:document.activeElement;n&&!(r!==b.current&&b.current?.contains(r))&&h(!1)}let v=r=>typeof r=="string"?(0,p.jsx)("span",{className:(0,t.c)(l.word,s.word),style:I.test(r)?{overflowWrap:"anywhere"}:void 0,children:(0,z.d)(r)}):r;return(0,p.jsx)("div",{ref:b,role:"button",tabIndex:0,className:(0,t.c)(l.root,s.root),"aria-pressed":n,onClick:r=>{let x=r.target.closest(R);x&&x!==r.currentTarget||r.currentTarget.contains(r.target)&&h(!n)},onKeyDown:r=>{r.target!==r.currentTarget||r.key!=="Enter"&&r.key!==" "||(r.preventDefault(),h(!n))},children:(0,p.jsxs)("span",{className:(0,t.c)(l.inner,s.inner),children:[(0,p.jsxs)("span",{className:(0,t.c)(l.face,s.face,l.front,s.side.front),"aria-hidden":n,children:[v(e),(0,p.jsx)("span",{className:(0,t.c)(l.hint,s.hint),children:c||"Tap to flip"})]}),(0,p.jsx)("span",{className:(0,t.c)(l.face,s.face,l.back,s.side.back),"aria-hidden":!n,children:v(i)})]})})}var A=o.b.object({front:u.k,back:u.k,hint:o.b.string().optional()}),B=(0,f.c)((0,o.l)(),1),j=(e,i)=>typeof e=="string"?e:(0,u.l)(e,i),G=(e,i)=>JSON.stringify([e,typeof i=="object"?null:i]),J=(0,o.m)({name:"Flashcard",props:A,description:"Card that flips between front and back when tapped. Put several in a Carousel or Grid.",component:({props:e,renderNode:i})=>(0,B.jsx)(X,{resetKey:G(e.front,e.back),front:j(e.front,i),back:j(e.back,i),hint:(0,N.b)(e.hint)})}),S=Object.values(k).flat().filter(e=>e?.name&&e?.component);
