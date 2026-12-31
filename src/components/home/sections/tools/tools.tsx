import { CircleGrid } from "./frameworks-icons";

export const Tools = () => {
  const images = [
    "/tools/docker.svg",
    "/tools/react.svg",
    "/tools/vue.svg",
    "/tools/html.svg",
    "/tools/python.svg",
    "/tools/nodejs-white.svg",
    "/tools/typescript.svg",
    "/tools/Nest.js.svg",
    "/tools/nextjs.svg",
    "/tools/astro.svg",
    "/tools/payload.svg",
    "/tools/postgresql.svg",
    "/tools/swift.svg",
    "/tools/android-studio.svg",
    "/tools/vercel.svg",
    "/tools/js.svg",
    "/tools/git.svg",
    "/tools/css.svg",
    "/tools/tailwind.svg",
    "/tools/vite.svg",
    "/tools/figma.svg",
  ];
  return (
    <div className="font-poppins relative z-10 flex flex-col gap-5 text-center text-2xl lg:text-center">
      <h2 className="relative z-10 text-left text-3xl font-bold">
        FRAMEWORKS & <span className="text-blue-primary">TOOLS</span>
      </h2>

      <div className="flex flex-col gap-1">
        <CircleGrid images={images} />
      </div>
    </div>
  );
};
