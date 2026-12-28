var g=Object.defineProperty;var N=Object.getOwnPropertyDescriptor;var O=Object.getOwnPropertyNames;var z=Object.prototype.hasOwnProperty;var B=(e,n)=>{for(var i in n)g(e,i,{get:n[i],enumerable:!0})},K=(e,n,i,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of O(n))!z.call(e,o)&&o!==i&&g(e,o,{get:()=>n[o],enumerable:!(r=N(n,o))||r.enumerable});return e};var T=e=>K(g({},"__esModule",{value:!0}),e);var D={};B(D,{a:()=>E,b:()=>C,c:()=>I});module.exports=T(D);var c=require("intelligent-ui-library-props"),m=require("react-components-goober-modern"),u=require("intelligent-ui-library-tokens"),s={ink:100,muted:60,faint:60},k={ink:"light-dark(#ffffff, #0d0d0d)",onInk:"light-dark(#0d0d0d, #ffffff)"},W="var(--_openui-intelligent-theme-ink)",d={chart1:"#0285ff",chart2:"#00a67d",chart3:"#8b5cf6",chart4:"#f4a340",chart5:"#e46d91",chart6:"#4b9ca6"};function q(e){if(!/^[a-z]+$/i.test(e)||typeof document>"u")return;let n=document.createElement("canvas").getContext("2d");if(!n)return;n.fillStyle="#010203",n.fillStyle=e;let i=n.fillStyle;return typeof i=="string"&&i.startsWith("#")&&i!=="#010203"?i:void 0}function $(e){let n=null,i=d[e]??q(e.trim())??e.trim(),r=/^#([\da-f]{3}|[\da-f]{6})$/i.exec(i);if(r){let l=r[1].length===3?r[1].replace(/./g,"$&$&"):r[1];n=[0,2,4].map(p=>parseInt(l.slice(p,p+2),16))}else{let l=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(i);l&&(n=[l[1],l[2],l[3]].map(Number))}if(!n)return;let[o,S,M]=n.map(l=>{let p=l/255;return p<=.03928?p/12.92:((p+.055)/1.055)**2.4}),h=.2126*o+.7152*S+.0722*M;return(h+.05)/.05>1.05/(h+.05)?"#000000":"#ffffff"}var b=e=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='${e}' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2.5 6.2l2.3 2.3 4.7-5'/%3E%3C/svg%3E")`,E=e=>b(e==="dark"?"%23171717":"white");function C(e){if(typeof e!="string")return{};if(e in s)return{...j(k.ink,k.onInk),...v(),background:`color-mix(in srgb, ${W} ${s[e]}%, transparent)`};if((0,c.d)(e)&&!(e in d))return{};let n=$(e);if(!n)return{};let i=n!=="#ffffff";return{...j(n,i?"#ffffff":"#0d0d0d"),...v(e in d?e:void 0,n),"--openui-intelligent-muted":n,"--openui-intelligent-faint":n,"--_openui-intelligent-placeholder":`color-mix(in srgb, ${n} 60%, transparent)`,"--_openui-intelligent-pressable-check-icon":b(i?"white":"%230d0d0d")}}var v=(e,n)=>Object.fromEntries(Object.keys(d).flatMap(i=>[[`--_openui-intelligent-tile-${i}`,i===e?n:"initial"],[`--_openui-intelligent-fill-${i}`,u.a[i]]])),x=Object.keys(d).map(e=>`--_openui-intelligent-tile-${e}: initial; --_openui-intelligent-fill-${e}: initial;`).join(" "),a=e=>`color-mix(in srgb, var(--openui-intelligent-ink) ${e}%, transparent)`,t={ink:"var(--_openui-intelligent-theme-ink)",muted:"var(--_openui-intelligent-theme-muted)"},f=`color-mix(in srgb, ${t.ink} 6%, transparent)`,y="var(--_openui-intelligent-placeholder, var(--openui-text-neutral-secondary, oklch(0.097 0 0 / 0.6)))",_=`var(--_openui-intelligent-badge-fill, ${u.a.badgeNeutralSoft})`,w=m.a`
  --_openui-intelligent-theme-ink: var(--openui-text-neutral-primary, oklch(0.097 0 0));
  --_openui-intelligent-theme-muted: var(--openui-text-neutral-secondary, oklch(0.097 0 0 / 0.6));
  & * {
    --_openui-intelligent-theme-ink: inherit;
    --_openui-intelligent-theme-muted: inherit;
  }
  & > * {
    --openui-text-neutral-primary: var(--openui-intelligent-ink);
    --openui-text-neutral-secondary: var(--openui-intelligent-muted);
  }
  & .openui-intelligent-button--variant-outline {
    --openui-text-neutral-primary: ${t.ink};
  }
  & .openui-intelligent-button--variant-outline.openui-button:disabled {
    color: ${t.ink};
    opacity: 0.85;
  }
  /* Its label keeps the page's ink, so hover and press tint its own fill, not the colour behind. */
  & .openui-intelligent-button--variant-outline.openui-button:hover:not(:disabled) {
    background: linear-gradient(${f}, ${f}), ${u.a.canvas};
  }
  & .openui-intelligent-button--variant-outline.openui-button:active:not(:disabled) {
    background: linear-gradient(${f}, ${f}), ${u.a.canvas};
  }
  /* Secondary text is full strength on a colour; a placeholder stays dimmer than what is typed. */
  & input::placeholder {
    color: ${y};
  }
  & textarea::placeholder {
    color: ${y};
  }
  & .openui-intelligent-segmented-control-option[aria-checked="true"] {
    --_openui-intelligent-segment-fill: ${u.a.canvas};
    --openui-intelligent-ink: ${t.ink};
    --openui-text-neutral-primary: ${t.ink};
  }
  & .openui-intelligent-flashcard-face--side-front {
    color: ${t.ink};
    --openui-intelligent-ink: ${t.ink};
    --openui-intelligent-muted: ${t.muted};
    --openui-intelligent-faint: ${t.muted};
    --openui-intelligent-on-ink: var(--openui-foreground, oklch(0.994 0 89.876));
    --openui-text-neutral-primary: ${t.ink};
    --openui-text-neutral-secondary: ${t.muted};
  }
  & .openui-intelligent-card {
    ${x}
  }
  & .openui-intelligent-flashcard-face {
    ${x}
  }
  & .openui-intelligent-badge.openui-tag {
    --openui-intelligent-ink: ${t.ink};
    background: linear-gradient(${_}, ${_}), ${u.a.canvas};
  }
`,A=m.a`
  & > * {
    --openui-text-neutral-tertiary: ${a(20)};
    --openui-border-default: ${a(6)};
    --openui-border-interactive: ${a(12)};
    --openui-border-interactive-emphasis: ${a(30)};
    --openui-sunk: ${a(4)};
    --openui-highlight-subtle: ${a(2)};
    --openui-highlight: ${a(4)};
  }
`;function I(e){if(typeof e=="string"){if(e in s)return[w,A];if(!((0,c.d)(e)&&!(e in d)))return $(e)?[w]:void 0}}function j(e,n){return{color:e,"--openui-intelligent-ink":e,"--openui-intelligent-muted":`color-mix(in srgb, ${e} 72%, transparent)`,"--openui-intelligent-faint":`color-mix(in srgb, ${e} 55%, transparent)`,"--openui-intelligent-on-ink":n}}
