import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/main.ts",
      name: "page-actions",
      formats: ["umd"],
      fileName: () => `page-actions.min.js`,
    },
    rolldownOptions: {},
  },
});
