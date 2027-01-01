import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor/devlinks";

export const devlinksHobby: HobbyItem = {
  id: "devlinks",
  title: "Devlinks",
  category: "Frontend Mentor",
  accentColor: "#633cff",
  level: "guru",
  cardDescription:
    "Organize your links and preview a personalized developer profile.",
  detailDescription: (
    <p>
      A responsive link-sharing interface built with Next.js, React, TypeScript,
      Tailwind CSS, and Motion. Users can edit and reorder links, personalize a
      profile, and preview it. Profile data is stored in the browser.
    </p>
  ),
  features: [
    "Add, edit, remove, and reorder links to supported platforms.",
    "Personalize a profile with a name and picture.",
    "Preview the profile and its links.",
    "Save profile information locally in the browser.",
  ],
  coverSrc: `${base}/preview.webp`,
  coverAlt: "Devlinks profile preview with five links",
  gallery: [
    [{ src: `${base}/preview.webp`, alt: "Devlinks profile preview" }],
    [
      {
        src: `${base}/editor.webp`,
        alt: "Devlinks link editor with example links",
      },
    ],
    [{ src: `${base}/profile.webp`, alt: "Devlinks profile details editor" }],
  ],
  technologyStackId: "devlinks",
  period: "Jan 1, 2027",
  links: [
    { href: "https://link-sharing-app-opal.vercel.app/", label: "Visit site" },
    {
      href: "https://www.frontendmentor.io/solutions/link-sharing-app-IiDAmwTjD2",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/link-sharing-app",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};
