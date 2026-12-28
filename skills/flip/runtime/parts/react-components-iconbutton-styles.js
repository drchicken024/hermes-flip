var l=Object.defineProperty;var C=Object.getOwnPropertyDescriptor;var D=Object.getOwnPropertyNames;var P=Object.prototype.hasOwnProperty;var R=(e,n)=>{for(var t in n)l(e,t,{get:n[t],enumerable:!0})},S=(e,n,t,u)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of D(n))!P.call(e,i)&&i!==t&&l(e,i,{get:()=>n[i],enumerable:!(u=C(n,i))||u.enumerable});return e};var A=e=>S(l({},"__esModule",{value:!0}),e);var F={};R(F,{a:()=>y,b:()=>g});module.exports=A(F);var s=require("react-slot-index"),o=require("react-components-goober-modern"),d=require("lang-core-validation-cdnbbpkk"),h=require("ours-helpers"),a={root:"openui-icon-button",icon:"openui-icon-button-icon",variant:{primary:"openui-icon-button--variant-primary",secondary:"openui-icon-button--variant-secondary",tertiary:"openui-icon-button--variant-tertiary"},size:{"3-extra-small":"openui-icon-button--size-3-extra-small","2-extra-small":"openui-icon-button--size-2-extra-small","extra-small":"openui-icon-button--size-extra-small",small:"openui-icon-button--size-small",medium:"openui-icon-button--size-medium",large:"openui-icon-button--size-large"},shape:{square:"openui-icon-button--shape-square",circle:"openui-icon-button--shape-circle"},tone:{default:"openui-icon-button--tone-default",destructive:"openui-icon-button--tone-destructive"}},f="var(--openui-shadow-m, 0 4px 6px -2px oklch(0 0 0 / 0.025), 0 2px 2px -2px oklch(0 0 0 / 0.05))",c="var(--openui-highlight, oklch(0.097 0 0 / 0.04))",k="var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1))",$="var(--openui-text-neutral-tertiary, oklch(0.097 0 0 / 0.2))",w="var(--openui-text-danger-primary, oklch(0.505 0.19 27.518 / 1))",z="var(--openui-text-danger-tertiary, oklch(0.808 0.103 19.571 / 1))",p="var(--openui-interactive-destructive-hover, oklch(0.577 0.215 27.325 / 0.08))",q="var(--openui-border-interactive, oklch(0.097 0 0 / 0.12))",j="var(--openui-border-danger, oklch(0.577 0.215 27.325 / 0.08))",b="var(--openui-radius-s, 6px)",y={root:o.a`
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid transparent;
    cursor: pointer;
    transition: all 0.12s ease;
    padding: 0;
    flex-shrink: 0;
  `,variant:{primary:o.a`
      background-color: var(--_openui-icon-button-primary-bg);
      color: var(--_openui-icon-button-primary-fg);
      border-color: var(--openui-border-accent, oklch(0.546 0.215 262.881 / 0.08));
      box-shadow: var(--_openui-icon-button-primary-shadow);
      &:hover {
        background-color: var(--_openui-icon-button-primary-hover-bg);
        box-shadow: none;
      }
      &:active {
        background-color: var(--_openui-icon-button-primary-active-bg);
      }
      &:disabled {
        background-color: var(--_openui-icon-button-primary-disabled-bg);
        box-shadow: none;
        cursor: not-allowed;
      }
    `,secondary:o.a`
      background-color: var(--_openui-icon-button-secondary-bg);
      color: var(--_openui-icon-button-secondary-fg);
      border-color: var(--_openui-icon-button-secondary-border);
      box-shadow: var(--_openui-icon-button-secondary-shadow);
      &:hover {
        background-color: var(--_openui-icon-button-secondary-hover-bg);
        box-shadow: none;
      }
      &:active {
        background-color: var(--_openui-icon-button-secondary-active-bg);
      }
      &:disabled {
        background-color: var(--_openui-icon-button-secondary-disabled-bg);
        color: var(--_openui-icon-button-secondary-disabled-fg);
        box-shadow: none;
        cursor: not-allowed;
      }
    `,tertiary:o.a`
      background-color: transparent;
      color: var(--_openui-icon-button-tertiary-fg);
      &:hover {
        background-color: var(--_openui-icon-button-tertiary-hover-bg);
      }
      &:active {
        background-color: var(--_openui-icon-button-tertiary-active-bg);
        border-color: var(--_openui-icon-button-tertiary-active-border);
      }
      &:disabled {
        background-color: transparent;
        border-color: var(--_openui-icon-button-tertiary-disabled-border);
        color: var(--_openui-icon-button-tertiary-disabled-fg);
        cursor: not-allowed;
      }
    `},size:{"3-extra-small":o.a`
      width: 20px;
      height: 20px;
      --_openui-icon-button-icon-size: 10px;
      --_openui-icon-button-square-radius: ${b};
    `,"2-extra-small":o.a`
      width: 24px;
      height: 24px;
      --_openui-icon-button-icon-size: 12px;
      --_openui-icon-button-square-radius: calc(${b} - 1px);
    `,"extra-small":o.a`
      width: 28px;
      height: 28px;
      --_openui-icon-button-icon-size: 14px;
      --_openui-icon-button-square-radius: ${b};
    `,small:o.a`
      width: 32px;
      height: 32px;
      --_openui-icon-button-icon-size: 16px;
      --_openui-icon-button-square-radius: calc(${b} + 1px);
    `,medium:o.a`
      width: 36px;
      height: 36px;
      --_openui-icon-button-icon-size: 16px;
      --_openui-icon-button-square-radius: var(--openui-radius-m, 8px);
    `,large:o.a`
      width: 40px;
      height: 40px;
      min-width: 40px;
      min-height: 40px;
      font-size: 16px;
      --_openui-icon-button-icon-size: 16px;
      --_openui-icon-button-square-radius: var(--openui-radius-l, 10px);
    `},shape:{square:o.a`
      border-radius: var(--_openui-icon-button-square-radius);
    `,circle:o.a`
      border-radius: var(--openui-radius-full, 9999px);
    `},tone:{default:o.a`
      --_openui-icon-button-primary-bg: var(
        --openui-interactive-accent-default,
        oklch(0.546 0.215 262.881 / 1)
      );
      --_openui-icon-button-primary-fg: var(
        --openui-text-accent-primary,
        oklch(0.994 0 89.876 / 1)
      );
      --_openui-icon-button-primary-shadow: ${f};
      --_openui-icon-button-primary-hover-bg: var(
        --openui-interactive-accent-hover,
        oklch(0.546 0.215 262.881 / 0.8)
      );
      --_openui-icon-button-primary-active-bg: var(
        --openui-interactive-accent-pressed,
        oklch(0.546 0.215 262.881 / 1)
      );
      --_openui-icon-button-primary-disabled-bg: var(
        --openui-interactive-accent-disabled,
        oklch(0.546 0.215 262.881 / 0.4)
      );
      --_openui-icon-button-secondary-bg: transparent;
      --_openui-icon-button-secondary-fg: ${k};
      --_openui-icon-button-secondary-border: ${q};
      --_openui-icon-button-secondary-shadow: ${f};
      --_openui-icon-button-secondary-hover-bg: ${c};
      --_openui-icon-button-secondary-active-bg: ${c};
      --_openui-icon-button-secondary-disabled-bg: transparent;
      --_openui-icon-button-secondary-disabled-fg: ${$};
      --_openui-icon-button-tertiary-fg: ${k};
      --_openui-icon-button-tertiary-hover-bg: ${c};
      --_openui-icon-button-tertiary-active-bg: ${c};
      --_openui-icon-button-tertiary-active-border: ${q};
      --_openui-icon-button-tertiary-disabled-fg: ${$};
      --_openui-icon-button-tertiary-disabled-border: var(
        --openui-border-default,
        oklch(0.097 0 0 / 0.06)
      );
    `,destructive:o.a`
      --_openui-icon-button-primary-bg: var(
        --openui-interactive-destructive-accent-default,
        oklch(0.577 0.215 27.325 / 1)
      );
      --_openui-icon-button-primary-fg: var(
        --openui-text-danger-inverted-primary,
        oklch(0.982 0.009 17.303 / 1)
      );
      --_openui-icon-button-primary-shadow: none;
      --_openui-icon-button-primary-hover-bg: var(
        --openui-interactive-destructive-accent-hover,
        oklch(0.637 0.208 25.331 / 1)
      );
      --_openui-icon-button-primary-active-bg: var(
        --openui-interactive-destructive-accent-pressed,
        oklch(0.505 0.19 27.518 / 1)
      );
      --_openui-icon-button-primary-disabled-bg: var(
        --openui-interactive-destructive-accent-disabled,
        oklch(0.577 0.215 27.325 / 0.4)
      );
      --_openui-icon-button-secondary-bg: var(
        --openui-interactive-destructive-default,
        oklch(0.577 0.215 27.325 / 0.02)
      );
      --_openui-icon-button-secondary-fg: ${w};
      --_openui-icon-button-secondary-border: ${j};
      --_openui-icon-button-secondary-shadow: none;
      --_openui-icon-button-secondary-hover-bg: ${p};
      --_openui-icon-button-secondary-active-bg: ${p};
      --_openui-icon-button-secondary-disabled-bg: var(
        --openui-interactive-destructive-disabled,
        oklch(0.577 0.215 27.325 / 0.02)
      );
      --_openui-icon-button-secondary-disabled-fg: ${z};
      --_openui-icon-button-tertiary-fg: ${w};
      --_openui-icon-button-tertiary-hover-bg: ${p};
      --_openui-icon-button-tertiary-active-bg: ${p};
      --_openui-icon-button-tertiary-active-border: ${j};
      --_openui-icon-button-tertiary-disabled-fg: ${z};
      --_openui-icon-button-tertiary-disabled-border: transparent;
    `},icon:o.a`
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--_openui-icon-button-icon-size);
    height: var(--_openui-icon-button-icon-size);
  `},E=(0,h.c)((0,d.a)(),1),v=(0,h.c)((0,d.l)(),1),g=(0,E.forwardRef)((e,n)=>{let{className:t,icon:u,variant:i="primary",size:_="medium",shape:m="square",tone:x="default",asChild:N=!1,children:B,...I}=e,r=y;return(0,v.jsxs)(N?s.d:"button",{ref:n,className:(0,o.c)(r.root,r.variant[i],r.size[_],r.shape[m],r.tone[x],a.root,a.variant[i],a.size[_],a.shape[m],a.tone[x],t),...I,children:[(0,v.jsx)(s.f,{children:B}),u&&(0,v.jsx)("span",{className:(0,o.c)(r.icon,a.icon),children:u})]})});g.displayName="IconButton";
