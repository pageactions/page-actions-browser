import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/main.ts",
      name: "page-actions",
      fileName: "page-actions",
    },
    rolldownOptions: {},
  },
});
