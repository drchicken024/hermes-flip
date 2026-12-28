var $=Object.defineProperty;var f=Object.getOwnPropertyDescriptor;var h=Object.getOwnPropertyNames;var d=Object.prototype.hasOwnProperty;var b=(i,e)=>{for(var l in e)$(i,l,{get:e[l],enumerable:!0})},w=(i,e,l,g)=>{if(e&&typeof e=="object"||typeof e=="function")for(let p of h(e))!d.call(i,p)&&p!==l&&$(i,p,{get:()=>e[p],enumerable:!(g=f(e,p))||g.enumerable});return i};var G=i=>w($({},"__esModule",{value:!0}),i);var I={};b(I,{a:()=>x,b:()=>m,c:()=>c,d:()=>z});module.exports=G(I);var u=require("react-components-goober-modern"),t=require("intelligent-ui-library-tokens"),n=".openui-intelligent-title",o=".openui-intelligent-text",s=".openui-intelligent-caption",r=".openui-intelligent-flow",x={root:"openui-intelligent-flow"},m={root:u.a`
    && > * + * {
      margin-top: ${t.a.spaceSection};
    }
    & > ${n} + * {
      margin-top: ${t.a.spaceGroup};
    }
    ${r} & > * + *,
    &.openui-intelligent-card > * + * {
      margin-top: ${t.a.spaceGroup};
    }
    & > ${o} + ${o} {
      margin-top: ${t.a.spaceGroup};
    }
    &&&
      > ${n}
      + ${o},
      &&&
      > ${n}
      + ${s},
      &&&
      > ${n}
      + .openui-intelligent-row:has(> .openui-intelligent-badge) {
      margin-top: ${t.a.spaceInner};
    }
    & > ${s} + ${n} {
      margin-top: ${t.a.spaceTight};
    }
  `},j=["lg","xl"],c=i=>`
  ${j.map(e=>`${i} > ${n}--size-${e}`).join(`,
  `)} {
    font-size: 18px;
    line-height: 24px;
    letter-spacing: -0.3px;
  }
  ${i} > ${n}--size-2xl {
    font-size: 24px;
    line-height: 30px;
  }
  ${i} > ${n}--size-3xl {
    font-size: 28px;
    line-height: 34px;
  }
  ${i} > ${o}--size-default,
  ${i} > ${o}--size-md {
    font-size: 15px;
    line-height: 22px;
  }
`,a=".openui-intelligent-card",v=[".openui-intelligent-grid",".openui-intelligent-carousel-item"],z=i=>`
  ${a} &,
  .openui-intelligent-popover &,
  .openui-table-cell & {
    font-size: inherit;
  }
  ${[`${a} > ${i}`,...v.map(e=>`${a} ${e} > ${r} > ${i}`)].join(`,
  `)} {
    font-size: 15px;
  }
`;
