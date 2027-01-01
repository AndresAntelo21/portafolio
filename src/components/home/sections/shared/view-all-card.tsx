import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function ViewAllCard({
  to,
  label,
  image,
}: {
  to: string;
  label: string;
  image: string;
}) {
  const description =
    to === "/certificados"
      ? "Explore my certificates and the skills I have developed along the way."
      : to === "/hobbies"
        ? "Explore more challenges and the ideas behind each build."
        : "Explore more projects, their technologies and the work behind them.";
  return (
    <Link
      to={to}
      className="group focus-visible:outline-blue-primary flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-zinc-950/90 ring-1 shadow-xl shadow-black/40 ring-white/[0.05] transition hover:-translate-y-1.5 hover:border-white/20 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span
        className={`relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-zinc-900 ${to === "/certificados" ? "" : "lg:aspect-[16/11]"}`}
      >
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
      </span>
      <span
        className={`flex flex-1 flex-col gap-3 p-5 ${to === "/certificados" ? "" : "lg:pt-4"}`}
      >
        <span className="text-blue-primary text-sm font-semibold">
          Explore more
        </span>
        <span className="text-lg font-bold text-white">{label}</span>
        <span
          className={
            to === "/certificados"
              ? "text-sm leading-relaxed text-white/70"
              : "rounded-lg border border-white/[0.06] bg-black/30 p-3.5 text-sm leading-relaxed text-white/80"
          }
        >
          {description}
        </span>
        <span className="text-blue-primary mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold">
          View collection
          <ArrowRight
            className="size-4 transition group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </span>
    </Link>
  );
}
