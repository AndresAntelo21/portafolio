import { weatherNowHobby } from "@/constants/hobbies/projects/weather-now";
import { devlinksHobby } from "@/constants/hobbies/projects/devlinks";
import { hangmanGameHobby } from "@/constants/hobbies/projects/hangman-game";
import { moodTrackerHobby } from "@/constants/hobbies/projects/mood-tracker";
import { urlShorteningApiLandingHobby } from "@/constants/hobbies/projects/url-shortening-api-landing";
import { notesHobby } from "@/constants/hobbies/projects/note-taking-web-app";
import { kanbanHobby } from "@/constants/hobbies/projects/kanban-task-management";
import { audiophileHobby } from "@/constants/hobbies/projects/audiophile-ecommerce";
import type { CSSProperties } from "react";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";
import type { HobbyProjectLevel } from "@/constants/hobby-project-level";
import { connectFourHobby } from "@/constants/hobbies/projects/connect-four-game";
import { spaceTourismHobby } from "@/constants/hobbies/projects/space-tourism";
import { techConferenceHobby } from "@/constants/hobbies/projects/tech-conference-site";
import { ageCalculatorAppHobby } from "@/constants/hobbies/projects/age-calculator-app";
import { browserExtensionsHobby } from "@/constants/hobbies/projects/browser-extensions-manager-ui";

export type { HobbyItem } from "@/constants/hobbies/hobby-types";

const levelOrder: Record<HobbyProjectLevel, number> = {
  newbie: 0,
  junior: 1,
  intermediate: 2,
  advanced: 3,
  guru: 4,
};

export const HOBBY_ITEMS: HobbyItem[] = [
  kanbanHobby,
  devlinksHobby,
  hangmanGameHobby,
  moodTrackerHobby,
  weatherNowHobby,
  urlShorteningApiLandingHobby,
  audiophileHobby,
  notesHobby,
  connectFourHobby,
  spaceTourismHobby,
  techConferenceHobby,
  ageCalculatorAppHobby,
  browserExtensionsHobby,
].sort((a, b) => levelOrder[b.level] - levelOrder[a.level]);

export function getHobbyById(hobbyId: string | undefined) {
  return HOBBY_ITEMS.find((hobby) => hobby.id === hobbyId);
}

export function challengeStyle(color = "#14B8A6") {
  return { "--challenge-accent": color } as CSSProperties;
}
