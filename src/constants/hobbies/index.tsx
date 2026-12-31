import { urlShorteningApiLandingHobby } from "@/constants/hobbies/projects/url-shortening-api-landing";
import { notesHobby } from "@/constants/hobbies/projects/note-taking-web-app";
import { audiophileHobby } from "@/constants/hobbies/projects/audiophile-ecommerce";
import type { CSSProperties } from "react";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";
import { connectFourHobby } from "@/constants/hobbies/projects/connect-four-game";
import { spaceTourismHobby } from "@/constants/hobbies/projects/space-tourism";
import { techConferenceHobby } from "@/constants/hobbies/projects/tech-conference-site";
import { ageCalculatorAppHobby } from "@/constants/hobbies/projects/age-calculator-app";
import { browserExtensionsHobby } from "@/constants/hobbies/projects/browser-extensions-manager-ui";

export type { HobbyItem } from "@/constants/hobbies/hobby-types";

export const HOBBY_ITEMS: HobbyItem[] = [
  urlShorteningApiLandingHobby,
  audiophileHobby,
  notesHobby,
  connectFourHobby,
  spaceTourismHobby,
  techConferenceHobby,
  ageCalculatorAppHobby,
  browserExtensionsHobby,
];

export function getHobbyById(hobbyId: string | undefined) {
  return HOBBY_ITEMS.find((hobby) => hobby.id === hobbyId);
}

export function challengeStyle(color = "#14B8A6") {
  return { "--challenge-accent": color } as CSSProperties;
}
