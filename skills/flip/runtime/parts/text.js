var c=Object.defineProperty;var O=Object.getOwnPropertyDescriptor;var P=Object.getOwnPropertyNames;var R=Object.prototype.hasOwnProperty;var S=(i,n)=>{for(var l in n)c(i,l,{get:n[l],enumerable:!0})},V=(i,n,l,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of P(n))!R.call(i,a)&&a!==l&&c(i,a,{get:()=>n[a],enumerable:!(o=O(n,a))||o.enumerable});return i};var C=i=>V(c({},"__esModule",{value:!0}),i);var $={};S($,{components:()=>N});module.exports=C($);var d=require("intelligent-ui-library-text"),z=require("intelligent-ui-library-props"),s=require("intelligent-ui-library-schemas"),x=require("intelligent-ui-library-markdownblocks"),G=require("intelligent-ui-library-math"),H=require("intelligent-ui-library-flow-styles"),y=require("intelligent-ui-library-link-styles"),J=require("intelligent-ui-library-button-styles"),K=require("react-components-button-styles"),Q=require("react-components-categoryfallbacks"),U=require("ours-spellings"),X=require("lucide-react-icon"),t=require("react-components-goober-modern"),Y=require("intelligent-ui-library-tokens"),Z=require("react-components-styletag"),e=require("lang-core-validation-cdnbbpkk"),r=require("ours-helpers"),f={};(0,r.b)(f,{Text:()=>_});var m={root:"openui-intelligent-text",inline:"openui-intelligent-text-inline",size:{default:"openui-intelligent-text--size-default",xs:"openui-intelligent-text--size-xs",sm:"openui-intelligent-text--size-sm",md:"openui-intelligent-text--size-md",lg:"openui-intelligent-text--size-lg"},weight:{normal:"openui-intelligent-text--weight-normal",medium:"openui-intelligent-text--weight-medium",semibold:"openui-intelligent-text--weight-semibold"},clamp:"openui-intelligent-text--clamp"},p={root:t.a`
    font-variation-settings: normal;
    --_openui-intelligent-strong-weight: 640;
    margin: 0;
    overflow-wrap: anywhere;
    line-height: 1.6;
    white-space: pre-line;
  `,inline:t.a`
    display: inline-flex;
    vertical-align: -0.15em;
    margin: 0 1px;
    & > .openui-intelligent-badge {
      vertical-align: 0.1em;
    }
    /* Text inside sits on the line's baseline; only an icon needs the offset. */
    &:has(> .openui-intelligent-link) {
      vertical-align: baseline;
    }
    &:has(> .openui-intelligent-badge) {
      vertical-align: baseline;
    }
    &:has(> .openui-intelligent-popover-trigger) {
      vertical-align: baseline;
    }
    &:has(> .openui-intelligent-popover-trigger[aria-label]) {
      vertical-align: -0.15em;
    }
    &:has(> .openui-intelligent-math) {
      vertical-align: baseline;
    }
  `,size:{xs:t.a`
      font-size: 12px;
      line-height: 1.6;
    `,sm:t.a`
      font-size: 14px;
      line-height: 1.55;
    `,md:t.a`
      font-size: 16px;
      line-height: 1.6;
    `,lg:t.a`
      font-size: 18px;
      line-height: 1.55;
    `},weight:{normal:t.a`
      font-weight: 440;
    `,medium:t.a`
      font-weight: 560;
    `,semibold:t.a`
      font-weight: 640;
    `},singleLine:t.a`
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  `,clamp:t.a`
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
  `},D=(0,r.c)((0,e.a)(),1),v=(0,r.c)((0,e.l)(),1),w=(0,D.forwardRef)(({size:i,color:n,weight:l,italic:o,lineThrough:a,tabularNums:k,maxLines:h,block:T,className:j,style:L,children:b,...A},B)=>{let E=T?"div":"p",g=h&&h>0?Math.round(h):void 0;return(0,v.jsx)(E,{ref:B,dir:(0,y.a)(b),className:(0,t.c)(p.root,m.root,i?[p.size[i],m.size[i]]:m.size.default,l&&[p.weight[l],m.weight[l]],g&&[g===1?p.singleLine:p.clamp,m.clamp],j),style:{color:(0,z.b)(n),fontStyle:o?"italic":void 0,textDecoration:a?"line-through":void 0,fontVariantNumeric:k?"tabular-nums":void 0,WebkitLineClamp:g===1?void 0:g,...L},...A,children:b})});w.displayName="Text";function F({children:i}){return(0,v.jsx)("span",{className:(0,t.c)(p.inline,m.inline),children:i})}var I=e.b.union([e.b.string(),e.b.number(),s.a]),M=e.b.object({text:I,size:e.b.enum(["xs","sm","md","lg"]).optional(),color:s.b.optional(),weight:e.b.enum(["normal","medium","semibold"]).optional(),italic:e.b.boolean().optional(),lineThrough:e.b.boolean().optional(),tabularNums:e.b.boolean().optional(),maxLines:e.b.number().optional()}),W=(0,r.c)((0,e.a)(),1),u=(0,r.c)((0,e.l)(),1),_=(0,e.m)({name:"Text",props:M,description:'Paragraph; supports **bold**, *italic*, `code` and [links](https://\u2026). text may be a list mixing strings and inline components: [Icon("clock", "sm"), " 25 min \xB7 ", Badge("Easy")].',component:({props:i,renderNode:n})=>(0,u.jsx)(w,{size:i.size,color:i.color,weight:i.weight,italic:i.italic,lineThrough:i.lineThrough,tabularNums:i.tabularNums,maxLines:i.maxLines,block:Array.isArray(i.text)&&i.text.flat().some(s.m),children:Array.isArray(i.text)?i.text.flat().map((l,o)=>(0,s.m)(l)?(0,u.jsx)(F,{children:n(l)},o):(0,u.jsx)(W.Fragment,{children:(0,x.d)((0,d.b)(l),`t${o}`)},o)):(0,x.d)((0,d.b)(i.text))})}),N=Object.values(f).flat().filter(i=>i?.name&&i?.component);
