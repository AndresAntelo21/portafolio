import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor/kanban";
const screens = [
  { name: "board", alt: "Platform Launch board with task columns" },
  { name: "task", alt: "Task details and subtasks" },
  { name: "new", alt: "Create a new task" },
];

export const kanbanHobby: HobbyItem = {
  id: "kanban-task-management",
  title: "Kanban Task Management",
  category: "Frontend Mentor",
  accentColor: "#635fc7",
  level: "guru",
  cardDescription:
    "Organize tasks across boards and columns, track subtasks, and move cards with drag and drop.",
  detailDescription: (
    <p>
      I built this responsive Kanban app with Next.js, React, TypeScript, and
      Tailwind CSS. Boards, tasks, and theme preferences are stored in the
      browser. Drag and drop lets users move tasks between columns.
    </p>
  ),
  features: [
    "Create and edit boards, columns, tasks, and subtasks.",
    "Move tasks between columns with drag and drop.",
    "Switch between light and dark themes.",
    "Keep boards and preferences in browser storage.",
  ],
  coverSrc: base + "/cover.webp",
  coverAlt: "Kanban board in light and dark themes",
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
      alt: "Mobile: " + alt,
    })),
  ],
  technologyStackId: "kanban-task-management",
  period: "Jan 1, 2027",
  links: [
    {
      href: "https://kanban-task-management-web-app-sigma.vercel.app/",
      label: "Visit site",
    },
    {
      href: "https://www.frontendmentor.io/solutions/responsive-kanban-app-with-nextjs-typescript-and-drag-and-drop-ewcK-Ldet7",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/kanban-task-management-web-app",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};
