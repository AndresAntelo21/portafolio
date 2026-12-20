import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor/age-calculator";
const states = [
  { name: "result", alt: "Age calculated in years, months, and days" },
  { name: "empty", alt: "Empty birth date form" },
  { name: "invalid", alt: "Validation error for April 31" },
];

export const ageCalculatorAppHobby: HobbyItem = {
  id: "age-calculator-app",
  title: "Age Calculator App",
  category: "Frontend Mentor",
  accentColor: "#854DFF",
  level: "junior",
  cardDescription:
    "Enter a birth date to see your age in years, months, and days. The calculator checks for missing fields, impossible dates, and future birthdays.",
  detailDescription: (
    <p>
      I built this Frontend Mentor challenge with React and TypeScript. The
      trickiest part was counting full months when a birthday falls on the 29th,
      30th, or 31st. For shorter months, the calculator uses the last day of the
      month before counting the remaining days.
    </p>
  ),
  features: [
    "Calculate age in calendar years, months, and days.",
    "Handle leap years and months of different lengths.",
    "Show validation messages next to the relevant date fields.",
    "Announce results and errors to screen readers.",
    "Adapt the form and results to desktop and mobile screens.",
  ],
  coverSrc: base + "/cover.webp",
  coverAlt: "Age calculator showing 28 years, 8 months, and 8 days",
  gallery: [
    ...states.map(({ name, alt }) => [
      { src: base + "/" + name + ".webp", alt },
    ]),
    states.map(({ name, alt }) => ({
      src: base + "/mobile-" + name + ".webp",
      alt: "Mobile: " + alt,
    })),
  ],
  technologyStackId: "age-calculator-app",
  period: "Dec 20, 2026",
  links: [
    {
      href: "https://age-calculator-app-two-tau.vercel.app/",
      label: "Visit site",
    },
    {
      href: "https://www.frontendmentor.io/solutions/age-calculator-with-react-typescript-and-tailwind-css-FEC_wJbFv4",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/age-calculator-app",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};
