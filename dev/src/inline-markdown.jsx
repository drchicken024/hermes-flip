// Takes the place of OpenUI's InlineMarkdownRenderer, which brings a whole Markdown engine for the title of an option card.
// The library has a small reader for bold, links and code, and that is all such a title needs.
import clsx from "clsx";
import { useContext } from "react";
import { css } from "../node_modules/@openuidev/react-components/dist/styles/css.mjs";
import { InlineTypographyContext } from "../node_modules/@openuidev/react-components/dist/components/InlineMarkdownRenderer/InlineTypography.mjs";
import { inline } from "../node_modules/@openuidev/intelligent-ui-library/dist/components/Markdown/markdownBlocks.mjs";

const root = css`
  text-align: inherit;
`;

export function InlineMarkdownRenderer({ content, typography, className }) {
  const kind = typography ?? useContext(InlineTypographyContext);
  if (!content) return null;
  return <span className={clsx(root, "openui-inline-markdown-renderer", kind && `openui-inline-markdown-renderer--typography-${kind}`, className)}>{inline(String(content))}</span>;
}
