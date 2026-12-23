import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoIosClose } from "react-icons/io";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerClose,
} from "@/components/ui/drawer";

import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";

import { RELATED_PROJECT_CATALOG } from "@/constants/related-projects";
import { WORK_EXPERIENCE_NAV_ITEMS } from "@/constants/work-experience-nav";

const sections = [
  { to: "/", label: "Home" },
  { to: "/work-experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/certificados", label: "Certificates" },
  { to: "/hobbies", label: "Frontend Challenges" },
];

function currentSection(path: string) {
  if (path.startsWith("/hobbies/")) return "/hobbies";
  if (RELATED_PROJECT_CATALOG.some((item) => item.to === path))
    return "/projects";
  if (
    path === "/vado" ||
    WORK_EXPERIENCE_NAV_ITEMS.some((item) => item.to === path)
  )
    return "/work-experience";
  return path;
}

export const Navigator = () => {
  const { pathname } = useLocation();
  const activeSection = currentSection(pathname.replace(/\/+$/, "") || "/");
  const links = sections.map(({ to, label }) => (
    <Link
      key={to}
      to={to}
      aria-current={activeSection === to ? "page" : undefined}
      className="block transition-colors hover:text-blue-400 lg:rounded-md lg:px-4 lg:py-2"
    >
      <span className={activeSection === to ? "text-blue-primary" : undefined}>
        {label}
      </span>
    </Link>
  ));
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`font-poppins sticky top-0 z-50 w-full py-4 text-2xl transition-colors duration-300 ${
        isScrolled ? "bg-black" : "bg-transparent"
      }`}
    >
      <div className="relative mx-auto flex w-[90%] max-w-screen-xl items-center justify-between lg:w-250">
        <div className="absolute right-0 block lg:hidden">
          <Drawer direction="right">
            <DrawerTrigger className="flex items-center" aria-label="Open menu">
              <RxHamburgerMenu aria-hidden="true" />
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>
                  <span className="font-poppins block text-left text-2xl font-bold">
                    Andrés Antelo
                  </span>
                </DrawerTitle>
                <DrawerClose asChild>
                  <button
                    className="absolute top-4 right-4"
                    aria-label="Close menu"
                  >
                    <IoIosClose size={36} aria-hidden="true" />
                  </button>
                </DrawerClose>
                <DrawerDescription asChild>
                  <div className="font-poppins flex flex-col gap-8 pt-4 text-left text-2xl text-white">
                    {links.map((link) => (
                      <DrawerClose key={link.key} asChild>
                        {link}
                      </DrawerClose>
                    ))}
                    <DrawerClose asChild>
                      <a
                        href="https://drive.google.com/file/d/1z2iQB9ih5Lqjm-_SjNyOSb0fNIULJoBQ/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        CV
                      </a>
                    </DrawerClose>
                  </div>
                </DrawerDescription>
              </DrawerHeader>
            </DrawerContent>
          </Drawer>
        </div>

        <div className="flex-grow text-left font-semibold lg:text-left">
          <Link
            to="/"
            className="inline-block"
            aria-label="Andrés Antelo - Go to home"
          >
            <span className="text-inherit">Andrés Antelo</span>
          </Link>
        </div>

        <div className="hidden lg:block">
          <NavigationMenu>
            <NavigationMenuList className="space-x-2 text-base">
              {links.map((link) => (
                <NavigationMenuItem key={link.key}>
                  <NavigationMenuLink asChild>{link}</NavigationMenuLink>
                </NavigationMenuItem>
              ))}
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <a
                    href="https://drive.google.com/file/d/1z2iQB9ih5Lqjm-_SjNyOSb0fNIULJoBQ/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-md px-4 py-2 transition-colors hover:text-blue-400"
                    aria-label="Download CV (opens in new tab)"
                  >
                    CV
                  </a>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </nav>
  );
};
