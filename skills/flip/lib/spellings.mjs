/** The spellings accepted for an icon name: "MapPin", "map pin" and "map-pin" are one icon. */
export const spellings = (name) => {
  const base = name.trim().replace(/[\s_]+/g, "-").replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2").replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  return [name, base, base.replace(/([a-z])(\d)/g, "$1-$2"), base.replace(/(\d)(?=\d)/g, "$1-")];
};
