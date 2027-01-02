import type { IconType } from "react-icons";
import { FaCss3Alt, FaReact } from "react-icons/fa";
import {
  SiAstro,
  SiJavascript,
  SiNestjs,
  SiNextdotjs,
  SiReactrouter,
  SiTailwindcss,
  SiSupabase,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { getProjectToolIconSrc } from "@/constants/project-tool-icons";

export type HobbyTechnologyStackId =
  | "kanban-task-management"
  | "devlinks"
  | "hangman-game"
  | "mood-tracker"
  | "weather-now"
  | "audiophile-ecommerce"
  | "note-taking-web-app"
  | "connect-four-game"
  | "space-tourism-multi-page-website"
  | "tech-conference-site"
  | "browser-extensions-manager-ui"
  | "url-shortening-api-landing"
  | "age-calculator-app";

export type HobbyTechnologyDefinition = {
  title: string;
  cardIcon: IconType;
  iconSrc?: string;
};

const defineTechnology = (
  title: string,
  cardIcon: IconType,
): HobbyTechnologyDefinition => ({
  title,
  cardIcon,
  iconSrc: getProjectToolIconSrc(title),
});

export const HOBBY_TECHNOLOGY_STACKS: Record<
  HobbyTechnologyStackId,
  HobbyTechnologyDefinition[]
> = {
  "kanban-task-management": [
    defineTechnology("Next.js", SiNextdotjs),
    defineTechnology("React", FaReact),
    defineTechnology("TypeScript", SiTypescript),
    defineTechnology("Tailwind CSS", SiTailwindcss),
  ],
  devlinks: [
    defineTechnology("Next.js", SiNextdotjs),
    defineTechnology("React", FaReact),
    defineTechnology("TypeScript", SiTypescript),
    defineTechnology("Tailwind CSS", SiTailwindcss),
  ],
  "hangman-game": [
    defineTechnology("Astro", SiAstro),
    defineTechnology("JavaScript", SiJavascript),
    defineTechnology("Tailwind CSS", SiTailwindcss),
    defineTechnology("Vite", SiVite),
  ],
  "mood-tracker": [
    defineTechnology("React", FaReact),
    defineTechnology("Tailwind CSS", SiTailwindcss),
    defineTechnology("Nest.js", SiNestjs),
    defineTechnology("Supabase", SiSupabase),
  ],
  "weather-now": [
    defineTechnology("React", FaReact),
    defineTechnology("TypeScript", SiTypescript),
    defineTechnology("Tailwind CSS", SiTailwindcss),
    defineTechnology("Vite", SiVite),
  ],
  "audiophile-ecommerce": [
    defineTechnology("Next.js", SiNextdotjs),
    defineTechnology("React", FaReact),
    defineTechnology("TypeScript", SiTypescript),
    defineTechnology("Tailwind CSS", SiTailwindcss),
  ],
  "note-taking-web-app": [
    defineTechnology("Astro", SiAstro),
    defineTechnology("JavaScript", SiJavascript),
    defineTechnology("Tailwind CSS", SiTailwindcss),
    defineTechnology("CSS", FaCss3Alt),
  ],
  "connect-four-game": [
    defineTechnology("React", FaReact),
    defineTechnology("TypeScript", SiTypescript),
    defineTechnology("Tailwind CSS", SiTailwindcss),
    defineTechnology("Vite", SiVite),
  ],
  "space-tourism-multi-page-website": [
    defineTechnology("React", FaReact),
    defineTechnology("TypeScript", SiTypescript),
    defineTechnology("CSS", FaCss3Alt),
    defineTechnology("React Router", SiReactrouter),
    defineTechnology("Vite", SiVite),
  ],
  "tech-conference-site": [
    defineTechnology("React", FaReact),
    defineTechnology("TypeScript", SiTypescript),
    defineTechnology("Tailwind CSS", SiTailwindcss),
    defineTechnology("React Router", SiReactrouter),
    defineTechnology("Vite", SiVite),
  ],
  "browser-extensions-manager-ui": [
    defineTechnology("React", FaReact),
    defineTechnology("TypeScript", SiTypescript),
    defineTechnology("Tailwind CSS", SiTailwindcss),
    defineTechnology("Vite", SiVite),
  ],
  "url-shortening-api-landing": [
    defineTechnology("React", FaReact),
    defineTechnology("JavaScript", SiJavascript),
    defineTechnology("Tailwind CSS", SiTailwindcss),
    defineTechnology("Vite", SiVite),
  ],
  "age-calculator-app": [
    defineTechnology("React", FaReact),
    defineTechnology("TypeScript", SiTypescript),
    defineTechnology("Tailwind CSS", SiTailwindcss),
    defineTechnology("Vite", SiVite),
  ],
};

export function getHobbyTechnologyStack(stackId: HobbyTechnologyStackId) {
  return HOBBY_TECHNOLOGY_STACKS[stackId];
}

export function getHobbyDetailTechnologies(stackId: HobbyTechnologyStackId) {
  return getHobbyTechnologyStack(stackId).map(({ title, iconSrc }) => ({
    title,
    iconSrc,
  }));
}
