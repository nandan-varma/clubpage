import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "clubpage",
    compatibilityDate: "2026-12-17",
    domains: ["club.nandanvarma.com"],
    assets: {
      notFoundHandling: "404-page",
    },
  },
});
