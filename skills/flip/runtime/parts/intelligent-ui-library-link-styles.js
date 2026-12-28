var n=Object.defineProperty;var w=Object.getOwnPropertyDescriptor;var x=Object.getOwnPropertyNames;var y=Object.prototype.hasOwnProperty;var v=(r,t)=>{for(var e in t)n(r,e,{get:t[e],enumerable:!0})},b=(r,t,e,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of x(t))!y.call(r,o)&&o!==e&&n(r,o,{get:()=>t[o],enumerable:!(a=w(t,o))||a.enumerable});return r};var k=r=>b(n({},"__esModule",{value:!0}),r);var C={};v(C,{a:()=>c,b:()=>m,c:()=>d,d:()=>h,e:()=>g});module.exports=k(C);var l=require("react-components-goober-modern"),p=require("intelligent-ui-library-tokens"),u=require("lang-core-validation-cdnbbpkk"),f=require("ours-helpers"),A=(0,f.c)((0,u.a)(),1),i=r=>typeof r=="string"||typeof r=="number"?String(r):Array.isArray(r)?r.map(i).join(""):(0,A.isValidElement)(r)?i(r.props.children):"",c=r=>new RegExp("\\p{L}","u").test(i(r))?"auto":void 0;function s(r){try{return new URL(r.trim()).protocol}catch{return null}}function m(r){if(typeof r!="string")return null;let t=s(r);return t==="http:"||t==="https:"?r.trim():null}function d(r){if(typeof r!="string")return null;let t=s(r);return t==="http:"||t==="https:"||t==="data:"?r.trim():null}var h={root:"openui-intelligent-link",arrow:"openui-intelligent-link-arrow"},g={root:l.a`
    font-variation-settings: normal;
    width: fit-content;
    max-width: 100%;
    color: inherit;
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, currentColor 45%, transparent);
    text-underline-offset: 3px;
    overflow-wrap: anywhere;
    &:hover {
      text-decoration-color: currentColor;
    }
    &:focus-visible {
      outline: 2px solid ${p.a.focus};
      outline-offset: 3px;
    }
  `,arrow:l.a`
    display: inline;
    width: 0.85em;
    height: 0.85em;
    margin-left: 2px;
    vertical-align: -0.05em;
  `};
