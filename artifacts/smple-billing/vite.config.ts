import { defineConfig } from "vite";
import path from "path";

// Replit provides these.
// Vercel doesn't.
// Use sensible defaults when they are missing.

const port = Number(process.env.PORT ?? 5173);

const basePath = process.env.BASE_PATH ?? "/";

export default defineConfig({
  base: basePath,

  root: path.resolve(import.meta.dirname),

  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,

    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "index.html"),
        pricing: path.resolve(import.meta.dirname, "pricing.html"),
        "food-business": path.resolve(
          import.meta.dirname,
          "food-business.html",
        ),
        fashion: path.resolve(import.meta.dirname, "fashion.html"),
        retail: path.resolve(import.meta.dirname, "retail.html"),
        services: path.resolve(import.meta.dirname, "services.html"),
        wholesale: path.resolve(import.meta.dirname, "wholesale.html"),
        about: path.resolve(import.meta.dirname, "about.html"),
        contact: path.resolve(import.meta.dirname, "contact.html"),
        privacy: path.resolve(import.meta.dirname, "privacy.html"),
        "delete-account": path.resolve(import.meta.dirname, "delete-account.html"),
      },
    },
  },

  server: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
  },

  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
