var g=Object.defineProperty;var A=Object.getOwnPropertyDescriptor;var B=Object.getOwnPropertyNames;var C=Object.prototype.hasOwnProperty;var j=(e,i)=>{for(var $ in i)g(e,$,{get:i[$],enumerable:!0})},L=(e,i,$,x)=>{if(i&&typeof i=="object"||typeof i=="function")for(let r of B(i))!C.call(e,r)&&r!==$&&g(e,r,{get:()=>i[r],enumerable:!(x=A(i,r))||x.enumerable});return e};var R=e=>L(g({},"__esModule",{value:!0}),e);var _={};j(_,{a:()=>k,b:()=>v});module.exports=R(_);var m=require("react-components-goober-modern"),y=require("intelligent-ui-library-tokens"),l=".openui-intelligent-photo",I=".openui-intelligent-badge",c=".openui-intelligent-card",f=".openui-intelligent-col",s=".openui-intelligent-spacer",n=".openui-intelligent-button",M=".openui-intelligent-button--block",o=".openui-intelligent-box--flex",h=".openui-intelligent-box--fixed",b=".openui-intelligent-caption",t=".openui-intelligent-field",p=".openui-intelligent-field-label",a=".openui-intelligent-box",O=".openui-intelligent-code",S=":not(:has(.openui-intelligent-field-error)):not(:has(.openui-text-area))",w="var(--_openui-intelligent-button-height, 36px)",T=".openui-intelligent-box:has(> .openui-intelligent-photo:only-child)",d=".openui-intelligent-icon-button",u=".openui-intelligent-segmented-control",W=[t,".openui-input",".openui-intelligent-field-control"].flatMap(e=>[e,`${a} > ${e}`]),k={root:"openui-intelligent-row"},v={root:m.a`
    font-variation-settings: normal;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
    min-width: 0;
    & > * {
      min-width: 0;
    }
    /* A badge beside text drops to the next line before the text breaks mid-word. */
    &:has(> ${I}) {
      flex-wrap: wrap;
    }
    /* Cards in a row share its height and wrap when narrow, rather than squeezing to a word a line. */
    &:has(> ${c}) {
      flex-wrap: wrap;
      align-items: stretch !important;
    }
    & > ${c} {
      flex: 1 1 7rem;
    }
    /* A row of fixed-width boxes (day tiles, swatches) wraps instead of widening the page. */
    &:not(:has(> :not(${h}))):has(> ${h}),
    &:has(> ${h} ~ ${h} ~ ${h}) {
      flex-wrap: wrap;
    }
    /* A row of only buttons wraps when narrow; full-width buttons share the row. */
    &:not(:has(> :not(${n}):not(${s}))):has(> ${n}) {
      flex-wrap: wrap;
    }
    /* A Row's own align places its Buttons too. */
    &[style*="align-items"] > ${n}.openui-button {
      align-self: auto;
    }
    /* Stretch the row's fields, but keep their action button at control height. */
    &[style*="stretch"]:has(> ${t})
      > ${n}.openui-button,
      &[style*="stretch"]:has(> ${a} > ${t})
      > ${n}.openui-button {
      align-self: flex-end;
    }
    /* Otherwise a Button beside a field lines up with the field's 40px box, not its label or error. */
    &:not([style*="align-items"]):has(> ${t}) > ${n}.openui-button {
      align-self: flex-start;
      margin-block: calc((40px - ${w}) / 2);
    }
    &:not([style*="align-items"]):has(> ${a} > ${t}) > ${n}.openui-button {
      align-self: flex-start;
      margin-block: calc((40px - ${w}) / 2);
    }
    &:not([style*="align-items"]):has(> ${t} > ${p}) > ${n}.openui-button {
      margin-top: calc(1.4 * 14px + 8px + (40px - ${w}) / 2);
    }
    &:not([style*="align-items"]):has(> ${a} > ${t} > ${p})
      > ${n}.openui-button {
      margin-top: calc(1.4 * 14px + 8px + (40px - ${w}) / 2);
    }
    /* It keeps its label's width, so a field beside it cannot break the label mid-word. */
    & > ${n}${M} {
      flex: 1 0 auto;
      width: auto;
    }
    /* A flex box beside other content keeps its content's width; a chart, which has none, a share. */
    &:has(> :not(${o})) > :is(${o}) {
      min-width: auto;
      /* Caps that width, so a long URL or code line wraps or scrolls inside the row. */
      max-width: calc(100% - 3rem);
    }
    /* Beside only buttons, the buttons drop below when the box's content cannot share the line. */
    &:not(:has(> :not(${o}):not(${n}):not(${s}))):has(> ${o}) {
      flex-wrap: wrap;
    }
    /* Code scrolls inside its box, so its long lines do not set the box's width. */
    &:has(> :not(${o})) > :is(${o}):has(${O}) {
      min-width: 0;
    }
    &:has(> :not(${o})) > ${o} :is(*) {
      overflow-wrap: break-word;
    }
    /* A chart and its explanation can stack when the legend needs the row. */
    &:has(> ${o} [class*="chart"]) {
      flex-wrap: wrap;
    }
    &:has(> :not(${o})) > :is(${o}):has([class*="chart"]) {
      min-width: min(100%, 14rem);
      max-width: 100%;
    }
    &:has(> ${o} [class*="chart"]) > ${f}:not(${o}) {
      flex: 1 1 12rem;
    }
    /* A label before a spacer may wrap between words, but a long value never breaks a word in it. */
    & > ${b}:has(~ ${s}) {
      min-width: auto;
      max-width: 50%;
      overflow-wrap: break-word;
    }
    /* Let long reference values wrap in the space left by the label. */
    &:has(> ${b} ~ ${s}) > ${s} ~ * {
      min-width: 0;
      max-width: 70%;
      overflow-wrap: anywhere;
    }
    /* A Divider between items in a row is a vertical rule, not a line that takes the width. */
    & > .openui-separator[data-orientation] {
      flex: none;
      align-self: stretch;
      width: 1px;
      height: auto;
    }
    /* Between numbered step markers the rule connects their centres. */
    &[data-steps] > .openui-separator[data-orientation] {
      flex: 1;
      align-self: center;
      width: auto;
      height: 1px;
    }
    /* Beside a field, a Button, IconButton or SegmentedControl is the field's 40px tall. */
    ${W.map(e=>`
    &:has(> ${e}) > ${n} {
      --_openui-intelligent-button-height: 40px;
      min-height: 40px;
    }
    &:has(> ${e}) > ${u} {
      min-height: 40px;
    }
    &:has(> ${e}) > ${d} {
      width: 40px;
      height: 40px;
    }`).join("")}
    /* Without the Row's own align, they line up with the field's box as a Button does. */
    ${[d,u].map(e=>`
    &:not([style*="align-items"]):has(> ${t}) > ${e} {
      align-self: flex-start;
    }
    &:not([style*="align-items"]):has(> ${a} > ${t}) > ${e} {
      align-self: flex-start;
    }
    &:not([style*="align-items"]):has(> ${t} > ${p}) > ${e} {
      margin-top: calc(1.4 * 14px + 8px);
    }
    &:not([style*="align-items"]):has(> ${a} > ${t} > ${p}) > ${e} {
      margin-top: calc(1.4 * 14px + 8px);
    }`).join("")}
    /* With only labelled fields and controls in the row, its foot is the field's box however many
       lines the label takes; an error or a TextArea there keeps the rule above. */
    ${[`${n}.openui-button`,d,u].flatMap(e=>[t,`${a} > ${t}`].map(i=>[e,i])).map(([e,i])=>`
    &:not([style*="align-items"])${S}:not(:has(> ${a} > :not(${t}))):not(:has(> :not(${t}):not(${a}):not(${n}):not(${d}):not(${u}))):has(> ${i} > ${p}) > ${e} {
      align-self: flex-end;
      margin-block: 0;
    }`).join("")}
    /* A column pushed to the far side drops below when it no longer fits beside the rest. */
    &:has(> ${s}):has(> ${f}) {
      flex-wrap: wrap;
    }
    &:has(> ${l}) {
      align-items: flex-start !important;
      gap: ${y.a.spaceGroupLg} !important;
    }
    & > ${l}, & > ${T} {
      flex: none !important;
      width: clamp(120px, 33%, 200px) !important;
    }
    /* A row of only photos wraps, and each keeps its own aspect ratio. */
    &:not(:has(> :not(${l}))):has(> ${l}) {
      flex-wrap: wrap;
    }
    & > .openui-intelligent-box > ${l}:only-child {
      aspect-ratio: 4 / 3 !important;
      height: auto !important;
    }
    &:has(> :not(${l})) > :is(${l}) {
      aspect-ratio: 4 / 3 !important;
      height: auto !important;
    }
  `};
