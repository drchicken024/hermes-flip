var b=Object.defineProperty;var R=Object.getOwnPropertyDescriptor;var L=Object.getOwnPropertyNames;var P=Object.prototype.hasOwnProperty;var T=(o,r)=>{for(var t in r)b(o,t,{get:r[t],enumerable:!0})},q=(o,r,t,u)=>{if(r&&typeof r=="object"||typeof r=="function")for(let a of L(r))!P.call(o,a)&&a!==t&&b(o,a,{get:()=>r[a],enumerable:!(u=R(r,a))||u.enumerable});return o};var A=o=>q(b({},"__esModule",{value:!0}),o);var E={};T(E,{a:()=>l,b:()=>v});module.exports=A(E);var e=require("react-components-goober-modern"),d=require("lang-core-validation-cdnbbpkk"),s=require("ours-helpers"),i={root:"openui-button",icon:"openui-button-icon",variant:{primary:"openui-button--variant-primary",secondary:"openui-button--variant-secondary",tertiary:"openui-button--variant-tertiary"},size:{"extra-small":"openui-button--size-extra-small",small:"openui-button--size-small",medium:"openui-button--size-medium",large:"openui-button--size-large"},tone:{default:"openui-button--tone-default",destructive:"openui-button--tone-destructive"}},m=`
  font: var(--openui-text-label-sm, 400 14px/1.25 "Inter", sans-serif);
  letter-spacing: var(--openui-text-label-sm-letter-spacing, -0.01em);
  font-variation-settings: var(--openui-font-variation-regular, "wght" 440);
`,_="var(--openui-shadow-m, 0 4px 6px -2px oklch(0 0 0 / 0.025), 0 2px 2px -2px oklch(0 0 0 / 0.05))",p="var(--openui-highlight, oklch(0.097 0 0 / 0.04))",x="var(--openui-text-neutral-primary, oklch(0.097 0 0 / 1))",f="var(--openui-text-neutral-tertiary, oklch(0.097 0 0 / 0.2))",k="var(--openui-text-danger-primary, oklch(0.505 0.19 27.518 / 1))",$="var(--openui-text-danger-tertiary, oklch(0.808 0.103 19.571 / 1))",c="var(--openui-interactive-destructive-hover, oklch(0.577 0.215 27.325 / 0.08))",w="var(--openui-border-interactive, oklch(0.097 0 0 / 0.12))",z="var(--openui-border-danger, oklch(0.577 0.215 27.325 / 0.08))",l={root:e.a`
    box-sizing: border-box;
    font: var(--openui-text-label-default, 400 16px/1.25 "Inter", sans-serif);
    letter-spacing: var(--openui-text-label-default-letter-spacing, -0.01em);
    font-variation-settings: var(--openui-font-variation-regular, "wght" 440);
    border-radius: var(--openui-radius-l, 10px);
    border: 1px solid transparent;
    cursor: pointer;
    transition: all 0.12s ease;
    display: flex;
    gap: var(--openui-space-xs, 6px);
    align-items: center;
    :where(&) {
      svg {
        height: 1em;
        width: 1em;
      }
    }
  `,variant:{primary:e.a`
      background-color: var(--_openui-button-primary-bg);
      color: var(--_openui-button-primary-fg);
      border-color: var(--openui-border-accent, oklch(0.546 0.215 262.881 / 0.08));
      box-shadow: var(--_openui-button-primary-shadow);
      &:hover {
        background-color: var(--_openui-button-primary-hover-bg);
        box-shadow: none;
      }
      &:active {
        background-color: var(--_openui-button-primary-active-bg);
      }
      &:disabled {
        background-color: var(--_openui-button-primary-disabled-bg);
        box-shadow: none;
        cursor: not-allowed;
      }
    `,secondary:e.a`
      background-color: var(--_openui-button-secondary-bg);
      color: var(--_openui-button-secondary-fg);
      border-color: var(--_openui-button-secondary-border);
      box-shadow: var(--_openui-button-secondary-shadow);
      &:hover {
        background-color: var(--_openui-button-secondary-hover-bg);
        box-shadow: none;
      }
      &:active {
        background-color: var(--_openui-button-secondary-active-bg);
      }
      &:disabled {
        background-color: var(--_openui-button-secondary-disabled-bg);
        color: var(--_openui-button-secondary-disabled-fg);
        box-shadow: none;
        cursor: not-allowed;
      }
    `,tertiary:e.a`
      background-color: transparent;
      color: var(--_openui-button-tertiary-fg);
      &:hover {
        background-color: var(--_openui-button-tertiary-hover-bg);
      }
      &:active {
        background-color: var(--_openui-button-tertiary-active-bg);
        border-color: var(--_openui-button-tertiary-active-border);
      }
      &:disabled {
        background-color: transparent;
        border-color: var(--_openui-button-tertiary-disabled-border);
        color: var(--_openui-button-tertiary-disabled-fg);
        cursor: not-allowed;
      }
    `},size:{"extra-small":e.a`
      border-radius: var(--openui-radius-s, 6px);
      padding: calc(var(--openui-space-xs, 6px) - 1.75px) var(--openui-space-s, 8px);
      ${m}
    `,small:e.a`
      border-radius: calc(var(--openui-radius-s, 6px) + 1px);
      padding: calc(var(--openui-space-s, 8px) - 1.75px) var(--openui-space-s-m, 10px);
      ${m}
    `,medium:e.a`
      padding: calc(var(--openui-space-s, 8px) - 1px) var(--openui-space-s-m, 10px);
      border-radius: var(--openui-radius-m, 8px);
    `,large:e.a`
      padding: calc(var(--openui-space-s-m, 10px) - 1px) var(--openui-space-m, 12px);
    `},tone:{default:e.a`
      --_openui-button-primary-bg: var(
        --openui-interactive-accent-default,
        oklch(0.546 0.215 262.881 / 1)
      );
      --_openui-button-primary-fg: var(--openui-text-accent-primary, oklch(0.994 0 89.876 / 1));
      --_openui-button-primary-shadow: ${_};
      --_openui-button-primary-hover-bg: var(
        --openui-interactive-accent-hover,
        oklch(0.546 0.215 262.881 / 0.8)
      );
      --_openui-button-primary-active-bg: var(
        --openui-interactive-accent-pressed,
        oklch(0.546 0.215 262.881 / 1)
      );
      --_openui-button-primary-disabled-bg: var(
        --openui-interactive-accent-disabled,
        oklch(0.546 0.215 262.881 / 0.4)
      );
      --_openui-button-secondary-bg: transparent;
      --_openui-button-secondary-fg: ${x};
      --_openui-button-secondary-border: ${w};
      --_openui-button-secondary-shadow: ${_};
      --_openui-button-secondary-hover-bg: ${p};
      --_openui-button-secondary-active-bg: ${p};
      --_openui-button-secondary-disabled-bg: transparent;
      --_openui-button-secondary-disabled-fg: ${f};
      --_openui-button-tertiary-fg: ${x};
      --_openui-button-tertiary-hover-bg: ${p};
      --_openui-button-tertiary-active-bg: ${p};
      --_openui-button-tertiary-active-border: ${w};
      --_openui-button-tertiary-disabled-fg: ${f};
      --_openui-button-tertiary-disabled-border: var(
        --openui-border-default,
        oklch(0.097 0 0 / 0.06)
      );
    `,destructive:e.a`
      --_openui-button-primary-bg: var(
        --openui-interactive-destructive-accent-default,
        oklch(0.577 0.215 27.325 / 1)
      );
      --_openui-button-primary-fg: var(
        --openui-text-danger-inverted-primary,
        oklch(0.982 0.009 17.303 / 1)
      );
      --_openui-button-primary-shadow: none;
      --_openui-button-primary-hover-bg: var(
        --openui-interactive-destructive-accent-hover,
        oklch(0.637 0.208 25.331 / 1)
      );
      --_openui-button-primary-active-bg: var(
        --openui-interactive-destructive-accent-pressed,
        oklch(0.505 0.19 27.518 / 1)
      );
      --_openui-button-primary-disabled-bg: var(
        --openui-interactive-destructive-accent-disabled,
        oklch(0.577 0.215 27.325 / 0.4)
      );
      --_openui-button-secondary-bg: var(
        --openui-interactive-destructive-default,
        oklch(0.577 0.215 27.325 / 0.02)
      );
      --_openui-button-secondary-fg: ${k};
      --_openui-button-secondary-border: ${z};
      --_openui-button-secondary-shadow: none;
      --_openui-button-secondary-hover-bg: ${c};
      --_openui-button-secondary-active-bg: ${c};
      --_openui-button-secondary-disabled-bg: var(
        --openui-interactive-destructive-disabled,
        oklch(0.577 0.215 27.325 / 0.02)
      );
      --_openui-button-secondary-disabled-fg: ${$};
      --_openui-button-tertiary-fg: ${k};
      --_openui-button-tertiary-hover-bg: ${c};
      --_openui-button-tertiary-active-bg: ${c};
      --_openui-button-tertiary-active-border: ${z};
      --_openui-button-tertiary-disabled-fg: ${$};
      --_openui-button-tertiary-disabled-border: transparent;
    `},icon:e.a`
    display: inline-flex;
  `},C=(0,s.c)((0,d.a)(),1),N=(0,s.c)((0,d.l)(),1),D=o=>o!=null&&o!==!1&&o!=="",v=(0,C.forwardRef)(({children:o,variant:r="primary",size:t="medium",iconLeft:u,iconRight:a,className:j,tone:g="default",...B},I)=>{let n=l,y=h=>D(h)?(0,N.jsx)("span",{className:(0,e.c)(n.icon,i.icon),children:h}):null;return(0,N.jsxs)("button",{ref:I,className:(0,e.c)(n.root,n.variant[r],n.size[t],n.tone[g],i.root,i.variant[r],i.size[t],i.tone[g],j),...B,children:[y(u),o,y(a)]})});v.displayName="Button";
