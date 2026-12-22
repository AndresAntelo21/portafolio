import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor/connect-four";
const screens = [
  {
    name: "game",
    alt: "Connect Four match with red and yellow discs and a turn timer",
  },
  {
    name: "menu",
    alt: "Menu with options to play against the CPU or another player",
  },
  { name: "rules", alt: "Connect Four objective and game rules" },
  { name: "win", alt: "Player 1 wins with four red discs in a diagonal line" },
];

export const connectFourHobby: HobbyItem = {
  id: "connect-four-game",
  title: "Connect Four Game",
  category: "Frontend Mentor",
  accentColor: "#7945FF",
  level: "advanced",
  cardDescription:
    "Play against the CPU or a friend on the same device. Each turn gives you 30 seconds to place a disc and line up four in a row.",
  detailDescription: (
    <p>
      I built this game with React and TypeScript. After each move, the game
      checks for matching discs in both directions along the row, column, and
      two diagonals. The CPU uses the same checks to find a winning move or
      block its opponent.
    </p>
  ),
  features: [
    "Choose between a CPU opponent and local two-player matches.",
    "Track each turn with a 30-second countdown.",
    "Pause a match, resume it, or restart from the game menu.",
    "See the winning discs highlighted and keep score across rounds.",
  ],
  coverSrc: base + "/cover.webp",
  coverAlt: screens[0].alt,
  gallery: [
    ...screens.map(({ name, alt }) => [
      { src: base + "/" + name + ".webp", alt },
    ]),
    screens.map(({ name, alt }) => ({
      src: base + "/mobile-" + name + ".webp",
      alt: "Mobile: " + alt,
    })),
  ],
  technologyStackId: "connect-four-game",
  period: "Dec 21, 2026",
  links: [
    { href: "https://connect-four-game-weld.vercel.app/", label: "Visit site" },
    {
      href: "https://www.frontendmentor.io/solutions/connect-four-game-with-react-54y8_RNiuo",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/connect-four-game",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};
