// Stands in for zod inside a widget. The components describe their arguments with zod, but a widget gets those
// descriptions ready-made, so all it needs from a description is to exist and to name its fields. Saves 190 KB per widget.
function schema(type, def = {}) {
  const made = { _zod: { def: { type, ...def } }, ...(def.shape && { shape: def.shape }), ...(def.element && { element: def.element }), ...(def.options && { options: def.options }) };
  for (const wrap of ["optional", "nullable", "default", "catch"]) made[wrap] = () => schema(wrap, { innerType: made });
  for (const same of ["describe", "meta", "min", "max", "int", "refine", "strict", "loose"]) made[same] = () => made;
  return made;
}
export const object = (shape) => schema("object", { shape });
const kind = (type) => () => schema(type);
export const z = { object, string: kind("string"), number: kind("number"), boolean: kind("boolean"), any: kind("any"), unknown: kind("unknown"), enum: kind("enum"), union: (options) => schema("union", { options }), array: (element) => schema("array", { element }), record: kind("record"), literal: kind("literal"), tuple: kind("tuple"), lazy: kind("lazy"), null: kind("null") };
export const literal = z.literal;
export const registry = () => { const made = { add: () => made, get() {}, has: () => false }; return made; };
export const globalRegistry = registry();
export const clone = (made) => made;
export const toJSONSchema = () => ({});
