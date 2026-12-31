import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // The app is packaged from dist/, and the oldest iPhones it runs on have Safari 15's engine.
  build: { outDir: "dist", target: ["chrome87", "safari15"] },
});
