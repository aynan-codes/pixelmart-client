import type { Metadata } from "next";
import ExploreProducts from "./ExploreProducts";

export const metadata: Metadata = {
  title: "Explore Products",
  description: "Explore digital products on PixelMart.",
};

export default function ExplorePage() {
  return <ExploreProducts />;
}