import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor";
const cover = base + "/browser-extensions-all.webp";
const filters = ["All", "Active", "Inactive"];
const themes = ["Dark", "Light"];
function screenshot(theme: string, filter: string, mobile = false) {
  const name =
    (mobile ? "mobile-" : "") +
    theme.toLowerCase() +
    "-" +
    filter.toLowerCase();
  return {
    src: name === "dark-all" ? cover : base + "/extensions/" + name + ".webp",
    alt: [
      mobile ? "Mobile" : "Desktop",
      theme + " mode",
      filter + " extensions",
    ].join(", "),
  };
}
const gallery = [
  ...filters.flatMap((filter) =>
    themes.map((theme) => [screenshot(theme, filter)]),
  ),
  ...themes.map((theme) =>
    filters.map((filter) => screenshot(theme, filter, true)),
  ),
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
