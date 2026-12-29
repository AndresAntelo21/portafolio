import { ExperienceHero } from "@/components/work-experience";
import { TechnicalSupportProfile } from "@/components/work-experience/TechnicalSupportProfile";

export const Vincco = () => (
  <TechnicalSupportProfile
    hero={
      <ExperienceHero
        accentColor="var(--color-vincco)"
        backgroundImage="/work-experience/vincco/vincco-banner.webp"
        badgeIcon={
          <img
            src="/work-experience/vincco/vincco.svg"
            alt="Vincco"
            className="h-12 w-auto max-w-[min(12rem,85vw)] object-contain md:h-14"
          />
        }
        titleLine1="Technical Support"
        titleLine2="Shared contact center infrastructure"
        description="Technical support for multiple companies operating from the same contact center."
      />
    }
    accentClassName="text-vincco"
    overview="I maintained equipment and coordinated technical support across shared operational areas with different requirements for each client."
    scope={[
      { value: "200+", label: "Devices managed" },
      { value: "4", label: "Client companies supported" },
    ]}
    responsibilities={[
      {
        title: "Workstation maintenance",
        description:
          "Diagnosed issues, repaired computers, and performed preventive maintenance across operational areas.",
      },
      {
        title: "Multi-client support",
        description:
          "Coordinated technical requests based on each company's operational needs.",
      },
      {
        title: "Site operations",
        description:
          "Monitored systems and helped reorganize the workspace, including installing partitions.",
      },
    ]}
    tools={[
      "Windows Server",
      "Active Directory",
      "Enterprise networks",
      "PC hardware",
      "VoIP",
      "System monitoring",
      "Site management",
      "IT security",
    ]}
  />
);
