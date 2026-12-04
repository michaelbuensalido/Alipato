export type Project = {
  title: string;
  category: string;
  summary: string;
  image: string;
  href: string;
  /** Pastel backdrop behind the screenshot. */
  tint: string;
};

export const projects: Project[] = [
  {
    title: "Ultimate Livelihood",
    category: "Client Website",
    summary: "Our first client website. Explore Ultimate Livelihood online.",
    image: "/images/ultimate-livelihood.png",
    href: "https://ultimatelivelihood.com",
    tint: "#FBEFD9",
  },
  {
    title: "Bull's Restaurant",
    category: "Business Website",
    summary:
      "A restaurant website with the menu, location and reservations a tap away.",
    image: "/images/restaurant.png",
    href: "#",
    tint: "#D7F3DA",
  },
  {
    title: "Linea Architects",
    category: "Portfolio Website",
    summary:
      "A minimal interior and architecture portfolio with a calm, editorial layout.",
    image: "/images/interior.png",
    href: "#",
    tint: "#FBEFD9",
  },
  {
    title: "Electria",
    category: "Business Website",
    summary:
      "A service business website that turns visitors into quote requests.",
    image: "/images/electric.png",
    href: "#",
    tint: "#FFDCCB",
  },
];
