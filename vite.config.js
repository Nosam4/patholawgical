import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig(({ mode }) => {
  const archive = mode === "archive";
  const catalog = archive ? "./src/courseData.js" : "./src/activeCourses.js";
  return {
    base: "/patholawgical/",
    plugins: [react()],
    resolve: { alias: { "@catalog": fileURLToPath(new URL(catalog, import.meta.url)) } },
    // GitHub Pages publishes dist only. Keep archive previews separate.
    build: { outDir: archive ? "dist-archive" : "dist" },
  };
});
