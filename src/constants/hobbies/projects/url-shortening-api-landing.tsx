import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor/url-shortening";

export const urlShorteningApiLandingHobby: HobbyItem = {
  id: "url-shortening-api-landing",
  title: "URL Shortening API Landing Page",
  category: "Frontend Mentor",
  accentColor: "#2ACFCF",
  level: "intermediate",
  cardDescription:
    "Shorten links, copy them in one click, and keep a history in a responsive landing page.",
  detailDescription: (
    <p>
      I built Shortly with React and Vite for this Frontend Mentor challenge. A
      serverless function connects to Clean URI, while a fallback service keeps
      the shortener usable when Clean URI is unavailable. Links are stored in
      the browser so they remain available after a refresh.
    </p>
  ),
  features: [
    "Shorten valid HTTP and HTTPS URLs with loading and error feedback.",
    "Keep shortened links in local storage across page refreshes.",
    "Copy a shortened link to the clipboard in one click.",
    "Use a fallback service when Clean URI cannot be reached.",
    "Browse a responsive layout with a mobile navigation menu.",
  ],
  coverSrc: base + "/cover.webp",
  coverAlt: "Shortly landing page with a link shortening form",
  gallery: [
    [{ src: base + "/home.webp", alt: "Shortly landing page on desktop" }],
  ],
  technologyStackId: "url-shortening-api-landing",
  period: "Dec 30, 2026",
  links: [
    {
      href: "https://url-shortening-api-landing-page-tau.vercel.app/",
      label: "Visit site",
    },
    {
      href: "https://www.frontendmentor.io/challenges/url-shortening-api-landing-page-2ce3ob-G",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/url-shortening-api-landing-page",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};
