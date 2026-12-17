import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig(({ mode }) => {
  const isProduction = mode === "production";
  const siteUrl = isProduction
    ? "https://club.nandanvarma.com"
    : "http://localhost:3000";

  return {
    worker: defineWorker({
      name: "clubpage",
      entrypoint: "vinext/server/fetch-handler",
      compatibilityDate: "2026-12-17",
      domains: isProduction ? ["club.nandanvarma.com"] : [],
      observability: { enabled: true },
      assets: {
        htmlHandling: "none",
        notFoundHandling: "none",
        runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
      },
      env: {
        ASSETS: bindings.assets(),
        APP_BASE_URL: bindings.text(siteUrl),
        // Placeholder values: replace with the club's Auth0 tenant domain and client ID.
        AUTH0_DOMAIN: bindings.text("metarics.jp.auth0.com"),
        AUTH0_CLIENT_ID: bindings.text("EOZ52yPQ5m2JJ6gLZWPW4V9M9TV4jdG0"),
        AUTH0_CLIENT_SECRET: bindings.secret(),
        AUTH0_SECRET: bindings.secret(),
      },
    }),
  };
});
