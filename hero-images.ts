import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import type { Plugin } from "vite";

const routes = {
  "/": "/hero/me-background.webp",
  "/projects": "/section-heroes/projects.webp",
  "/hobbies": "/section-heroes/challenges-v3.webp",
  "/work-experience": "/section-heroes/experience.webp",
  "/certificados": "/section-heroes/certificates.webp",
};

// With object-cover, a 176px tall banner needs at least 556px of source width.
const sizes = "(max-width: 556px) 556px, 100vw";

export function heroImages(): Plugin {
  const sources: Record<
    string,
    { src: string; srcSet?: string; sizes?: string }
  > = {};
  return {
    name: "portfolio-hero-images",
    apply: "build",
    async buildStart() {
      for (const path of Object.values(routes)) {
        const original = await readFile("public" + path);
        const emit = (source: Buffer) => {
          const hash = createHash("sha256")
            .update(source)
            .digest("hex")
            .slice(0, 16);
          const fileName = "assets/heroes/" + hash + ".webp";
          this.emitFile({ type: "asset", fileName, source });
          return "/" + fileName;
        };
        const src = emit(original);
        if (path === routes["/"]) {
          sources[path] = { src };
          continue;
        }
        const { width } = await sharp(original).metadata();
        const variants = [];
        for (const size of [640, 1152, 1600]) {
          if (size >= width) continue;
          const data = await sharp(original)
            .resize(size)
            .webp({ quality: 88, smartSubsample: true })
            .toBuffer();
          if (data.length < original.length)
            variants.push(emit(data) + " " + size + "w");
        }
        variants.push(src + " " + width + "w");
        sources[path] = { src, srcSet: variants.join(", "), sizes };
      }
    },
    transformIndexHtml() {
      return [
        {
          tag: "script",
          // Keep charset and viewport metadata ahead of responsive image selection.
          injectTo: "head",
          children: `(() => {
          const images = window.portfolioHeroes = ${JSON.stringify(sources)};
          const paths = ${JSON.stringify(routes)};
          const image = images[paths[location.pathname.replace(/\\/$/, "") || "/"]];
          if (!image) return;
          const link = document.createElement("link");
          link.rel = "preload";
          link.as = "image";
          link.fetchPriority = "high";
          link.href = image.src;
          if (image.srcSet) {
            link.imageSrcset = image.srcSet;
            link.imageSizes = image.sizes;
          }
          document.head.append(link);
        })();`,
        },
      ];
    },
  };
}
