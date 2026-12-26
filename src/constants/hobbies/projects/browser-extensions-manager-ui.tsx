import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor";
const cover = base + "/browser-extensions-all.webp";
const filters = ["All", "Active", "Inactive"];
function screenshot(filter: string, mobile = false) {
  const prefix = base + "/extensions/" + (mobile ? "mobile-" : "");
  const suffix = "-" + filter.toLowerCase() + ".webp";
  return {
    src: prefix + "light" + suffix,
    darkSrc: !mobile && filter === "All" ? cover : prefix + "dark" + suffix,
    alt: (mobile ? "Mobile" : "Desktop") + ", " + filter + " extensions",
  };
}
const gallery = [
  ...filters.map((filter) => [screenshot(filter)]),
  filters.map((filter) => screenshot(filter, true)),
];

export const browserExtensionsHobby: HobbyItem = {
  id: "browser-extensions-manager-ui",
  title: "Browser Extensions Manager UI",
  category: "Frontend Mentor",
  accentColor: "#F25C54",
  level: "junior",
  cardDescription:
    "Manage a sample collection of browser extensions in a responsive dashboard with status filters and light and dark themes.",
  detailDescription: (
    <p>
      I built this Frontend Mentor challenge with React and TypeScript. Each
      extension has its own card with a status switch and a remove button. The
      list updates as you make changes, so turning off an extension in the
      Active view moves it to the Inactive view immediately.
    </p>
  ),
  features: [
    "Filter extensions by status or view the full collection.",
    "Enable, disable, or remove individual extensions.",
    "See a message when no extensions match the selected filter.",
    "Switch between light and dark themes and keep your preference across visits.",
    "Browse a grid that adapts from one to three columns as the screen gets wider.",
  ],
  coverSrc: cover,
  homeCover: {
    src: base + "/extensions/cover.webp",
    alt: "Browser Extensions Manager in light mode on the left and dark mode on the right",
  },
  gallery,
  coverAlt:
    "Dark dashboard showing twelve extension cards with status switches and removal controls",
  technologyStackId: "browser-extensions-manager-ui",
  period: "Nov 15 - Dec 19, 2026",
  links: [
    {
      href: "https://browser-extension-manager-ui-pi-one.vercel.app/",
      label: "Visit site",
    },
    {
      href: "https://www.frontendmentor.io/solutions/browser-extensions-manager-ui-with-react-typescript-and-tailwind-css-LHw1cli5C4",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/browser-extension-manager-ui",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};
