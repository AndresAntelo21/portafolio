import type { HobbyItem } from "@/constants/hobbies";

const icons: Partial<Record<HobbyItem["id"], string>> = {
  "kanban-task-management": "kanban.svg",
  devlinks: "devlinks.svg",
  "hangman-game": "hangman-game.svg",
  "mood-tracker": "mood-tracker.svg",
  "weather-now": "weather-now.svg",
  "url-shortening-api-landing": "url-shortening-api-landing.svg",
  "audiophile-ecommerce": "audiophile.svg",
  "age-calculator-app": "age-calculator-app.svg",
  "browser-extensions-manager-ui": "browser-extensions-manager-ui.ico",
  "connect-four-game": "connect-four-game.svg",
  "note-taking-web-app": "note-taking-web-app.svg",
  "space-tourism-multi-page-website": "space-tourism-multi-page-website.svg",
  "tech-conference-site": "tech-conference-site.svg",
};

export function ChallengeIcon({ id }: Pick<HobbyItem, "id">) {
  const icon = icons[id];
  if (!icon) return null;

  return (
    <img
      src={`/hobbies-projects/frontend-mentor/icons/${icon}`}
      alt=""
      className="size-[1em] shrink-0 object-contain"
    />
  );
}
