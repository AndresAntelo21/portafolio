import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor/space-tourism";
const pages = [
  { name: "home", alt: "Space Tourism homepage with Earth seen from orbit" },
  {
    name: "destination",
    alt: "Moon travel guide with distance and travel time",
  },
  { name: "crew", alt: "Crew profile for Commander Douglas Hurley" },
  { name: "technology", alt: "Launch vehicle overview and rocket liftoff" },
];

export const spaceTourismHobby: HobbyItem = {
  id: "space-tourism-multi-page-website",
  title: "Space Tourism Website",
  category: "Frontend Mentor",
  accentColor: "#D0D6F9",
  level: "intermediate",
  cardDescription:
    "Compare travel times to four destinations, meet the crew, and explore the technology behind a space launch.",
  detailDescription: (
    <p>
      I built this four-page travel guide with React, TypeScript, and CSS. Each
      destination, crew member, and piece of technology has its own URL, so
      visitors can share a specific view. I used Motion for transitions and
      respected the visitor's reduced motion preference.
    </p>
  ),
  features: [
    "Compare distances and travel times for the Moon, Mars, Europa, and Titan.",
    "Browse crew portraits, roles, and biographies.",
    "Explore the launch vehicle, spaceport, and space capsule.",
    "Navigate with a collapsible menu on smaller screens.",
  ],
  coverSrc: base + "/cover.webp",
  coverAlt: pages[0].alt,
  gallery: [
    ...pages.map(({ name, alt }) => [
      { src: base + "/" + name + ".webp", alt },
    ]),
    pages.map(({ name, alt }) => ({
      src: base + "/mobile-" + name + ".webp",
      alt: "Mobile: " + alt,
    })),
  ],
  technologyStackId: "space-tourism-multi-page-website",
  period: "Dec 21, 2026",
  links: [
    {
      href: "https://space-tourism-multi-page-website-bay-ten.vercel.app/",
      label: "Visit site",
    },
    {
      href: "https://www.frontendmentor.io/solutions/space-tourism-website-with-react-YFWXwqvcdj",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/space-tourism-multi-page-website",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};
