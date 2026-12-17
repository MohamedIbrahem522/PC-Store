// Local, original placeholder artwork for the demo catalogue.
// The demo data used to hotlink product photos from a third-party site that
// blocks requests coming from another origin, so every card showed a broken
// image. These icons ship with the app instead.
const ICON_BY_CATEGORY = {
  Motherboard: "motherboard",
  "Graphic Card": "graphic-card",
  Processors: "processor",
  Cases: "case",
  SSD: "ssd",
  Ram: "ram",
  Monitors: "monitor",
  "Fans and Coolers": "cooler"
};

export const placeholderFor = category =>
  `/img/placeholder-${ICON_BY_CATEGORY[category] || "generic"}.svg`;

export default placeholderFor;
