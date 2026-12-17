import { Auth0Client } from "@auth0/nextjs-auth0/server";
import { env } from "cloudflare:workers";

let auth0: Auth0Client | undefined;

// Built lazily per Worker isolate so the SDK reads its configuration from the
// Worker bindings in cloudflare.config.ts (and .dev.vars locally), never process.env.
export function getAuth0(): Auth0Client {
  if (!auth0) {
    auth0 = new Auth0Client({
      domain: env.AUTH0_DOMAIN,
      clientId: env.AUTH0_CLIENT_ID,
      clientSecret: env.AUTH0_CLIENT_SECRET,
      secret: env.AUTH0_SECRET,
      appBaseUrl: env.APP_BASE_URL,
    });
  }
  return auth0;
}
