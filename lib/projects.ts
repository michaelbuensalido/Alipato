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
    summary: "Explore Ultimate Livelihood online.",
    image: "/images/ultimate-livelihood.png",
    href: "https://ultimatelivelihood.com",
    tint: "#FBEFD9",
  },
  {
    title: "Miki Cabagan",
    category: "Client Website",
    summary:
      "A fresh miki noodle website with pricing, cooking guide and Messenger ordering.",
    image: "/images/miki-cabagan.png",
    href: "https://www.mikicabagan.com",
    tint: "#F6DCD8",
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
