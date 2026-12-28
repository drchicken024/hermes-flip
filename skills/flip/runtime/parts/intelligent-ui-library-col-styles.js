var i=Object.defineProperty;var p=Object.getOwnPropertyDescriptor;var s=Object.getOwnPropertyNames;var d=Object.prototype.hasOwnProperty;var m=(e,n)=>{for(var t in n)i(e,t,{get:n[t],enumerable:!0})},f=(e,n,t,l)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of s(n))!d.call(e,o)&&o!==t&&i(e,o,{get:()=>n[o],enumerable:!(l=p(n,o))||l.enumerable});return e};var g=e=>f(i({},"__esModule",{value:!0}),e);var u={};m(u,{a:()=>a,b:()=>c});module.exports=g(u);var r=require("react-components-goober-modern"),a={root:"openui-intelligent-col",center:"openui-intelligent-col--center",end:"openui-intelligent-col--end"},c={root:r.a`
    font-variation-settings: normal;
    display: flex;
    flex-direction: column;
    min-width: 0;
  `};
