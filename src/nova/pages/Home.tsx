import { Hero } from "../sections/home/Hero";
import { Ticker } from "../sections/home/Ticker";
import { Featured } from "../sections/home/Featured";
import { StickyShowcase } from "../sections/home/StickyShowcase";
import { NewTechnology } from "../sections/home/NewTechnology";
import { Manifesto } from "../sections/home/Manifesto";
import { CategoryStage } from "../sections/home/CategoryStage";
import { Selection } from "../sections/home/Selection";
import { EditorialClose } from "../sections/home/EditorialClose";
import { RecentlyViewed } from "../sections/shared/RecentlyViewed";

/**
 * Section rhythm is the point: full-bleed → hairline → editorial → sticky →
 * horizontal → paper → typography → grid → full-bleed. No two neighbours share
 * a shape.
 */
export function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Featured />
      <StickyShowcase />
      <NewTechnology />
      <Manifesto />
      <CategoryStage />
      <Selection />
      <RecentlyViewed />
      <EditorialClose />
    </>
  );
}
