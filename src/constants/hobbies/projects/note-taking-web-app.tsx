import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor/notes";
const screens = [
  { name: "all", alt: "All notes sorted by last edit" },
  { name: "travel", alt: "Japan Travel Planning in the note editor" },
  { name: "tags", alt: "Notes filtered by the React tag" },
  { name: "settings", alt: "Notes appearance settings" },
];

export const notesHobby: HobbyItem = {
  id: "note-taking-web-app",
  title: "Note-Taking Web App",
  category: "Frontend Mentor",
  accentColor: "#335CFF",
  level: "advanced",
  cardDescription:
    "Write notes, organize them with tags, and search by title, content, or tag. Archive notes to keep your workspace focused.",
  detailDescription: (
    <p>
      I built Notes with Astro, JavaScript, Tailwind CSS, and custom CSS, using
      Motion for transitions. On desktop, the note list and editor sit side by
      side. On mobile, each view gets the full screen. Notes and preferences
      stay in the current browser through localStorage.
    </p>
  ),
  features: [
    "Create, edit, archive, restore, and delete notes.",
    "Filter by tag or search across titles, tags, and note content.",
    "Choose from three fonts and light, dark, or system themes.",
    "Keep notes and preferences in a local account on this browser.",
  ],
  coverSrc: base + "/cover.webp",
  coverAlt: screens[0].alt,
  gallery: [
    ...screens.map(({ name, alt }) => [
      {
        src: base + "/" + name + ".webp",
        darkSrc: base + "/" + name + "-dark.webp",
        alt,
      },
    ]),
    screens.map(({ name, alt }) => ({
      src: base + "/mobile-" + name + ".webp",
      darkSrc: base + "/mobile-" + name + "-dark.webp",
      alt: name === "tags" ? "Mobile tag list" : "Mobile: " + alt,
    })),
  ],
  technologyStackId: "note-taking-web-app",
  period: "Dec 23 - Dec 26, 2026",
  links: [
    {
      href: "https://note-taking-web-app-eight-alpha.vercel.app/",
      label: "Visit site",
    },
    {
      href: "https://www.frontendmentor.io/solutions/responsive-note-taking-app-with-astro-tailwind-css-and-motion-SgLVxda5TO",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/note-taking-web-app",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};
