import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const screenshot = "/hobbies-projects/frontend-mentor/weather-now/weather.webp";

export const weatherNowHobby: HobbyItem = {
  id: "weather-now",
  title: "Weather Now",
  category: "Frontend Mentor",
  accentColor: "#8492ff",
  level: "intermediate",
  cardDescription:
    "Search locations and explore current conditions, hourly forecasts, and the week ahead.",
  detailDescription: (
    <p>
      I built Weather Now with React, TypeScript, Vite, and Tailwind CSS for a
      Frontend Mentor challenge. It uses Open-Meteo to search locations and show
      current conditions alongside daily and hourly forecasts.
    </p>
  ),
  features: [
    "Search for locations and view their current weather conditions.",
    "Explore a seven-day forecast and select a day for hourly temperatures.",
    "Switch temperature, wind speed, and precipitation units.",
    "Use a responsive interface with reduced-motion support.",
  ],
  coverSrc: screenshot,
  coverAlt: "Weather Now showing the forecast for Hermosillo",
  gallery: [[{ src: screenshot, alt: "Weather Now forecast for Hermosillo on desktop" }]],
  technologyStackId: "weather-now",
  period: "Dec 31, 2026",
  links: [
    { href: "https://weather-now-sand-alpha.vercel.app/", label: "Visit site" },
    {
      href: "https://www.frontendmentor.io/solutions/andgt-responsive-weather-app-using-react-typescript-and-tailwind-css-4EJSaY2en6",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/weather-now",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};
