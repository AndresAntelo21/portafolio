import type { ReactNode } from "react";
import {
  Activity,
  FolderTree,
  Monitor,
  Network,
  Phone,
  Server,
  Settings,
  Shield,
} from "lucide-react";
import { ProjectDetailSection } from "@/components/project-detail/project-detail-section";

const toolIcons = {
  "Windows Server": Server,
  "Active Directory": FolderTree,
  "LAN/WAN networks": Network,
  "Enterprise networks": Network,
  "PC hardware": Monitor,
  VoIP: Phone,
  "System monitoring": Activity,
  "Site management": Settings,
  "IT security": Shield,
};

type TechnicalSupportProfileProps = {
  hero: ReactNode;
  accentClassName: string;
  overview: string;
  responsibilities: { title: string; description: string }[];
  scope: { value: string; label: string }[];
  tools: (keyof typeof toolIcons)[];
};

export function TechnicalSupportProfile({
  hero,
  accentClassName,
  overview,
  responsibilities,
  scope,
  tools,
}: TechnicalSupportProfileProps) {
  return (
    <div className="font-poppins flex flex-col gap-8 pb-10">
      {hero}
      <dl className="grid grid-cols-2 divide-x divide-white/10 rounded-2xl border border-white/10 bg-zinc-950/60">
        {scope.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-1 p-4 sm:p-6">
            <dt className="text-sm text-zinc-300">{label}</dt>
            <dd
              className={`text-3xl font-bold tabular-nums ${accentClassName}`}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <ProjectDetailSection title="My role" accentClassName={accentClassName}>
          <p>{overview}</p>
          <ul className="divide-y divide-white/10">
            {responsibilities.map(({ title, description }) => (
              <li key={title} className="py-3 last:pb-0">
                <h3 className="mb-1 font-semibold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </ProjectDetailSection>
        <ProjectDetailSection
          title="Tools & systems"
          accentClassName={accentClassName}
        >
          <ul className="grid grid-cols-2 gap-3">
            {tools.map((tool) => {
              const Icon = toolIcons[tool];
              return (
                <li
                  key={tool}
                  className="flex min-w-0 flex-col items-start gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-zinc-200"
                >
                  <Icon
                    className={`size-5 shrink-0 ${accentClassName}`}
                    aria-hidden="true"
                  />
                  <span className="break-words">{tool}</span>
                </li>
              );
            })}
          </ul>
        </ProjectDetailSection>
      </div>
    </div>
  );
}
