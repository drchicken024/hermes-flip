// What this project adds to the Intelligent UI library: a street map, photos found by name, and a checkbox for lists.
// The drawing code is adapted from thesysdev/open-intelligent-ui (MIT), see src/vendor. The schemas live here so
// the checker, which runs in Node, and the widget share one definition.
import { defineComponent, reactive, tagSchemaId } from "@openuidev/react-lang";
import { z } from "zod/v4";

const nothing = () => null;

export function extras({ Photo = nothing, MapView = nothing, ListCheckbox = nothing } = {}) {
  const radius = z.union([z.enum(["sm", "md", "lg", "xl", "full"]), z.number()]);
  tagSchemaId(radius, "Radius");
  const SearchImage = defineComponent({
    name: "SearchImage",
    props: z.object({ query: z.string(), aspectRatio: z.number().optional(), radius: radius.optional(), fit: z.enum(["cover", "contain"]).optional() }),
    description: 'A real photo found on Wikipedia or Commons when the widget opens. Name the exact thing in 2 to 4 English words, best an article title: "Yehliu", "Honda Super Cub".',
    component: Photo,
  });
  const MapMarker = defineComponent({
    name: "MapMarker",
    props: z.object({ label: z.string(), lat: z.number(), lng: z.number(), category: z.string().optional(), icon: z.string().optional() }),
    description: "A place on a Map; icon is one emoji, else the pin shows its number.",
    component: nothing,
  });
  const Map = defineComponent({
    name: "Map",
    props: z.object({ markers: z.array(MapMarker.ref), route: z.boolean().optional(), selected: reactive(z.string().optional()), height: z.number().optional() }),
    description: "Street map fitted to its markers. route draws the road path in marker order; selected holds the clicked marker's label.",
    component: MapView,
  });
  const CheckItem = defineComponent({
    name: "CheckItem",
    props: z.object({ list: reactive(z.array(z.union([z.string(), z.number()]))), item: z.union([z.string(), z.number()]), label: z.string().optional(), lineThrough: z.boolean().optional() }),
    description: "A Checkbox for one item of a list in a $variable: checked while the item is in the list. For checklists: @Each(items, \"i\", CheckItem($done, i)).",
    component: ListCheckbox,
  });
  return [SearchImage, Map, MapMarker, CheckItem];
}

export const extraRules = [
  "Use SearchImage for a place, product, dish or thing with a look, and Image only with a URL the user or a tool gave. If no photo would show the subject, use none.",
  "Use Map with MapMarker for places and routes, with coordinates you looked up. The route is a car route: it may use roads closed to motorcycles.",
];
