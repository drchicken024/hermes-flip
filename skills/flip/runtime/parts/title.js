var m=Object.defineProperty;var y=Object.getOwnPropertyDescriptor;var T=Object.getOwnPropertyNames;var N=Object.prototype.hasOwnProperty;var k=(i,t)=>{for(var r in t)m(i,r,{get:t[r],enumerable:!0})},H=(i,t,r,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of T(t))!N.call(i,l)&&l!==r&&m(i,l,{get:()=>t[l],enumerable:!(a=y(t,l))||a.enumerable});return i};var D=i=>H(m({},"__esModule",{value:!0}),i);var A={};k(A,{components:()=>b});module.exports=D(A);var c=require("intelligent-ui-library-text"),d=require("intelligent-ui-library-props"),z=require("intelligent-ui-library-schemas"),h=require("intelligent-ui-library-markdownblocks"),C=require("intelligent-ui-library-math"),E=require("intelligent-ui-library-flow-styles"),u=require("intelligent-ui-library-link-styles"),F=require("intelligent-ui-library-button-styles"),G=require("react-components-button-styles"),I=require("react-components-categoryfallbacks"),J=require("ours-spellings"),K=require("lucide-react-icon"),o=require("react-components-goober-modern"),v=require("intelligent-ui-library-tokens"),M=require("react-components-styletag"),e=require("lang-core-validation-cdnbbpkk"),n=require("ours-helpers"),p={};(0,n.b)(p,{Title:()=>q});var x={root:"openui-intelligent-title",size:{sm:"openui-intelligent-title--size-sm",md:"openui-intelligent-title--size-md",lg:"openui-intelligent-title--size-lg",xl:"openui-intelligent-title--size-xl","2xl":"openui-intelligent-title--size-2xl","3xl":"openui-intelligent-title--size-3xl"}},f={root:o.a`
    font-variation-settings: normal;
    color: ${v.a.ink};
    font-weight: 640;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  `,size:{sm:o.a`
      font-size: 15px;
      line-height: 1.5;
    `,md:o.a`
      font-size: 17px;
      line-height: 1.4;
      letter-spacing: -0.2px;
    `,lg:o.a`
      font-size: 21px;
      line-height: 1.3;
      letter-spacing: -0.55px;
      @media (max-width: 640px) {
        font-size: 19px;
      }
    `,xl:o.a`
      font-size: 25px;
      line-height: 1.2;
      letter-spacing: -0.8px;
    `,"2xl":o.a`
      font-size: 32px;
      line-height: 1.15;
      letter-spacing: -1px;
      @media (max-width: 640px) {
        font-size: 28px;
      }
    `,"3xl":o.a`
      font-size: 40px;
      line-height: 1.1;
      letter-spacing: -1.4px;
      @media (max-width: 640px) {
        font-size: 34px;
      }
    `}},L=(0,n.c)((0,e.a)(),1),O=(0,n.c)((0,e.l)(),1),Q={"3xl":1,"2xl":2,xl:2,lg:2,md:3,sm:4},g=(0,L.forwardRef)(({size:i,color:t,className:r,style:a,children:l,...w},j)=>{let s=i??"md";return(0,O.jsx)("div",{ref:j,dir:(0,u.a)(l),role:"heading","aria-level":Q[s]??3,className:(0,o.c)(f.root,x.root,f.size[s],x.size[s],r),style:{color:(0,d.b)(t),...a},...w,children:l})});g.displayName="Title";var R=e.b.object({text:e.b.union([e.b.string(),e.b.number()]),size:e.b.enum(["sm","md","lg","xl","2xl","3xl"]).optional(),color:z.b.optional()}),$=(0,n.c)((0,e.l)(),1),q=(0,e.m)({name:"Title",props:R,description:"Heading; md for a card title, lg for a section, 2xl for a big number.",component:({props:i})=>(0,$.jsx)(g,{size:i.size,color:i.color,children:(0,h.d)((0,c.b)(i.text))})}),b=Object.values(p).flat().filter(i=>i?.name&&i?.component);
