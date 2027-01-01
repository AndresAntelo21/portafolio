import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor/hangman-game";
const screens = [
  { name: "game", alt: "Hangman game in progress in the animals category" },
  { name: "menu", alt: "The Hangman Game main menu" },
  { name: "categories", alt: "Choose a category for the Hangman game" },
  { name: "rules", alt: "Instructions explaining how to play Hangman" },
  { name: "pause", alt: "Hangman game pause menu" },
];

export const hangmanGameHobby: HobbyItem = {
  id: "hangman-game",
  title: "The Hangman Game",
  category: "Frontend Mentor",
  accentColor: "#8c7aff",
  level: "advanced",
  cardDescription:
    "Choose a category and guess the hidden word before your health runs out.",
  detailDescription: (
    <p>
      A responsive Hangman game built with Astro, Tailwind CSS, and Vite for a
      Frontend Mentor challenge. Players choose a category and guess a randomly
      selected word using an on-screen or physical keyboard.
    </p>
  ),
  features: [
    "Choose from six categories and play with randomly selected words.",
    "Guess letters before eight incorrect attempts run out.",
    "Pause, resume, choose another category, or quit a game.",
    "Navigate the responsive game using a keyboard or touch screen.",
  ],
  coverSrc: `${base}/game.webp`,
  coverAlt: screens[0].alt,
  gallery: screens.map(({ name, alt }) => [
    { src: `${base}/${name}.webp`, alt },
  ]),
  technologyStackId: "hangman-game",
  period: "Jan 1, 2027",
  links: [
    { href: "https://hangman-game-omega-ten.vercel.app/", label: "Visit site" },
    {
      href: "https://www.frontendmentor.io/solutions/responsive-hangman-game-built-with-astro-JMdcX6zqdH",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/hangman-game",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};
