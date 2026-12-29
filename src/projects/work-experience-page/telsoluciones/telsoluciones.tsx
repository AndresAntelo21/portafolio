import { ExperienceHero } from "@/components/work-experience";
import { TechnicalSupportProfile } from "@/components/work-experience/TechnicalSupportProfile";

export const Telsoluciones = () => (
  <TechnicalSupportProfile
    hero={
      <ExperienceHero
        accentColor="var(--color-telsoluciones)"
        backgroundImage="/work-experience/telsoluciones/telsoluciones-banner.webp"
        badgeIcon={
          <img
            src="/work-experience/telsoluciones/telsolucionesico.svg"
            alt="TelSoluciones"
            className="h-12 w-auto max-w-[min(12rem,85vw)] object-contain md:h-14"
          />
        }
        titleLine1="Technical Support"
        titleLine2="Contact center operations"
        description="Workstation maintenance and internal technical support for a contact center serving Telcel customers."
      />
    }
    accentClassName="text-telsoluciones"
    overview="I kept the contact center's workstations ready for daily operations through troubleshooting, equipment maintenance, and technical coordination."
    scope={[
      { value: "60+", label: "Devices maintained" },
      { value: "6 hrs", label: "Daily technical support" },
    ]}
    responsibilities={[
      {
        title: "Workstation troubleshooting",
        description:
          "Diagnosed hardware and software issues, repaired computers, and helped resolve technical interruptions.",
      },
      {
        title: "Preventive and corrective maintenance",
        description:
          "Maintained equipment, applied software updates, and documented maintenance procedures.",
      },
      {
        title: "Site coordination",
        description:
          "Monitored systems and kept track of equipment and technology resources.",
      },
    ]}
    tools={[
      "Windows Server",
      "Active Directory",
      "LAN/WAN networks",
      "PC hardware",
      "VoIP",
      "System monitoring",
    ]}
  />
);
