var s=Object.defineProperty;var x=Object.getOwnPropertyDescriptor;var g=Object.getOwnPropertyNames;var j=Object.prototype.hasOwnProperty;var z=(a,r)=>{for(var t in r)s(a,t,{get:r[t],enumerable:!0})},O=(a,r,t,e)=>{if(r&&typeof r=="object"||typeof r=="function")for(let o of g(r))!j.call(a,o)&&o!==t&&s(a,o,{get:()=>r[o],enumerable:!(e=x(r,o))||e.enumerable});return a};var w=a=>O(s({},"__esModule",{value:!0}),a);var A={};z(A,{a:()=>m});module.exports=w(A);var u=require("react-primitive-index"),l=require("react-components-goober-modern"),i=require("lang-core-validation-cdnbbpkk"),n=require("ours-helpers"),N={root:"openui-separator"},V={root:l.a`
    background-color: var(--openui-border-default, oklch(0.097 0 0 / 0.06));
    &[data-orientation="horizontal"] {
      height: 1px;
      width: 100%;
    }
    &[data-orientation="vertical"] {
      width: 1px;
      height: 100%;
    }
  `},k=(0,n.c)((0,i.l)(),1),H=(0,n.c)((0,i.a)(),1),P=(0,n.c)((0,i.l)(),1),R=Object.defineProperty,p=(a,r)=>R(a,"name",{value:r,configurable:!0}),d={Horizontal:"horizontal",Vertical:"vertical"},v=d.Horizontal,S=Object.values(d),y=H.forwardRef(p(function(a,r){let{decorative:t,orientation:e=v,...o}=a,c=f(e)?e:v,h=c===d.Vertical?c:void 0,b=t?{role:"none"}:{"aria-orientation":h,role:"separator"};return(0,P.jsx)(u.a.div,{"data-orientation":c,...b,...o,ref:r})},"Separator"));function f(a){return S.includes(a)}p(f,"isValidOrientation");var m=({className:a,...r})=>(0,k.jsx)(y,{className:(0,l.c)(V.root,N.root,a),...r});
