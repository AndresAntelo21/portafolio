import type { HobbyItem } from "@/constants/hobbies/hobby-types";
import { browserExtensionsHobby } from "@/constants/hobbies/projects/browser-extensions-manager-ui";

export type { HobbyItem } from "@/constants/hobbies/hobby-types";

export const HOBBY_ITEMS: HobbyItem[] = [browserExtensionsHobby];

export function getHobbyById(hobbyId: string | undefined) {
  return HOBBY_ITEMS.find((hobby) => hobby.id === hobbyId);
}
