import { useField, useFieldName } from "../node_modules/@openuidev/intelligent-ui-library/dist/lib/controls.mjs";
import { Checkbox } from "../node_modules/@openuidev/intelligent-ui-library/dist/components/Checkbox/Checkbox.mjs";

/** The library's checkbox, on or off as its item is in the list or not. */
export function CheckItem({ props, statementId }) {
  const field = useField(useFieldName(props.label, statementId, "CheckItem"), props.list);
  const list = Array.isArray(field.value) ? field.value : [];
  const set = (on) => field.setValue(on ? [...list, props.item] : list.filter((item) => item !== props.item));
  return <Checkbox label={String(props.label ?? props.item)} checked={list.includes(props.item)} onChange={set} lineThrough={props.lineThrough} />;
}
