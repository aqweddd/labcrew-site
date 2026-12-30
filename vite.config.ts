import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const pages = mode === "github-pages";
  const pagesBase = "/labcrew-site/";
  return {
    base: pages ? pagesBase : "/",
    plugins: [react(), tailwindcss(), {
      name: "labcrew-github-pages",
      apply: "build",
      transformIndexHtml(html) {
        if (!pages) return html;
        return html
          .replace(/href="\/(copper|ammonia)\//g, `href="${pagesBase}$1/`)
          .replaceAll("https://labcrew-site.baze.cloud/", `https://aqweddd.github.io${pagesBase}`);
      },
    }],
    build: { rollupOptions: { input: ["index.html", "copper/index.html", "ammonia/index.html"] } },
    // 미리보기는 샌드박스 밖에서 열린다.
    server: { host: "0.0.0.0", port: 5173, allowedHosts: true },
  };
});
