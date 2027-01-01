import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor/mood-tracker";

export const moodTrackerHobby: HobbyItem = {
  id: "mood-tracker",
  title: "Mood Tracker",
  category: "Frontend Mentor",
  accentColor: "#4865db",
  level: "advanced",
  cardDescription:
    "Track daily moods and sleep, and explore your progress over time.",
  detailDescription: (
    <p>
      A full-stack mood tracking app built for a Frontend Mentor challenge with
      React, Tailwind CSS, NestJS, and Supabase. It brings together account
      access, personalization, daily check-ins, and a mood chart.
    </p>
  ),
  features: [
    "Create an account and sign in to your personal space.",
    "Record daily moods and sleep.",
    "Personalize your profile and explore your mood history in a chart.",
    "Use the responsive interface across devices.",
  ],
  coverSrc: `${base}/overview.webp`,
  coverAlt: "Mood Tracker dashboard and sleep trends",
  gallery: [
    [
      {
        src: `${base}/overview.webp`,
        alt: "Mood Tracker dashboard and sleep trends",
      },
    ],
    [{ src: `${base}/settings.webp`, alt: "Mood Tracker profile settings" }],
    [{ src: `${base}/login.webp`, alt: "Mood Tracker login screen" }],
    [
      {
        src: `${base}/signup.webp`,
        alt: "Mood Tracker account creation screen",
      },
    ],
  ],
  technologyStackId: "mood-tracker",
  period: "Dec 31, 2026",
  links: [
    {
      href: "https://mood-tracker-frontend-silk.vercel.app/",
      label: "Visit site",
    },
    {
      href: "https://www.frontendmentor.io/solutions/full-stack-mood-tracker-with-react-nestjs-and-supabase-xM6EiOaefH",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/mood-tracker-frontend",
      label: "Frontend GitHub",
      icon: <SiGithub />,
    },
    {
      href: "https://github.com/AndresAntelo21/mood-tracker-backend",
      label: "Backend GitHub",
      icon: <SiGithub />,
    },
  ],
};
