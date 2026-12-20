import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor/tech-conference";
const pages = [
  { name: "home", alt: "DevHorizon conference overview and featured keynote" },
  {
    name: "schedule",
    alt: "Three-day schedule with track filters and saved talks",
  },
  { name: "speakers", alt: "Speaker portraits and session titles" },
];

export const techConferenceHobby: HobbyItem = {
  id: "tech-conference-site",
  title: "Tech Conference Site",
  category: "Frontend Mentor",
  accentColor: "#D1FF66",
  level: "intermediate",
  cardDescription:
    "Explore the DevHorizon speaker lineup, filter talks by day and track, and build a personal schedule for the three-day conference.",
  detailDescription: (
    <p>
      I built DevHorizon with React and TypeScript. The schedule keeps its day
      and track filters in the URL, so attendees can share a filtered view or
      return to it after exploring a speaker profile.
    </p>
  ),
  features: [
    "Browse the keynote, conference tracks, and featured speakers.",
    "Combine track filters to find talks across multiple topics.",
    "Save talks and switch to My Schedule to see the selected sessions.",
    "Open a speaker profile to read about the speaker and their talk.",
  ],
  coverSrc: base + "/cover.webp",
  coverAlt: "DevHorizon conference homepage with keynote speaker Elena Vasquez",
  gallery: [
    ...pages.map(({ name, alt }) => [
      { src: base + "/" + name + ".webp", alt },
    ]),
    pages.map(({ name, alt }) => ({
      src: base + "/mobile-" + name + ".webp",
      alt: "Mobile: " + alt,
    })),
  ],
  technologyStackId: "tech-conference-site",
  period: "Dec 20, 2026",
  links: [
    {
      href: "https://tech-conference-site-smoky.vercel.app/",
      label: "Visit site",
    },
    {
      href: "https://www.frontendmentor.io/solutions/tech-conference-site-with-react-typescript-and-tailwind-_td_mhldnU",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/tech-conference-site",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};
