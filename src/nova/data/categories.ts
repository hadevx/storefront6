import type { Category, CategoryId } from "../types";
import { IMG } from "./images";

export const CATEGORIES: Category[] = [
  {
    id: "smartphones",
    name: "Smartphones",
    line: "Pocket-sized supercomputers, chosen for the ones that still surprise us.",
    image: IMG.phoneNeon,
    index: "01",
  },
  {
    id: "laptops",
    name: "Laptops",
    line: "Machines that disappear into the work. Silent, fast, all day.",
    image: IMG.laptopGlow,
    index: "02",
  },
  {
    id: "tablets",
    name: "Tablets",
    line: "The surface between thinking and making.",
    image: IMG.tabletStylus,
    index: "03",
  },
  {
    id: "audio",
    name: "Audio",
    line: "Rooms built out of silence. Then filled, precisely.",
    image: IMG.overEarSilver,
    index: "04",
  },
  {
    id: "gaming",
    name: "Gaming",
    line: "Frames, latency, and the long night. Engineered for both.",
    image: IMG.gamingRoom,
    index: "05",
  },
  {
    id: "cameras",
    name: "Cameras",
    line: "Instruments for people who look twice.",
    image: IMG.dslrLenses,
    index: "06",
  },
  {
    id: "smart-home",
    name: "Smart Home",
    line: "Technology that earns its place on the shelf.",
    image: IMG.speakerFabric,
    index: "07",
  },
  {
    id: "accessories",
    name: "Accessories",
    line: "The small decisions that finish a setup.",
    image: IMG.keycaps,
    index: "08",
  },
];

export const CATEGORY_MAP: Record<CategoryId, Category> = CATEGORIES.reduce(
  (acc, c) => ({ ...acc, [c.id]: c }),
  {} as Record<CategoryId, Category>,
);

export function categoryName(id: CategoryId) {
  return CATEGORY_MAP[id]?.name ?? id;
}
