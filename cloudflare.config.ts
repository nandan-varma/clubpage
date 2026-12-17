import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "clubpage",
    compatibilityDate: "2026-12-17",
    domains: ["metarics.nandanvarma.com"],
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
});
