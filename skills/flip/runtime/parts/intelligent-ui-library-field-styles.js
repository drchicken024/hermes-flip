var a=Object.defineProperty;var d=Object.getOwnPropertyDescriptor;var c=Object.getOwnPropertyNames;var g=Object.prototype.hasOwnProperty;var h=(o,e)=>{for(var t in e)a(o,t,{get:e[t],enumerable:!0})},x=(o,e,t,l)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of c(e))!g.call(o,n)&&n!==t&&a(o,n,{get:()=>e[n],enumerable:!(l=d(e,n))||l.enumerable});return o};var f=o=>x(a({},"__esModule",{value:!0}),o);var $={};h($,{a:()=>u,b:()=>s});module.exports=f($);var i=require("react-components-goober-modern"),r=require("intelligent-ui-library-tokens"),u={root:"openui-intelligent-field",label:"openui-intelligent-field-label",required:"openui-intelligent-field-required",error:"openui-intelligent-field-error",errorIcon:"openui-intelligent-field-error-icon",control:"openui-intelligent-field-control",menu:"openui-intelligent-field-menu",invalid:"openui-intelligent-field-control--invalid"},v="var(--openui-highlight-subtle, oklch(0.097 0 0 / 0.02))",b="var(--openui-highlight, oklch(0.097 0 0 / 0.04))",m="var(--openui-border-interactive, oklch(0.097 0 0 / 0.12))",w="var(--openui-border-danger-emphasis, oklch(0.577 0.215 27.325 / 1))",k="0 0 0 2.5px var(--openui-border-danger, oklch(0.577 0.215 27.325 / 0.08))",p="calc(var(--openui-space-s, 8px) - 1px) var(--openui-space-m, 12px)",s={control:i.a`
    box-sizing: border-box;
    /* A long chosen value (a URL, say) ends in an ellipsis instead of widening the field. */
    &.openui-select-trigger {
      min-width: 0;
      max-width: 100%;
    }
    &.openui-select-trigger:focus-visible {
      outline: 2px solid ${r.a.focus};
      outline-offset: 2px;
    }
    & .openui-date-picker-trigger:focus-visible {
      outline: 2px solid ${r.a.focus};
      outline-offset: 2px;
    }
    /* A focused text field's border reaches 3:1 against the page; an error keeps its red. */
    &.openui-input:focus-within:not([aria-invalid="true"]),
    &.openui-text-area:focus-within:not([aria-invalid="true"]) {
      border-color: ${r.a.muted};
    }
    &.openui-select-trigger .openui-select-trigger-icon {
      flex: none;
    }
    &.openui-select-trigger .openui-select-value,
    &.openui-select-trigger .openui-select-value * {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    &.openui-select-trigger,
    & .openui-date-picker-trigger {
      box-sizing: border-box;
      padding: ${p};
      border-radius: var(--openui-radius-l, 10px);
    }
    &.openui-select-trigger:not(:hover):not([data-state="open"]):not([aria-invalid="true"]),
    & .openui-date-picker-trigger:not(:hover):not([data-state="open"]) {
      border-color: ${m};
    }
    & .openui-date-picker-trigger {
      gap: var(--openui-space-s, 8px);
      background-color: ${v};
      box-shadow: none;
    }
    /* An error outlines Select and DatePicker the way it outlines an Input. */
    &.openui-select-trigger[aria-invalid="true"],
    &.openui-intelligent-field-control--invalid
      .openui-date-picker-trigger:not([data-state="open"]) {
      border-color: ${w};
      box-shadow: ${k};
    }
    & .openui-date-picker-trigger:hover,
    & .openui-date-picker-trigger[data-state="open"] {
      background-color: ${b};
    }
    &.openui-text-area {
      padding: ${p};
      border-radius: var(--openui-radius-l, 10px);
    }
  `,menu:i.a`
    max-width: calc(100vw - 24px);
    /* The same canvas as a Popover's panel, so the two popups match. */
    &.openui-select-content {
      background-color: ${r.a.canvas};
    }
    & .openui-select-item {
      height: auto;
      min-height: 32px;
      padding-block: 4px;
    }
    & .openui-select-item-text,
    & .openui-select-item-text * {
      min-width: 0;
      white-space: normal;
      overflow-wrap: anywhere;
    }
  `,root:i.a`
    font-variation-settings: normal;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  `,label:i.a`
    overflow-wrap: anywhere;
    color: ${r.a.ink};
    font-size: 14px;
    line-height: 1.4;
    font-weight: 560;
  `,required:i.a`
    margin-left: 2px;
  `,error:i.a`
    display: flex;
    align-items: center;
    gap: 6px;
    color: ${r.a.danger};
    font-size: 13px;
    line-height: 18px;
  `,errorIcon:i.a`
    flex: none;
  `};
