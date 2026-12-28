var p=Object.defineProperty;var w=Object.getOwnPropertyDescriptor;var q=Object.getOwnPropertyNames;var j=Object.prototype.hasOwnProperty;var y=(e,o)=>{for(var i in o)p(e,i,{get:o[i],enumerable:!0})},N=(e,o,i,s)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of q(o))!j.call(e,a)&&a!==i&&p(e,a,{get:()=>o[a],enumerable:!(s=w(o,a))||s.enumerable});return e};var z=e=>N(p({},"__esModule",{value:!0}),e);var K={};y(K,{components:()=>h});module.exports=z(K);var u=require("intelligent-ui-library-text"),x=require("intelligent-ui-library-markdownblocks"),R=require("intelligent-ui-library-math"),g=require("intelligent-ui-library-flow-styles"),v=require("intelligent-ui-library-link-styles"),S=require("intelligent-ui-library-button-styles"),B=require("react-components-button-styles"),C=require("react-components-categoryfallbacks"),D=require("ours-spellings"),E=require("lucide-react-icon"),r=require("react-components-goober-modern"),l=require("intelligent-ui-library-tokens"),F=require("react-components-styletag"),t=require("lang-core-validation-cdnbbpkk"),n=require("ours-helpers"),f={};(0,n.b)(f,{Quote:()=>A});var m={root:"openui-intelligent-quote",text:"openui-intelligent-quote-text",cite:"openui-intelligent-quote-cite"},c={root:r.a`
    box-sizing: border-box;
    font-variation-settings: normal;
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 0;
    padding: 14px 16px;
    border-inline-start: 3px solid ${l.a.ink};
    border-start-end-radius: 12px;
    border-end-end-radius: 12px;
    background: ${l.a.surface};
  `,text:r.a`
    margin: 0;
    font-size: 16px;
    line-height: 1.6;
    overflow-wrap: anywhere;
    ${(0,g.d)(".openui-intelligent-quote > &")}
  `,cite:r.a`
    overflow-wrap: anywhere;
    color: ${l.a.muted};
    font-size: 13px;
    font-style: normal;
  `},$=(0,n.c)((0,t.a)(),1),d=(0,n.c)((0,t.l)(),1),b=(0,$.forwardRef)(({cite:e,className:o,children:i,...s},a)=>(0,d.jsxs)("blockquote",{ref:a,dir:(0,v.a)(i),className:(0,r.c)(c.root,m.root,o),...s,children:[(0,d.jsx)("p",{className:(0,r.c)(c.text,m.text),children:i}),e!=null?(0,d.jsx)("cite",{className:(0,r.c)(c.cite,m.cite),children:e}):null]}));b.displayName="Quote";var k=t.b.object({text:t.b.union([t.b.string(),t.b.number()]),cite:t.b.string().optional()}),Q=(0,n.c)((0,t.l)(),1),A=(0,t.m)({name:"Quote",props:k,description:"A quotation or a callout with a side rule; cite names the source.",component:({props:e})=>(0,Q.jsx)(b,{cite:e.cite?(0,x.d)((0,u.b)(e.cite)):void 0,children:(0,x.d)((0,u.b)(e.text))})}),h=Object.values(f).flat().filter(e=>e?.name&&e?.component);
