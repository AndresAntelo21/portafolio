import { SiFrontendmentor, SiGithub } from "react-icons/si";
import type { HobbyItem } from "@/constants/hobbies/hobby-types";

const base = "/hobbies-projects/frontend-mentor/audiophile";
const screens = [
  { name: "home", alt: "Audiophile storefront home page" },
  { name: "headphones", alt: "Headphones product category" },
  { name: "speakers", alt: "Speakers product category" },
  { name: "earphones", alt: "Earphones product category" },
  { name: "product", alt: "XX99 Mark II headphones product details" },
  { name: "checkout", alt: "Audiophile checkout form" },
];

export const audiophileHobby: HobbyItem = {
  id: "audiophile-ecommerce",
  title: "Audiophile E-commerce Website",
  category: "Frontend Mentor",
  accentColor: "#d87d4a",
  level: "guru",
  cardDescription:
    "Explore audio equipment, manage a shopping cart, and complete a responsive checkout flow.",
  detailDescription: (
    <p>
      I built this responsive audio storefront with Next.js, React, TypeScript,
      and Tailwind CSS, using Motion for transitions. The cart persists in the
      browser, and the checkout validates customer and payment details. Order
      confirmation is a local demonstration.
    </p>
  ),
  features: [
    "Browse headphones, speakers, and earphones with dedicated product pages.",
    "Add products to a persistent cart and adjust quantities.",
    "Complete a validated checkout and see an order confirmation.",
    "Use responsive layouts and reduced-motion support across devices.",
  ],
  coverSrc: base + "/home.webp",
  coverAlt: screens[0].alt,
  gallery: screens.map(({ name, alt }) => [
    { src: base + "/" + name + ".webp", alt },
  ]),
  technologyStackId: "audiophile-ecommerce",
  period: "Dec 30, 2026",
  links: [
    {
      href: "https://audiophile-ecommerce-frontend-mento.vercel.app/",
      label: "Visit site",
    },
    {
      href: "https://www.frontendmentor.io/solutions/audiophile-e-commerce-website-with-nextjs-and-tailwind-css-JYj2M3cSjZ",
      label: "Frontend Mentor",
      icon: <SiFrontendmentor />,
    },
    {
      href: "https://github.com/AndresAntelo21/audiophile-ecommerce-frontend-mentor",
      label: "GitHub",
      icon: <SiGithub />,
    },
  ],
};

