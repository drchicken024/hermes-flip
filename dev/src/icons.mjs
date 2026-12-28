// The icons of a widget: only the ones it uses, handed over when it starts.
import { createLucideIcon } from "lucide-react";
import { spellings } from "../../skills/flip/lib/spellings.mjs";

const icons = new Map();
export const setIcons = (drawings) => Object.entries(drawings).forEach(([name, drawing]) => icons.set(name, createLucideIcon(name, drawing)));
export const getIconImport = (name) => {
  const hit = spellings(name).find((n) => icons.has(n));
  if (!hit) window.__oui.icons.add(name);
  return hit ? async () => ({ default: icons.get(hit) }) : null;
};
export const isLucideIconName = (name) => icons.has(name);
