import Slide01Cover from "./Slide01Cover";
import Slide02Company from "./Slide02Company";
import Slide03Platform from "./Slide03Platform";
import Slide04FrontApp from "./Slide04FrontApp";
import Slide05Formats from "./Slide05Formats";
import Slide06POS from "./Slide06POS";
import Slide07Backoffice from "./Slide07Backoffice";
import Slide08Features from "./Slide08Features";
import Slide09Deployment from "./Slide09Deployment";
import Slide10CTA from "./Slide10CTA";

export type SlideMeta = {
  id: number;
  title: string;
  Component: React.ComponentType;
};

export const slides: SlideMeta[] = [
  { id: 1, title: "Cover", Component: Slide01Cover },
  { id: 2, title: "Company Overview", Component: Slide02Company },
  { id: 3, title: "Platform Overview", Component: Slide03Platform },
  { id: 4, title: "Player Front App", Component: Slide04FrontApp },
  { id: 5, title: "Lottery Formats", Component: Slide05Formats },
  { id: 6, title: "POS / Retail", Component: Slide06POS },
  { id: 7, title: "Backoffice", Component: Slide07Backoffice },
  { id: 8, title: "Key Features", Component: Slide08Features },
  { id: 9, title: "Deployment", Component: Slide09Deployment },
  { id: 10, title: "Call to Action", Component: Slide10CTA },
];

export const TOTAL = slides.length;
